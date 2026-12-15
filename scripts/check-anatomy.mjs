// Guard: every anatomy entry must hang off a card that exists.
// The section renders only when an entry key equals the card's lat field,
// so a key like 'Giraffa camelopardalis' silently never attaches to a card
// whose lat is 'Giraffa' (root cause of a silent miss on 2026-12-14).
import { readFileSync, readdirSync } from 'fs';
const src = readFileSync('src/anatomy.tsx', 'utf8');
const start = src.indexOf('const anatomy: Record<string, SpeciesAnatomy> = {');
const end = src.indexOf('export function AnatomyCoverage');
if (start < 0 || end < 0) { console.error('FAIL: cannot locate the anatomy record in src/anatomy.tsx'); process.exit(1); }
const block = src.slice(start, end);
const keys = [...block.matchAll(/^  '([^']+)': \{/gm)].map(m => m[1]);
const cardFiles = readdirSync('src').filter(f => /^animals\d*\.ts$/.test(f));
const lats = new Set();
for (const f of cardFiles) {
  const s = readFileSync('src/' + f, 'utf8');
  for (const m of s.matchAll(/"lat":\s*"([^"]+)"/g)) lats.add(m[1]);
}
const orphans = keys.filter(k => !lats.has(k));
const dupes = keys.filter((k, i) => keys.indexOf(k) !== i);
// a repeated key inside one object literal is not an error in JS: the later entry
// silently wins and the earlier one never renders (this happened on 2026-12-15).
const segs = block.split(/^  '([^']+)': \{/gm);
const missing = [];
for (let i = 1; i < segs.length; i += 2) {
  const name = segs[i], body = segs[i + 1] || '';
  const lacks = ['status', 'figures', 'signs', 'refs'].filter(f => !new RegExp('\\b' + f + ':').test(body));
  if (lacks.length) missing.push(name + ' (missing ' + lacks.join(', ') + ')');
}
console.log(`anatomy entries: ${keys.length}; cards: ${lats.size}`);
if (dupes.length) {
  console.error('FAIL: duplicate anatomy keys. The later entry silently wins, so the earlier one never renders:');
  for (const d of [...new Set(dupes)]) console.error('  - ' + d);
  process.exit(1);
}
if (missing.length) {
  console.error('FAIL: these anatomy entries lack one of status/figures/signs/refs:');
  for (const m of missing) console.error('  - ' + m);
  process.exit(1);
}
if (orphans.length) {
  console.error('FAIL: these anatomy keys match no card lat field, so their sections never render:');
  for (const o of orphans) console.error('  - ' + o);
  process.exit(1);
}
console.log('OK: every anatomy key matches a card.');
