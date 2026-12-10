import { readFileSync } from 'node:fs';

function slices(revision) {
  const file = new URL(
    `${revision}/.evidence/acceptance/index/manifest.json`,
    import.meta.url,
  );
  const { slices } = JSON.parse(readFileSync(file, 'utf8'));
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
