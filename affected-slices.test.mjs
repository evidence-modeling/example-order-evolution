import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./affected-slices.mjs', import.meta.url));
const sameDigest = `sha256:${'a'.repeat(64)}`;
const differentDigest = `sha256:${'b'.repeat(64)}`;
const slice = (
  sliceKey,
  dependsOn = [],
  semanticDigest = sameDigest,
  verificationDigest = sameDigest,
) => ({
  sliceKey,
  dependsOn,
  semanticDigest,
  serviceDigest: semanticDigest,
  verificationDigest,
  toolDigests: {},
});

function task(sliceKey, responsibility = 'service', obligationIds = []) {
  const operationRefs = ['write', 'read'];
  const occurrences = [
    { flowId: 'whole', occurrenceId: 'submit' },
    { flowId: 'batch', occurrenceId: 'submit' },
  ];
  const identity = {
    interactionRefs: [],
    occurrences: ['["batch","submit"]', '["whole","submit"]'],
    operationRefs: ['read', 'write'],
    responsibility,
    sliceKey,
  };
  const digest = createHash('sha256')
    .update(`${JSON.stringify(identity)}\n`)
    .digest('hex');
  return {
    taskId: `implementation-task-${digest}`,
    responsibility,
    sliceKey,
    objective: 'Deliver the order operation',
    operationRefs,
    interactionRefs: [],
    occurrences,
    requires: [],
    scenarioPrerequisites: [],
    resources: [],
    completionCriteria: [],
    obligationRefs: obligationIds.map((clientObligationId) => ({
      kind: 'client',
      clientObligationId,
    })),
    gaps: [],
    sources: [],
  };
}

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'affected-slices-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const write = (revision, name, data) => {
    const file = join(root, revision, '.evidence/delivery', name);
    mkdirSync(dirname(file), { recursive: true });
    const bytes = JSON.stringify(data);
    writeFileSync(file, bytes);
    return `sha256:${createHash('sha256').update(bytes).digest('hex')}`;
  };
  const publish = (
    revision,
    slices,
    {
      modelId = 'orders',
      problem = '#/components/schemas/ProblemDetails',
      tasks = slices.map(({ sliceKey }) => task(sliceKey)),
      editPlan = () => {},
      editManifest = () => {},
    } = {},
  ) => {
    const byteDigest = write(revision, 'release/openapi.json', {
      openapi: '3.1.0',
      paths: {
        '/': { $ref: '#/components/pathItems/root~1entry' },
        '/orders': {
          get: {
            responses: { 405: { $ref: '#/components/responses/unsupported' } },
          },
        },
      },
      components: {
        pathItems: {
          'root/entry': {
            get: {
              responses: {
                200: {
                  content: {
                    'application/hal+json': {
                      example: { _links: { 'ev:orders': { href: '/orders' } } },
                    },
                  },
                },
              },
            },
          },
        },
        responses: {
          unsupported: {
            content: {
              'application/problem+json': { schema: { $ref: problem } },
            },
          },
        },
        schemas: { ProblemDetails: { type: 'object' } },
      },
    });
    const entries = slices.map((entry) => {
      const sliceTasks = tasks.filter(
        ({ sliceKey }) => sliceKey === entry.sliceKey,
      );
      const obligations = new Set();
      for (const { obligationRefs } of sliceTasks)
        for (const { clientObligationId } of obligationRefs)
          obligations.add(clientObligationId);
      return {
        ...entry,
        taskIds: sliceTasks.map(({ taskId }) => taskId),
        clientObligationIds: [...obligations],
      };
    });
    const source = {
      kind: 'workspace',
      modelId,
      modelDigest: revision === 'v1' ? sameDigest : differentDigest,
      policyDigest: sameDigest,
    };
    const plan = {
      kind: 'ImplementationPlan',
      source: { ...source },
      data: {
        sliceKeys: entries.map(({ sliceKey }) => sliceKey),
        interactions: [],
        tasks,
        batches: entries.map(({ sliceKey, taskIds }) => ({
          batchId: sliceKey,
          sliceKeys: [sliceKey],
          taskIds,
        })),
        gaps: [],
        sources: [],
      },
    };
    editPlan(plan);
    const planDigest = write(revision, 'implementation/plan.json', plan);
    const manifest = {
      kind: 'ImplementationManifest',
      source,
      data: {
        openApiBase: 'release-root',
        openApi: { file: 'openapi.json', byteDigest },
        products: {
          'implementation.plan': {
            base: 'implementation-root',
            files: {
              'plan.json': planDigest,
              'tasks.md': sameDigest,
              'interactions.md': sameDigest,
            },
          },
        },
        slices: entries,
      },
    };
    editManifest(manifest);
    write(revision, 'implementation/manifest.json', manifest);
  };
  const run = () =>
    spawnSync(process.execPath, [script, join(root, 'v1'), join(root, 'v2')], {
      encoding: 'utf8',
    });
  return { publish, run, write };
}

