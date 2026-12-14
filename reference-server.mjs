import assert from 'node:assert/strict';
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
  if (!Number.isSafeInteger(value) || value < min) throw invalid();
  return value;
}

function createOrderServer() {
  let sequence = 0;
  const records = new Map();
  const singletons = new Map();
  function put(href, fields, links) {
    const data = hal(href, fields, links);
    records.set(href, data);
    return data;
  }
  return fixture(workspace, {
    records,
    reset() {
      records.clear();
      singletons.clear();
    },
    lookup: (path) => records.get(singletons.get(path) ?? path),
    children(_path, [parentId]) {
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
    const order = page._embedded['ev:orders'][0];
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
    if (
      !expected.every((id) => flows.includes(id)) ||
      (gate === 'regression' &&
        (flows.filter((id) => !id.startsWith('read.')).length !== 1 ||
          !flows.some((id) => id.startsWith('read.'))))
    )
      throw new Error(`Unexpected ${gate} selection: ${flows.join(', ')}`);
    console.log(
      `${gate}: ${flows.join(', ')} (${suite.steps.length} steps; zero drift)`,
    );
  } finally {
    await close(server);
  }
}
