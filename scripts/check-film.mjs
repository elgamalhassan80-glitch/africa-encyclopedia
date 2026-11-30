// Production guard: the film player may only point at a real, shipped film asset.
// Fails the build if FILM.src is a test/local path, or the referenced file or
// subtitle folder does not exist under public/, or a test folder sits in public/.
import { readFileSync, existsSync } from 'fs';
const s = readFileSync('src/filmplayer.tsx', 'utf8');
const g = k => (s.match(new RegExp(k + ":\\s*'([^']*)'", 'g')) || []).length ? s.match(new RegExp("export const FILM[^]*?" + k + ":\\s*'([^']*)'"))[1] : '';
const m = s.includes('export const FILM') ? [0, g('src'), g('tracksBase'), g('lowSrc'), g('poster')] : null;
let fail = 0;
if (!m) { console.error('check-film: FILM config not found'); process.exit(1); }
const [, src, base, low, poster] = m;
if (existsSync('public/test')) { console.error('check-film: public/test must not exist in a production build'); fail = 1; }
if (src) {
  if (/test|localhost|127\.0\.0\.1|file:|tmp/i.test(src + base)) { console.error('check-film: test/local path in FILM: ' + src + ' ' + base); fail = 1; }
  const rel = p => 'public/' + p.replace(/^\.\//, '');
  if (!existsSync(rel(src))) { console.error('check-film: film file missing: ' + rel(src)); fail = 1; }
  if (!low || !existsSync(rel(low))) { console.error('check-film: 480p file missing: ' + low); fail = 1; }
  if (poster && !existsSync(rel(poster))) { console.error('check-film: poster missing: ' + poster); fail = 1; }
  if (!existsSync(rel(base))) { console.error('check-film: subtitle folder missing: ' + rel(base)); fail = 1; }
}
if (fail) process.exit(1);
console.log('check-film: ok (' + (src ? 'film enabled' : 'film gated off') + ')');
