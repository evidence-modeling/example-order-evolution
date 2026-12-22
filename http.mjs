import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { createServer, STATUS_CODES } from 'node:http';
import { join } from 'node:path';

const host = '127.0.0.1';
const halType = 'application/hal+json';
const serviceDescription =
  '</openapi.json>; rel="service-desc"; type="application/json"';
const curies = [
  { name: 'ev', href: 'https://evidence.local/rels/{rel}', templated: true },
];
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex');

export const link = (href) => ({ href });
export const hal = (href, fields, links) => ({
  ...fields,
  _links: { self: link(href), curies, ...links },
});
export const addHours = (iso, hours) =>
  new Date(Date.parse(iso) + hours * 3_600_000)
    .toISOString()
    .replace('.000Z', 'Z');
class Rejection extends Error {
  constructor(status, code, field) {
    super(code);
    Object.assign(this, { status, code, field });
  }
}
export const missing = () => new Rejection(404, 'resource.missing');
export const conflict = () => new Rejection(409, 'state.conflict');
export const invalid = (field) => new Rejection(422, 'input.invalid', field);
export function requireWindow(request, now) {
  if (!request) throw missing();
  if (now < request.started_at || now > request.expired_at) throw conflict();
}

function readOrderContract(workspace) {
  function read(path, expected) {
    const bytes = readFileSync(join(workspace, '.evidence/delivery', path));
    if (expected !== undefined && expected !== `sha256:${digest(bytes)}`)
      throw new Error(`Order publication digest mismatch: ${path}`);
    return JSON.parse(bytes);
  }
  const { kind, source, data } = read('implementation/manifest.json');
  const resources = data?.shared?.domainResources;
  if (
    kind !== 'ImplementationManifest' ||
    data.openApi?.file !== 'openapi.json' ||
    !data.openApi.byteDigest ||
    resources?.file !== 'domain-resources.json' ||
    !resources.byteDigest
  )
    throw new Error('Expected the order implementation manifest');
  const spec = read('release/openapi.json', data.openApi.byteDigest);
  const domain = read(
    'implementation/domain-resources.json',
    resources.byteDigest,
  );
  const interactions = read('release/interaction-map.json');
  if (
    !/^3\.1\.\d+$/.test(spec.openapi) ||
    interactions.modelId !== source.modelId ||
    domain.kind !== 'ImplementationDomainResources' ||
    domain.source.planDigest !== data.planDigest ||
    ['modelId', 'modelDigest', 'policyDigest'].some(
      (key) => domain.source[key] !== source[key],
    ) ||
    domain.data.reads.length ||
    domain.data.seeds.length
  )
    throw new Error(
      'Invalid order delivery metadata or unexpected domain data',
    );

  const roles = new Map(
    interactions.roles.map(({ roleRef, operations }) => [roleRef, operations]),
  );
  const bindings = new Map(
    data.slices.flatMap(({ operations }) =>
      operations.map((operation) => [operation.operationId, operation]),
    ),
  );
  const routes = Object.entries(spec.paths)
    .filter(([path]) => path !== '/')
    .map(([path, item]) => {
      const operations = {};
      for (const method of ['GET', 'POST']) {
        const contract = item[method.toLowerCase()];
        if (!contract) continue;
        const binding = bindings.get(contract.operationId);
        const allowed = [...roles]
          .filter(([, entries]) =>
            entries.some(
              (entry) =>
                entry.operationId === contract.operationId &&
                entry.path === path &&
                entry.method === method,
            ),
          )
          .map(([role]) => role);
        if (
          binding?.path !== path ||
          binding.method !== method ||
          !allowed.length ||
          allowed.length !== binding.allowedRoles.length ||
          !allowed.every((role) => binding.allowedRoles.includes(role))
        )
          throw new Error(
            `Order operation binding disagrees with the published contract: ${method} ${path}`,
          );
        operations[method] = { contract, allowed };
        bindings.delete(contract.operationId);
      }
      const match = new RegExp(
        `^${path
          .split('/')
          .map((part) => (part.startsWith('{') ? '([^/]+)' : part))
          .join('/')}$`,
      );
      return { path, match, operations };
    });
  if (bindings.size || !routes.length)
    throw new Error('Missing published order routes');
  const collection = new Map();
  const schemaOf = ({ $ref }) =>
    spec.components.schemas[
      decodeURIComponent($ref.replace('#/components/schemas/', ''))
    ];
  for (const { path, operations } of routes) {
    const reader = operations.GET?.contract;
    const limit = reader?.parameters?.find(({ name }) => name === 'limit');
    if (!limit) continue;
    const schema = schemaOf(reader.responses[200].content[halType].schema);
    const [[rel, array]] = Object.entries(
      schema.properties._embedded.properties,
    );
    collection.set(path, {
      rel,
      fields: Object.keys(schemaOf(array.items).properties),
      limit: limit.schema,
    });
  }
  return { spec, roles, collection, routes };
}