test('rejects an OpenAPI replacement before reporting unchanged slices', (t) => {
  const { publish, run, write } = fixture(t);
  for (const revision of ['v1', 'v2']) publish(revision, [slice('same')]);
  write('v2', 'release/openapi.json', { openapi: '3.1.0', paths: {} });
  const result = run();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /OpenAPI digest does not match/);
  assert.equal(result.stdout, '');
});

test('reports direct, reverse and tool impact without crossing revision edges', (t) => {
  const { publish, run } = fixture(t);
  const stable = slice('prerequisite');
  const removedObligation = `client-obligation-${'1'.repeat(64)}`;
  const oldTask = task('removed', 'client', [removedObligation]);
  const oldSlices = [
    slice('removed'),
    slice('old-dependent', ['removed']),
    slice('old-tail', ['old-dependent']),
    slice('cross-revision'),
    slice('changed'),
    slice('new-dependent'),
    { ...slice('tool', ['prerequisite']), toolDigests: { bruno: sameDigest } },
    {
      ...slice('tool-consumer', ['tool']),
      toolDigests: { bruno: sameDigest, other: differentDigest },
    },
    stable,
  ];
  publish('v1', oldSlices, {
    tasks: [...oldSlices.map(({ sliceKey }) => task(sliceKey)), oldTask],
  });
  publish('v2', [
    slice('old-dependent'),
    slice('old-tail'),
    slice('cross-revision', ['old-dependent']),
    slice('added', ['prerequisite']),
    slice('changed', [], differentDigest, differentDigest),
    slice('new-dependent', ['changed']),
    {
      ...slice('tool', ['prerequisite']),
      toolDigests: { bruno: differentDigest },
    },
    {
      ...slice('tool-consumer', ['tool']),
      toolDigests: { other: differentDigest, bruno: sameDigest },
    },
    stable,
  ]);
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  const lines = result.stdout.trim().split('\n');
  const impact = JSON.parse(lines.pop());
  assert.deepEqual(lines, [
    'Changed (1): changed',
    'Added (1): added',
    'Removed (1): removed',
    'Dependents (3): new-dependent, old-dependent, old-tail',
    'Affected (6): added, changed, new-dependent, old-dependent, old-tail, removed',
    'Tool changes (2): changed, tool',
    'Tool-only (1): tool',
    'Regression candidates (7): added, changed, new-dependent, old-dependent, old-tail, prerequisite, tool',
  ]);
  assert.deepEqual(impact, {
    affectedTaskIds: [
      ...[
        'added',
        'changed',
        'new-dependent',
        'old-dependent',
        'old-tail',
        'removed',
      ].map((key) => task(key).taskId),
      oldTask.taskId,
    ].sort(),
    clientObligationIds: [removedObligation],
    verificationChanged: ['changed', 'tool'],
    bindingComparison: { status: 'not-compared' },
  });
});

test('observation changes keep service tasks out of the directly changed slice', (t) => {
  const { publish, run } = fixture(t);
  const newObligation = `client-obligation-${'2'.repeat(64)}`;
  const client = task('observed', 'client', [newObligation]);
  const verification = task('observed', 'verification', [newObligation]);
  const service = task('observed');
  const dependent = task('consumer');
  const consumer = slice('consumer', ['observed']);
  publish('v1', [slice('observed'), consumer], {
    tasks: [
      task('observed', 'client'),
      task('observed', 'verification'),
      service,
      dependent,
    ],
  });
  publish(
    'v2',
    [
      { ...slice('observed', [], differentDigest), serviceDigest: sameDigest },
      consumer,
    ],
    { tasks: [client, verification, service, dependent] },
  );
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  const impact = JSON.parse(result.stdout.trim().split('\n').at(-1));
  assert.deepEqual(impact, {
    affectedTaskIds: [
      client.taskId,
      verification.taskId,
      dependent.taskId,
    ].sort(),
    clientObligationIds: [newObligation],
    verificationChanged: [],
    bindingComparison: { status: 'not-compared' },
  });
});

