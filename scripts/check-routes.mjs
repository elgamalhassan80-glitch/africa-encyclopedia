// Guard: every route the app declares must render in the built site in docs/.
// The route list is read from src/App.tsx at run time, so a section added today
// is covered by the next verify without anyone editing a list here.
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { readFileSync } from 'fs';
import { extname, join, normalize } from 'path';

const PUPPETEER = process.env.PUPPETEER_MODULE || '/tmp/shot/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const ROOT = 'docs';
const MIN_HTML = 3000;
const MIN_TEXT = 400;

const app = readFileSync('src/App.tsx', 'utf8');
const declared = [...app.matchAll(/<Route\s+path="([^"]+)"/g)].map(m => m[1]);
const routes = [...new Set(['/', ...declared])].filter(p => !p.includes(':') && !p.includes('*'));
if (!routes.length) { console.error('FAIL: no routes found in src/App.tsx'); process.exit(1); }

const types = { '.html':'text/html', '.js':'text/javascript', '.css':'text/css', '.png':'image/png', '.jpg':'image/jpeg', '.svg':'image/svg+xml', '.json':'application/json', '.webp':'image/webp', '.woff2':'font/woff2' };
const server = createServer(async (req, res) => {
  try {
    const url = decodeURIComponent((req.url || '/').split('?')[0]);
    let p = normalize(join(ROOT, url === '/' ? 'index.html' : url));
    if (!p.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
    let body;
    try { body = await readFile(p); }
    catch { body = await readFile(join(ROOT, 'index.html')); p = 'index.html'; }
    res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' });
    res.end(body);
  } catch (e) { res.writeHead(500); res.end('err'); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

let puppeteer;
try { puppeteer = (await import(PUPPETEER)).default; }
catch (e) { console.error('FAIL: cannot load puppeteer-core from ' + PUPPETEER + ' (' + e.message + ')'); process.exit(1); }
const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] });

let failed = 0;
const fails = [];
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844 });
await page.evaluateOnNewDocument(() => { localStorage.setItem('africa-profile', JSON.stringify({ dobDay: 1, dobMonth: 1, dobYear: 1990 })); });
let errors = [];
page.on('pageerror', e => errors.push(String(e).slice(0, 200)));
for (const [i, route] of routes.entries()) {
  errors = [];
  const hash = '#' + (route === '/' ? '/' : route);
  try {
    await page.goto(`http://127.0.0.1:${port}/?audit=routecheck${i}${hash}`, { waitUntil: 'load', timeout: 45000 });
  } catch (e) {
    failed++; fails.push(`${route} navigation failed: ${String(e).slice(0, 120)}`);
    continue;
  }
  const budget = route === '/atlas' ? 12000 : 3500;
  const started = Date.now();
  let last = -1, stable = 0, info = { html: 0, text: 0 };
  while (Date.now() - started < budget) {
    await new Promise(r => setTimeout(r, 300));
    info = await page.evaluate(() => ({ html: (document.getElementById('root') || {}).innerHTML?.length || 0, text: document.body.innerText.length }));
    if (info.text === last && info.text > MIN_TEXT) { stable++; if (stable >= 2) break; } else stable = 0;
    last = info.text;
  }
  const ok = !errors.length && info.html > MIN_HTML && info.text > MIN_TEXT;
  if (!ok) { failed++; fails.push(`${route} rootHtml=${info.html} text=${info.text}${errors.length ? ' errors=' + errors.join(' | ') : ''}`); }
}
await browser.close();
server.close();
for (const f of fails) console.error('FAIL ' + f);
if (failed) { console.error(`FAIL: ${failed} of ${routes.length} declared routes did not render. Refusing to publish.`); process.exit(1); }
console.log(`OK: all ${routes.length} declared routes render (list read from src/App.tsx).`);