function page(
  { pathname, search, searchParams },
  items,
  { rel, fields, limit: limits },
) {
  const number = (key, fallback) => {
    const values = searchParams.getAll(key);
    if (!values.length) return fallback;
    return values.length === 1 && /^\d+$/.test(values[0])
      ? Number(values[0])
      : NaN;
  };
  const offset = number('offset', 0);
  const limit = number('limit', limits.default);
  if (
    !Number.isSafeInteger(offset) ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > limits.maximum
  )
    throw new Rejection(400, 'request.malformed');
  items.sort((left, right) => left.id.localeCompare(right.id));
  const total = items.length;
  const at = (index) => link(`${pathname}?offset=${index}&limit=${limit}`);
  return {
    offset,
    limit,
    total,
    _links: {
      self: link(pathname + search),
      start: link('/'),
      curies,
      search: { href: `${pathname}{?offset,limit}`, templated: true },
      first: at(0),
      last: at(Math.max(0, Math.ceil(total / limit) - 1) * limit),
      ...(offset + limit < total && { next: at(offset + limit) }),
      ...(offset > 0 && { prev: at(Math.max(0, offset - limit)) }),
    },
    _embedded: {
      [rel]: items
        .slice(offset, offset + limit)
        .map((item) =>
          Object.fromEntries(
            fields
              .filter((key) => Object.hasOwn(item, key))
              .map((key) => [key, item[key]]),
          ),
        ),
    },
  };
}

