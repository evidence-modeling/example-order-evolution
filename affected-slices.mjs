import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const digestOf = (bytes) => createHash('sha256').update(bytes).digest('hex');
const isDigest = (value) =>
  typeof value === 'string' && /^sha256:[0-9a-f]{64}$/.test(value);
const isName = (value) => typeof value === 'string' && value.length > 0;

function readVerifiedJson(file, byteDigest, label) {
  const bytes = readFileSync(file);
  assert.equal(
    `sha256:${digestOf(bytes)}`,
    byteDigest,
    `${file}: ${label} digest does not match the implementation manifest`,
  );
  return JSON.parse(bytes.toString('utf8'));
}

function checkOpenApi(file, byteDigest) {
  const spec = readVerifiedJson(file, byteDigest, 'OpenAPI');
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

function identities(values, label) {
  assert.ok(Array.isArray(values) && values.every(isName), `Invalid ${label}`);
  const index = new Set(values);
  assert.equal(index.size, values.length, `Duplicate ${label}`);
  return index;
}

function checkPlan(file, product, source, slices) {
  const digest = product?.files?.['plan.json'];
  assert.ok(
    product?.base === 'implementation-root' && isDigest(digest),
    `${file}: missing or invalid implementation.plan reference`,
  );
  const plan = readVerifiedJson(file, digest, 'ImplementationPlan');
  const { kind, source: planSource, data } = plan;
  assert.ok(
    kind === 'ImplementationPlan' &&
      Object.keys(plan).length === 3 &&
      Array.isArray(data?.tasks),
    `${file}: expected current ImplementationPlan`,
  );
  assert.deepEqual(
    planSource,
    source,
    `${file}: plan source does not match manifest`,
  );
  assert.deepEqual(
    identities(data.sliceKeys, `${file} plan slice keys`),
    new Set(slices.keys()),
    `${file}: plan slices do not match manifest`,
  );

  const tasks = new Map();
  const taskIds = new Map();
  const clientObligationIds = new Map();
  const obligationOwners = new Map();
  for (const key of slices.keys()) {
    taskIds.set(key, new Set());
    clientObligationIds.set(key, new Set());
  }
  for (const task of data.tasks) {
    const { taskId, sliceKey, responsibility, obligationRefs } = task;
    const label = `${file}: task ${taskId}`;
    assert.ok(slices.has(sliceKey), `${label} has unknown slice ${sliceKey}`);
    assert.ok(!tasks.has(taskId), `${label} is duplicated`);
    assert.equal(
      taskId,
      expectedTaskId(task, label),
      `${label} has invalid identity`,
    );
    tasks.set(taskId, responsibility);
    taskIds.get(sliceKey).add(taskId);
    assert.ok(
      Array.isArray(obligationRefs),
      `${label} has invalid obligationRefs`,
    );
    for (const ref of obligationRefs) {
      if (ref.kind === 'acceptance') continue;
      assert.ok(
        ref.kind === 'client' &&
          typeof ref.clientObligationId === 'string' &&
          /^client-obligation-[0-9a-f]{64}$/.test(ref.clientObligationId),
        `${label} has invalid client obligation reference`,
      );
      const id = ref.clientObligationId;
      assert.ok(
        !obligationOwners.has(id) || obligationOwners.get(id) === sliceKey,
        `${label} references client obligation ${id} from multiple slices`,
      );
      obligationOwners.set(id, sliceKey);
      clientObligationIds.get(sliceKey).add(id);
    }
  }
  for (const [key, slice] of slices) {
    for (const [field, bySlice] of [
      ['taskIds', taskIds],
      ['clientObligationIds', clientObligationIds],
    ]) {
      assert.deepEqual(
        identities(slice[field], `${file} ${key} ${field}`),
        bySlice.get(key),
        `${file}: ${key} ${field} do not match plan`,
      );
    }
  }
  return tasks;
}

function expectedTaskId(task, label) {
  const {
    responsibility,
    sliceKey,
    operationRefs,
    interactionRefs,
    occurrences,
  } = task;
  assert.ok(
    ['client', 'service', 'verification'].includes(responsibility),
    `${label} has invalid responsibility`,
  );
  identities(operationRefs, `${label} operationRefs`);
  identities(interactionRefs, `${label} interactionRefs`);
  assert.ok(Array.isArray(occurrences), `${label} has invalid occurrences`);
  const keys = occurrences.map(({ flowId, occurrenceId }) => {
    assert.ok(
      isName(flowId) && isName(occurrenceId),
      `${label} has invalid occurrence`,
    );
    return JSON.stringify([flowId, occurrenceId]);
  });
  identities(keys, `${label} occurrence keys`);
  // Identity hashes use sorted fields and a final newline.
  const identity = JSON.stringify({
    interactionRefs: [...interactionRefs].sort(),
    occurrences: keys.sort(),
    operationRefs: [...operationRefs].sort(),
    responsibility,
    sliceKey,
  });
  return `implementation-task-${digestOf(`${identity}\n`)}`;
}

function snapshot(revision) {
  const delivery = join(revision, '.evidence/delivery');
  const implementation = join(delivery, 'implementation');
  const file = join(implementation, 'manifest.json');
  const manifest = readJson(file);
  const { kind, source, data } = manifest;
  assert.ok(
    kind === 'ImplementationManifest' &&
      Object.keys(manifest).length === 3 &&
      Object.hasOwn(manifest, 'source') &&
      Object.hasOwn(manifest, 'data') &&
      isName(source?.modelId) &&
      isDigest(source.modelDigest) &&
      isDigest(source.policyDigest) &&
      !Object.hasOwn(data ?? {}, 'sliceVersion') &&
      data?.openApiBase === 'release-root' &&
      data?.openApi?.file === 'openapi.json' &&
      Array.isArray(data.slices),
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
    for (const field of [
      'semanticDigest',
      'serviceDigest',
      'verificationDigest',
    ]) {
      assert.ok(
        isDigest(entry[field]),
        `${file}: slice ${entry.sliceKey} has missing or invalid ${field}`,
      );
    }
    assert.ok(
      entry.toolDigests &&
        typeof entry.toolDigests === 'object' &&
        !Array.isArray(entry.toolDigests) &&
        Object.values(entry.toolDigests).every(isDigest),
      `${file}: slice ${entry.sliceKey} has missing or invalid toolDigests`,
    );
    slices.set(entry.sliceKey, entry);
  }
  const tasks = checkPlan(
    join(implementation, 'plan.json'),
    data.products?.['implementation.plan'],
    source,
    slices,
  );
  return { modelId: source.modelId, slices, tasks };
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
const verificationChanged = [];
const observationsChanged = new Set();
for (const [key, entry] of current) {
  const previous = baseline.get(key);
  if (!previous) {
    added.push(key);
    continue;
  }
  if (previous.semanticDigest !== entry.semanticDigest) {
    changed.push(key);
    if (previous.serviceDigest === entry.serviceDigest)
      observationsChanged.add(key);
  }
  if (
    previous.verificationDigest !== entry.verificationDigest ||
    !isDeepStrictEqual(previous.toolDigests, entry.toolDigests)
  )
    verificationChanged.push(key);
}
const removed = [...baseline.keys()].filter((key) => !current.has(key));
const direct = new Set([...changed, ...added, ...removed]);
// Each path must exist end to end in one revision.
const affected = new Set([
  ...reverseClosure(baseline, direct),
  ...reverseClosure(current, direct),
]);
const dependents = [...affected].filter((key) => !direct.has(key));
const toolOnly = verificationChanged.filter((key) => !affected.has(key));
const regression = new Set(
  [...affected, ...verificationChanged].filter((key) => current.has(key)),
);
for (const key of regression)
  for (const prerequisite of current.get(key).dependsOn)
    regression.add(prerequisite);

const affectedTaskIds = new Set();
const clientObligationIds = new Set();
for (const revision of [before, after]) {
  for (const key of affected) {
    const slice = revision.slices.get(key);
    if (!slice) continue;
    for (const taskId of slice.taskIds)
      if (
        !observationsChanged.has(key) ||
        revision.tasks.get(taskId) !== 'service'
      )
        affectedTaskIds.add(taskId);
    for (const id of slice.clientObligationIds) clientObligationIds.add(id);
  }
}

for (const [label, keys] of [
  ['Changed', changed],
  ['Added', added],
  ['Removed', removed],
  ['Dependents', dependents],
  ['Affected', [...affected]],
  ['Tool changes', verificationChanged],
  ['Tool-only', toolOnly],
  ['Regression candidates', [...regression]],
])
  console.log(`${label} (${keys.length}): ${keys.sort().join(', ') || '—'}`);
console.log(
  JSON.stringify({
    affectedTaskIds: [...affectedTaskIds].sort(),
    clientObligationIds: [...clientObligationIds].sort(),
    verificationChanged,
    bindingComparison: { status: 'not-compared' },
  }),
);
