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
) => ({ sliceKey, dependsOn, semanticDigest, verificationDigest });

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
    write(revision, 'implementation/manifest.json', {
      kind: 'ImplementationManifest',
      schemaVersion: 2,
      source: { modelId },
      data: {
        sliceVersion: 2,
        openApiBase: 'release-root',
        openApi: { file: 'openapi.json', byteDigest },
        slices,
      },
    });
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
  publish('v1', [
    slice('removed'),
    slice('old-dependent', ['removed']),
    slice('old-tail', ['old-dependent']),
    slice('cross-revision'),
    slice('changed'),
    slice('new-dependent'),
    slice('tool', ['prerequisite']),
    slice('tool-consumer', ['tool']),
    stable,
  ]);
  publish('v2', [
    slice('old-dependent'),
    slice('old-tail'),
    slice('cross-revision', ['old-dependent']),
    slice('added', ['prerequisite']),
    slice('changed', [], differentDigest, differentDigest),
    slice('new-dependent', ['changed']),
    slice('tool', ['prerequisite'], sameDigest, differentDigest),
    slice('tool-consumer', ['tool']),
    stable,
  ]);
  const result = run();
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(result.stdout.trim().split('\n'), [
    'Changed (1): changed',
    'Added (1): added',
    'Removed (1): removed',
    'Dependents (3): new-dependent, old-dependent, old-tail',
    'Affected (6): added, changed, new-dependent, old-dependent, old-tail, removed',
    'Tool changes (2): changed, tool',
    'Tool-only (1): tool',
    'Regression candidates (7): added, changed, new-dependent, old-dependent, old-tail, prerequisite, tool',
  ]);
});

for (const field of ['semanticDigest', 'verificationDigest']) {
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
