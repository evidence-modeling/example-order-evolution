import {
  acceptance,
  addHours,
  close,
  conflict,
  fixture,
  hal,
  invalid,
  link,
  listen,
  missing,
  requireWindow,
} from '../../../tools/examples/http-fixture.mjs';

const root = 'examples/workflows/order-evolution';
const workspace = `${root}/v2`;

function integer(value, min) {
  if (
    (typeof value !== 'number' && !/^-?\d+$/.test(value)) ||
    !Number.isSafeInteger(Number(value)) ||
    Number(value) < min
  )
    throw invalid();
  return Number(value);
}

function createOrderServer() {
  const records = new Map();
  const singletons = new Map();
  function put(href, fields, links) {
    const data = hal(href, fields, links);
    records.set(href, data);
    return data;
  }
  return fixture(workspace, {
    reset() {
      records.clear();
      singletons.clear();
    },
    lookup: (path) => records.get(singletons.get(path) ?? path),
    post(operation, { args: [parentId], body, now, path }) {
      // Stable receipt IDs for the workshop's fixed in-memory clock, not a
      // production identifier scheme.
      const batch = operation.endsWith('BatchShipment');
      const type = batch ? 'batch-shipment' : 'shipment';
      const prefix =
        operation === 'signContractOrder'
          ? 'order'
          : `${type}-${operation.startsWith('requestRequest') ? 'request' : 'receipt'}`;
      const id = `${prefix}-${now.replace(/[:TZ]/g, '')}`;
      if (operation === 'signContractOrder') {
        const quantity = integer(body.quantity, 1);
        const unit_price_minor = integer(body.unit_price_minor, 0);
        const self = `/orders/${id}`;
        return put(
          self,
          {
            id,
            quantity,
            unit_price_minor,
            signed_at: now,
            total_minor: Math.trunc((quantity * unit_price_minor * 95) / 100),
          },
          {
            'ev:request-shipment': link(`${self}/shipment`),
            'ev:request-batch-shipment': link(`${self}/batch-shipments`),
            'ev:child-batch-shipments': link(`${self}/batch-shipments`),
          },
        );
      }
      const orderPath = `/orders/${parentId}`;
      const requestPath = `/${type}-requests/${parentId}`;
      if (operation.startsWith('requestRequest')) {
        if (!records.has(orderPath)) throw missing();
        if (!batch && singletons.has(path)) throw conflict();
        const self = `/${type}-requests/${id}`;
        const confirmation = `${batch ? self : path}/confirmation`;
        const fields = batch
          ? {
              batch_quantity: integer(body.batch_quantity, 1),
              membership: body.membership,
            }
          : {};
        if (
          batch &&
          (typeof fields.membership !== 'string' ||
            fields.batch_quantity > records.get(orderPath).quantity)
        )
          throw invalid();
        if (records.has(self)) throw conflict();
        if (!batch) singletons.set(path, self);
        return put(
          self,
          {
            id,
            started_at: now,
            expired_at: addHours(now, 24),
            requestState: 'open',
            ...fields,
          },
          {
            'ev:contract': link(orderPath),
            [`ev:confirm-${type}`]: link(confirmation),
          },
        );
      }
      const request = records.get(
        batch ? requestPath : singletons.get(`${orderPath}/shipment`),
      );
      requireWindow(request, now);
      if (request.requestState === 'completed') throw conflict();
      const parent = request._links['ev:contract'].href;
      const order = records.get(parent);
      const fields = batch
        ? {
            batch_quantity: request.batch_quantity,
            batch_total_minor: Math.trunc(
              (request.batch_quantity *
                order.unit_price_minor *
                (request.membership === 'member' ? 90 : 95)) /
                100,
            ),
          }
        : { shipped_quantity: order.quantity };
      const self = `/${type}-confirmations/${id}`;
      request.requestState = 'completed';
      delete request._links[`ev:confirm-${type}`];
      request._links['ev:result'] = {
        href: self,
        name: `confirmation.${type}`,
      };
      request._links['ev:confirmations'] = [
        { href: path, name: `confirmation.${type}` },
      ];
      singletons.set(path, self);
      return put(
        self,
        { id, confirmed_at: now, ...fields },
        {
          'ev:contract': link(parent),
          'ev:request': [
            { href: request._links.self.href, name: `request.${type}` },
          ],
        },
      );
    },
  });
}

for (const [gate, expected] of [
  ['regression', ['whole-shipment']],
  ['dod', ['member-batches']],
]) {
  const server = createOrderServer();
  const target = await listen(server);
  try {
    const suite = await acceptance(
      workspace,
      target,
      '--baseline-workspace',
      `${root}/v1`,
      '--gate',
      gate,
      '--tier',
      'smoke',
      '--tier',
      'happy',
    );
    const flows = [...new Set(suite.steps.map(({ flow }) => flow))];
    if (
      !expected.every((id) => flows.includes(id)) ||
      (gate === 'regression' && flows.length !== 1)
    )
      throw new Error(`Unexpected ${gate} selection: ${flows.join(', ')}`);
    console.log(
      `${gate}: ${flows.join(', ')} (${suite.steps.length} steps; zero drift)`,
    );
  } finally {
    await close(server);
  }
}