async function readInput(req, schema) {
  if (
    req.headers['content-type']?.split(';')[0].trim().toLowerCase() !==
    'application/json'
  )
    throw new Rejection(400, 'request.malformed');
  const chunks = [];
  let bytes = 0;
  for await (const chunk of req) {
    bytes += chunk.length;
    if (bytes > 64 * 1024) throw invalid();
    chunks.push(chunk);
  }
  let body;
  try {
    body = JSON.parse(Buffer.concat(chunks));
  } catch {
    throw new Rejection(400, 'request.malformed');
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw invalid();
  const extra = Object.keys(body).find(
    (key) => !Object.hasOwn(schema.properties, key),
  );
  if (extra !== undefined)
    throw new Rejection(422, 'input.forbiddenField', extra);
  const absent = schema.required?.find((key) => body[key] == null);
  if (absent) throw invalid(absent);
  return body;
}

function send(res, status, body, type = halType, headers) {
  res
    .writeHead(status, { 'Content-Type': type, ...headers })
    .end(JSON.stringify(body));
}

export function createOrderHttp(workspace, { reset, lookup, list, post }) {
  const { spec, roles, collection, routes } = readOrderContract(workspace);
  const find = (path) => routes.find(({ match }) => match.test(path));
  const orderEntry = routes.find(({ path }) => path === '/orders');
  function represent(record, role) {
    const _links = { ...record._links, start: link('/') };
    if (/^\/orders\/[^/]+$/.test(_links.self.href))
      _links.collection = link('/orders');
    for (const [rel, value] of Object.entries(_links)) {
      if (!/^ev:(request|confirm)-/.test(rel)) continue;
      const target = find(value.href)?.operations.POST;
      if (target?.allowed.includes(role))
        _links[rel] = { ...value, title: target.contract.summary };
      else delete _links[rel];
    }
    return { ...record, _links };
  }
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url, `http://${host}`);
      const path = url.pathname;
      if (path === '/__reset' && req.method === 'POST') {
        reset();
        return send(res, 200, { ok: true }, 'application/json');
      }
      const discovery = path === '/';
      const document = path === '/openapi.json';
      const route = find(path);
      const methods =
        discovery || document
          ? ['GET', 'HEAD']
          : [
              ...(route?.operations.GET ? ['GET', 'HEAD'] : []),
              ...(route?.operations.POST ? ['POST'] : []),
            ];
      if (!methods.length) throw new Rejection(404, 'route.missing');
      methods.push('OPTIONS');
      res.setHeader('Allow', methods.join(', '));
      if (!methods.includes(req.method))
        throw new Rejection(405, 'route.methodNotAllowed');
      if (req.method === 'OPTIONS' || req.method === 'HEAD')
        res.setHeader('Link', serviceDescription);
      if (req.method === 'OPTIONS') return res.writeHead(204).end();
      if (document) return send(res, 200, spec, 'application/json');
      res.setHeader('Vary', 'Accept');
      const accept = (req.headers.accept ?? '*/*')
        .toLowerCase()
        .split(',')
        .map((value) => value.trim().split(/\s*;\s*/));
      const selected = [halType, 'application/*', '*/*']
        .map((type) => accept.find(([name]) => name === type))
        .find(Boolean);
      if (
        !selected ||
        Number(
          selected.find((param) => param.startsWith('q='))?.slice(2) ?? 1,
        ) <= 0
      )
        throw new Rejection(406, 'request.notAcceptable');
      const role = req.headers['x-evidence-role'];
      if (!role || !req.headers['x-evidence-actor'])
        throw new Rejection(401, 'auth.unauthenticated');
      if (discovery) {
        const entryLinks = (roles.get(role) ?? [])
          .filter(({ path }) => path === '/orders')
          .map(({ method, path, halRel }) => [
            halRel,
            {
              href: path,
              title: orderEntry.operations[method].contract.summary,
            },
          ]);
        return send(
          res,
          200,
          {
            _links: {
              self: link('/'),
              curies,
              'service-desc': {
                href: '/openapi.json',
                type: 'application/json',
              },
              ...Object.fromEntries(entryLinks),
            },
          },
          halType,
          { 'Cache-Control': 'private, no-store' },
        );
      }
      const method = req.method === 'HEAD' ? 'GET' : req.method;
      const { contract, allowed } = route.operations[method];
      if (!allowed.includes(role)) throw new Rejection(403, 'role.forbidden');
      const args = path.match(route.match).slice(1).map(decodeURIComponent);
      if (method === 'POST') {
        const time = req.headers['x-evidence-asof'] ?? new Date().toISOString();
        if (!Number.isFinite(Date.parse(time)))
          throw new Rejection(400, 'request.malformed');
        const result = post(contract.operationId, {
          args,
          path,
          now: addHours(time, 0),
          body: await readInput(
            req,
            contract.requestBody.content['application/json'].schema,
          ),
        });
        return send(res, 201, represent(result, role), halType, {
          Location: result._links.self.href,
        });
      }
      const shape = collection.get(route.path);
      const data = shape
        ? page(
            url,
            list(args[0]).map((record) => represent(record, role)),
            shape,
          )
        : lookup(path);
      if (!data) throw missing();
      const representation = shape ? data : represent(data, role);
      const headers = contract.responses[200].headers;
      const cache = { 'Cache-Control': headers['Cache-Control'].schema.const };
      if (headers.ETag) {
        cache.ETag = `"${digest(JSON.stringify(representation))}"`;
        if (
          req.headers['if-match'] &&
          !['*', cache.ETag].includes(req.headers['if-match'])
        )
          throw new Rejection(412, 'request.preconditionFailed');
        if (['*', cache.ETag].includes(req.headers['if-none-match']))
          return res
            .writeHead(304, { ...cache, Link: serviceDescription })
            .end();
      }
      return send(res, 200, representation, halType, cache);
    } catch (error) {
      if (!(error instanceof Rejection) && !(error instanceof URIError))
        console.error(error);
      const { status, code, field } =
        error instanceof Rejection
          ? error
          : error instanceof URIError
            ? new Rejection(400, 'request.malformed')
            : new Rejection(500, 'internal.error');
      send(
        res,
        status,
        {
          type: `https://evidence.local/problems/${code}`,
          title: STATUS_CODES[status],
          status,
          code,
          detail: code,
          instance: req.url.split('?')[0],
          ...(field !== undefined && {
            errors: [
              {
                pointer: `/${field.replaceAll('~', '~0').replaceAll('/', '~1')}`,
                code,
              },
            ],
          }),
        },
        'application/problem+json',
      );
    }
  });
}

export async function listen(server) {
  server.listen(0, host);
  await once(server, 'listening');
  return `http://${host}:${server.address().port}`;
}

export async function close(server) {
  await new Promise((done) => {
    server.close(done);
    server.closeAllConnections();
  });
}
