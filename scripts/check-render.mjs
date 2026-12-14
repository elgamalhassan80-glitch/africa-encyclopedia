// Guard: the built site in docs/ must actually render its main routes.
// A build that compiles but throws at runtime leaves a blank page in public,
// which happened on 2026-12-14 when an anatomy entry lacked its signs array.
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { extname, join, normalize } from 'path';

const PUPPETEER = process.env.PUPPETEER_MODULE || '/tmp/shot/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js';
const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const ROOT = 'docs';
const ROUTES = ['#/', '#/animals', '#/countries', '#/atlas'];
const MIN_TEXT = 3000;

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
for (const route of ROUTES) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e).slice(0, 300)));
  await page.setViewport({ width: 390, height: 844 });
  await page.evaluateOnNewDocument(() => { localStorage.setItem('africa-profile', JSON.stringify({ dobDay: 1, dobMonth: 1, dobYear: 1990 })); });
  await page.goto(`http://127.0.0.1:${port}/${route}`, { waitUntil: 'load', timeout: 45000 });
  await new Promise(r => setTimeout(r, 9000));
  const info = await page.evaluate(() => ({ html: (document.getElementById('root') || {}).innerHTML?.length || 0, text: document.body.innerText.length }));
  const ok = !errors.length && info.html > 20000 && info.text > MIN_TEXT;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${route}  rootHtml=${info.html} text=${info.text}${errors.length ? '  errors=' + errors.join(' | ') : ''}`);
  if (!ok) failed++;
  await page.close();
}
await browser.close();
server.close();
if (failed) { console.error(`FAIL: ${failed} of ${ROUTES.length} routes did not render. Refusing to publish.`); process.exit(1); }
console.log(`OK: all ${ROUTES.length} routes render.`);
