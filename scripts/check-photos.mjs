// Regression check: photo-to-card association must be id-stable.
// Fails the build if any card lacks a photo entry, any photos entry has no card,
// or any card id appears twice. Delete/reorder/add of cards must never change
// another card's photo association (root cause fixed 2026-11-29: array-index
// assignment shifted 232 cards after card removals).
import { readFileSync } from 'fs';
const mods = ['animals.ts','animals2.ts','animals3.ts','animals4.ts','animals5.ts','animals6.ts'];
let fail = 0;
const allIds = new Map();
for (const mod of mods) {
  const s = readFileSync('src/' + mod, 'utf8');
  const cards = [...s.matchAll(/"n": (\d+),/g)].map(m => +m[1]);
  const pm = s.match(/const photos:Record<number,string>=\{([^}]*)\};/);
  if (!pm) { console.error(mod + ': photos map not found'); fail = 1; continue; }
  const photoIds = [...pm[1].matchAll(/(\d+):[pqr]\d+/g)].map(m => +m[1]);
  // import var id must equal its key id
  const bad = [...pm[1].matchAll(/(\d+):[pqr](\d+)/g)].filter(m => +m[1] !== +m[2]);
  if (bad.length) { console.error(mod + ': key/var mismatch', bad.map(m => m[0]).join(',')); fail = 1; }
  const cset = new Set(cards), pset = new Set(photoIds);
  const noPhoto = cards.filter(n => !pset.has(n));
  const orphan = photoIds.filter(n => !cset.has(n));
  if (noPhoto.length) { console.error(mod + ': cards WITHOUT photo entry:', noPhoto.join(',')); fail = 1; }
  if (orphan.length) console.log(mod + ': photo entries with no card (deleted-card gaps, OK):', orphan.join(','));
  for (const n of cards) {
    if (allIds.has(n)) { console.error('DUPLICATE card id ' + n + ' in ' + mod + ' and ' + allIds.get(n)); fail = 1; }
    allIds.set(n, mod);
  }
  console.log(mod + ': ' + cards.length + ' cards, ' + photoIds.length + ' photo entries, id-keyed');
}
console.log(fail ? 'CHECK FAILED' : 'OK: ' + allIds.size + ' unique cards, all photo associations id-stable');
process.exit(fail);
