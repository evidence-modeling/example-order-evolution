import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));

function checkOpenApi(file, byteDigest) {
  const bytes = readFileSync(file);
  assert.equal(
    `sha256:${createHash('sha256').update(bytes).digest('hex')}`,
    byteDigest,
    `${file}: OpenAPI digest does not match the implementation manifest`,
  );
  const spec = JSON.parse(bytes.toString('utf8'));
  assert.match(spec.openapi, /^3\.1\.\d+$/);
  function resolve(node) {
    const seen = new Set();
    while (node && Object.hasOwn(node, '$ref')) {
      const ref = node.$ref;
      assert.match(ref, /^#\//, 'Expected a local OpenAPI reference');
      assert.ok(!seen.has(ref), `Cyclic OpenAPI reference: ${ref}`);
      seen.add(ref);
      node = decodeURIComponent(ref.slice(2))
        .split('/')
        .reduce((value, part) => {
          const key = part.replaceAll('~1', '/').replaceAll('~0', '~');
          return value && Object.hasOwn(value, key) ? value[key] : undefined;
        }, spec);
      assert.ok(node, `Unresolved OpenAPI reference: ${ref}`);
    }
    return node;
  }
  const response = (path, status) =>
    resolve(resolve(resolve(spec.paths[path]).get).responses[status]);
  const root = response('/', 200).content['application/hal+json'].example;
  assert.equal(root._links['ev:orders'].href, '/orders');
  const problem = response('/orders', 405).content['application/problem+json']
    .schema;
  const canonical = spec.components?.schemas?.ProblemDetails;
  assert.ok(canonical, 'Missing ProblemDetails schema');
  assert.equal(
    resolve(problem),
    resolve(canonical),
    'Expected the ProblemDetails schema',
  );
}

function snapshot(revision) {
  const delivery = join(revision, '.evidence/delivery');
  const file = join(delivery, 'implementation/manifest.json');
  const manifest = readJson(file);
  const { kind, source, data } = manifest;
  assert.ok(
    kind === 'ImplementationManifest' &&
      Object.keys(manifest).length === 3 &&
      Object.hasOwn(manifest, 'source') &&
      Object.hasOwn(manifest, 'data') &&
      source?.modelId &&
      !Object.hasOwn(data ?? {}, 'sliceVersion') &&
      data?.openApiBase === 'release-root' &&
      data?.openApi?.file === 'openapi.json',
    `${file}: expected current ImplementationManifest for a published revision`,
  );
  checkOpenApi(
    join(delivery, 'release', data.openApi.file),
    data.openApi.byteDigest,
  );
  const slices = new Map();
  for (const entry of data.slices) {
    assert.ok(
      !slices.has(entry.sliceKey),
      `Duplicate slice: ${entry.sliceKey}`,
    );
    for (const field of ['semanticDigest', 'verificationDigest']) {
      const digest = entry[field];
      assert.ok(
        typeof digest === 'string' && /^sha256:[0-9a-f]{64}$/.test(digest),
        `${file}: slice ${entry.sliceKey} has missing or invalid ${field}`,
      );
    }
    slices.set(entry.sliceKey, entry);
  }
  return { modelId: source.modelId, slices };
}

function reverseClosure(slices, roots) {
  const reverse = new Map();
  for (const { sliceKey, dependsOn } of slices.values()) {
    for (const upstream of dependsOn) {
      assert.ok(
        slices.has(upstream),
        `Missing prerequisite ${upstream} for ${sliceKey}`,
      );
      if (!reverse.has(upstream)) reverse.set(upstream, []);
      reverse.get(upstream).push(sliceKey);
    }
  }
  const reached = new Set(roots);
  for (const key of reached)
    for (const dependent of reverse.get(key) ?? []) reached.add(dependent);
  return reached;
}

const revisions = process.argv.slice(2);
assert.ok(
  revisions.length === 0 || revisions.length === 2,
  'Provide both revision paths',
);
const [before, after] = (
  revisions.length
    ? revisions
    : [join(import.meta.dirname, 'v1'), join(import.meta.dirname, 'v2')]
).map(snapshot);
assert.equal(
  before.modelId,
  after.modelId,
  'Expected revisions of the same model',
);
const baseline = before.slices;
const current = after.slices;
const changed = [];
const added = [];
const toolChanges = [];
for (const [key, entry] of current) {
  const previous = baseline.get(key);
  if (!previous) {
    added.push(key);
    continue;
  }
  if (previous.semanticDigest !== entry.semanticDigest) changed.push(key);
  if (previous.verificationDigest !== entry.verificationDigest)
    toolChanges.push(key);
}
const removed = [...baseline.keys()].filter((key) => !current.has(key));
const direct = new Set([...changed, ...added, ...removed]);
// Each path must exist end to end in one revision.
const affected = new Set([
  ...reverseClosure(baseline, direct),
  ...reverseClosure(current, direct),
]);
const dependents = [...affected].filter((key) => !direct.has(key));
const toolOnly = toolChanges.filter((key) => !affected.has(key));
const regression = new Set(
  [...affected, ...toolChanges].filter((key) => current.has(key)),
);
for (const key of regression)
  for (const prerequisite of current.get(key).dependsOn)
    regression.add(prerequisite);

for (const [label, keys] of [
  ['Changed', changed],
  ['Added', added],
  ['Removed', removed],
  ['Dependents', dependents],
  ['Affected', [...affected]],
  ['Tool changes', toolChanges],
  ['Tool-only', toolOnly],
  ['Regression candidates', [...regression]],
])
  console.log(`${label} (${keys.length}): ${keys.sort().join(', ') || '—'}`);
