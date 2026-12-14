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
console.log(`anatomy entries: ${keys.length}; cards: ${lats.size}`);
if (orphans.length) {
  console.error('FAIL: these anatomy keys match no card lat field, so their sections never render:');
  for (const o of orphans) console.error('  - ' + o);
  process.exit(1);
}
console.log('OK: every anatomy key matches a card.');
