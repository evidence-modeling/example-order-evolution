import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function slices(revision) {
  const file = new URL(
    `${revision}/.evidence/acceptance/index/manifest.json`,
    import.meta.url,
  );
  const { paths, slices } = JSON.parse(readFileSync(file, 'utf8'));
  const entry = new URL(
    `${revision}/${paths.openapiEntryFile}`,
    import.meta.url,
  );
  const spec = JSON.parse(readFileSync(entry, 'utf8'));
  const get = (path) =>
    JSON.parse(readFileSync(new URL(spec.paths[path].$ref, entry), 'utf8')).get;
  // Both revisions expose the same discovery and error contract outside the write slices.
  const root = get('/').responses[200].content['application/hal+json'].example;
  assert.equal(root._links['ev:orders'].href, '/orders');
  assert.match(
    get('/orders').responses[405].content['application/problem+json'].schema
      .$ref,
    /\/ProblemDetails\.json$/,
  );
  return new Map(slices.map(({ sliceKey, digest }) => [sliceKey, digest]));
}
const baseline = slices('v1');
const current = slices('v2');
const changed = [...current.keys()].filter(
  (key) => baseline.has(key) && baseline.get(key) !== current.get(key),
);
const added = [...current.keys()].filter((key) => !baseline.has(key));
const deleted = [...baseline.keys()].filter((key) => !current.has(key));
const affected = [...changed, ...added, ...deleted].sort();
for (const [label, keys] of [
  ['Changed', changed],
  ['Added', added],
  ['Removed', deleted],
  ['Affected', affected],
])
  console.log(`${label} (${keys.length}): ${keys.sort().join(', ') || '—'}`);
