import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import {
  addHours,
  close,
  conflict,
  createOrderHttp,
  hal,
  invalid,
  link,
  listen,
  missing,
  requireWindow,
} from './http.mjs';

const root = fileURLToPath(new URL('./', import.meta.url));
const workspace = join(root, 'v2');
const baseline = join(root, 'v1');
const exec = promisify(execFile);

function integer(value, min) {
  if (!Number.isSafeInteger(value) || value < min) throw invalid();
  return value;
}

export function createOrderServer() {
  let sequence = 0;
  const records = new Map();
  const singletons = new Map();
  function put(href, fields, links) {
    const data = hal(href, fields, links);
    records.set(href, data);
    return data;
  }
  return createOrderHttp(workspace, {
    reset() {
      sequence = 0;
      records.clear();
      singletons.clear();
    },
    lookup: (path) => records.get(singletons.get(path) ?? path),
    list(parentId) {
      if (parentId === undefined)
        return [...records.values()].filter(({ _links }) =>
          _links.self.href.startsWith('/orders/'),
        );
      const parent = `/orders/${parentId}`;
      if (!records.has(parent)) throw missing();
      return [...records.values()].filter(
        ({ _links }) =>
          _links.self.href.startsWith('/batch-shipment-requests/') &&
          _links['ev:contract'].href === parent,
      );
    },
    post(operation, { args: [parentId], body, now, path }) {
      // Stable receipt IDs for the workshop's fixed in-memory clock, not a
      // production identifier scheme.
      const batch = operation.endsWith('BatchShipment');
      const type = batch ? 'batch-shipment' : 'shipment';
      const prefix =
        operation === 'signContractOrder'
          ? 'order'
          : `${type}-${operation.startsWith('requestRequest') ? 'request' : 'receipt'}`;
      const id = `${prefix}-${now.replace(/[:TZ]/g, '')}-${++sequence}`;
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

async function runGate(target, gate) {
  let stdout;
  try {
    ({ stdout } = await exec(
      join(root, 'scripts/evidence'),
      [
        'test',
        '--workspace',
        workspace,
        '--target',
        target,
        '--json',
        '--baseline-workspace',
        baseline,
        '--gate',
        gate,
        '--tier',
        'smoke',
        '--tier',
        'happy',
      ],
      { cwd: root, maxBuffer: 12 * 1024 * 1024, timeout: 90_000 },
    ));
  } catch (error) {
    throw new Error(
      `${error.message}\n${error.stdout ?? ''}\n${error.stderr ?? ''}`,
    );
  }
  const report = JSON.parse(stdout);
  const suite = report.suites?.[0];
  if (
    !report.passed ||
    report.suites.length !== 1 ||
    !suite.selectedFlowCount ||
    !suite.steps.length ||
    !suite.steps.every(
      (step) => step.passed && !step.skipped && !step.driftIssues?.length,
    )
  )
    throw new Error(stdout);
  return suite;
}

async function verifyOrderGates() {
  for (const [gate, expected] of [
    ['regression', 'whole-shipment'],
    ['dod', 'member-batches'],
  ]) {
    const server = createOrderServer();
    try {
      const target = await listen(server);
      const suite = await runGate(target, gate);
      const flows = [...new Set(suite.steps.map(({ flow }) => flow))];
      assert.ok(
        flows.includes(expected),
        `Unexpected ${gate} selection: ${flows.join(', ')}`,
      );
      if (gate === 'regression') {
        assert.deepEqual(
          flows.filter((id) => !id.startsWith('read.')),
          [expected],
        );
        assert.ok(flows.some((id) => id.startsWith('read.')));
      }
      const headers = {
        'x-evidence-role': '9585a5ab-7019-5067-ab54-051836b482b6',
        'x-evidence-actor': 'purchaser',
      };
      const discovery = await (await fetch(target, { headers })).json();
      const orders = discovery._links['ev:orders'].href;
      const page = await (
        await fetch(`${target}${orders}?limit=1`, { headers })
      ).json();
      assert.equal(page._links.start.href, '/');
      const [order] = page._embedded['ev:orders'];
      assert.equal(order._links.collection.href, orders);
      const batches = await (
        await fetch(target + order._links['ev:child-batch-shipments'].href, {
          headers,
        })
      ).json();
      assert.equal(
        batches._embedded['ev:batch-shipments'].length,
        gate === 'regression' ? 0 : 2,
      );
      const confirmations = suite.steps.filter(
        ({ flow, method, url }) =>
          flow === expected &&
          method === 'POST' &&
          new URL(url).pathname.endsWith('/confirmation'),
      );
      const confirmationUrls = new Set(confirmations.map(({ url }) => url));
      assert.equal(confirmationUrls.size, gate === 'regression' ? 1 : 2);
      for (const url of confirmationUrls) {
        const read = await fetch(url, { headers });
        assert.equal(read.status, 200);
        const etag = read.headers.get('etag');
        assert.ok(etag);
        const receipt = await read.json();
        if (gate === 'regression') assert.equal(receipt.shipped_quantity, 4);
        else {
          assert.equal(receipt.batch_quantity, 2);
          assert.equal(receipt.batch_total_minor, 1800);
        }
        const cached = await fetch(url, {
          headers: { ...headers, 'If-None-Match': etag },
        });
        assert.equal(cached.status, 304);
        assert.equal(await cached.text(), '');
      }
      console.log(
        `${gate}: ${flows.join(', ')} (${suite.steps.length} steps; zero drift)`,
      );
    } finally {
      await close(server);
    }
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await verifyOrderGates();