for (const field of [
  'semanticDigest',
  'serviceDigest',
  'verificationDigest',
  'toolDigests',
]) {
  test(`rejects missing ${field} in both revisions before reporting impact`, (t) => {
    const { publish, run } = fixture(t);
    const entry = slice('unchanged');
    delete entry[field];
    publish('v1', [entry]);
    publish('v2', [entry]);
    const result = run();
    assert.equal(result.status, 1, result.stderr);
    assert.ok(
      result.stderr.includes(`slice unchanged has missing or invalid ${field}`),
      result.stderr,
    );
    assert.equal(result.stdout, '');
  });
}

test('rejects malformed digests on either side, including added and removed slices', (t) => {
  const { publish, run } = fixture(t);
  publish('v1', [{ ...slice('removed'), semanticDigest: 'sha256:abc' }]);
  publish('v2', []);
  const before = run();
  assert.equal(before.status, 1, before.stderr);
  assert.match(
    before.stderr,
    /v1.*manifest\.json: slice removed has missing or invalid semanticDigest/,
  );
  assert.equal(before.stdout, '');

  publish('v1', []);
  publish('v2', [{ ...slice('added'), verificationDigest: null }]);
  const after = run();
  assert.equal(after.status, 1, after.stderr);
  assert.match(
    after.stderr,
    /v2.*manifest\.json: slice added has missing or invalid verificationDigest/,
  );
  assert.equal(after.stdout, '');
});

for (const revision of ['v1', 'v2']) {
  test(`rejects a replaced ${revision} plan before reporting impact`, (t) => {
    const { publish, run, write } = fixture(t);
    publish('v1', [slice('removed')]);
    publish('v2', [slice('added')]);
    write(revision, 'implementation/plan.json', { kind: 'ImplementationPlan' });
    const result = run();
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, /ImplementationPlan digest does not match/);
    assert.equal(result.stdout, '');
  });
}

test('rejects a rehashed plan from a different revision or an older wire contract', (t) => {
  const { publish, run } = fixture(t);
  publish('v2', [slice('added')]);
  for (const [editPlan, error] of [
    [
      (plan) => {
        plan.source.modelDigest = differentDigest;
      },
      /plan source does not match manifest/,
    ],
    [
      (plan) => {
        plan.schemaVersion = 1;
      },
      /expected current ImplementationPlan/,
    ],
  ]) {
    publish('v1', [slice('removed')], { editPlan });
    const result = run();
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, error);
    assert.equal(result.stdout, '');
  }
});

test('rejects a rehashed removed task with a forged identity', (t) => {
  const { publish, run } = fixture(t);
  const removed = task('removed');
  publish('v1', [slice('removed')], {
    tasks: [{ ...removed, responsibility: 'client' }],
  });
  publish('v2', []);
  const result = run();
  assert.equal(result.status, 1, result.stderr);
  assert.ok(
    result.stderr.includes(`task ${removed.taskId} has invalid identity`),
  );
  assert.equal(result.stdout, '');
});

test('rejects task and obligation indexes that disagree with the plan', (t) => {
  const { publish, run } = fixture(t);
  const obligationId = `client-obligation-${'3'.repeat(64)}`;
  publish('v1', []);
  for (const field of ['taskIds', 'clientObligationIds']) {
    publish('v2', [slice('added')], {
      tasks: [task('added', 'client', [obligationId])],
      editManifest(manifest) {
        manifest.data.slices[0][field] = [];
      },
    });
    const result = run();
    assert.equal(result.status, 1, result.stderr);
    assert.ok(result.stderr.includes(`added ${field} do not match plan`));
    assert.equal(result.stdout, '');
  }
});

test('rejects an incomparable revision and invalid OpenAPI references before reporting impact', (t) => {
  const { publish, run } = fixture(t);
  publish('v1', []);
  publish('v2', [], { modelId: 'other' });
  let result = run();
  assert.equal(result.status, 1);
  assert.match(result.stderr, /same model/);
  assert.equal(result.stdout, '');
  for (const [problem, error] of [
    ['other.json', /Expected a local OpenAPI reference/],
    ['#/components/schemas/Missing', /Unresolved OpenAPI reference/],
  ]) {
    publish('v2', [], { problem });
    result = run();
    assert.equal(result.status, 1);
    assert.match(result.stderr, error);
    assert.equal(result.stdout, '');
  }
});
