/* موسوعة أفريقيا — offline support.
   - Online: page loads are network-first, so the newest content is always what is shown.
   - A complete build (HTML + JS + CSS + lazy chunks) is stored as one versioned cache. It only becomes
     the active offline version when every file is stored. A failed download discards the partial copy
     and the previous complete version keeps working.
   - Offline: the active complete version is served.
   - Photos and the narrated video are packed for the current build automatically, in short resumable
     steps driven by the page, so a long download never depends on one service-worker lifetime.
   - The pack is remembered as complete only when every photo and the whole video are stored. */
const SCOPE = self.registration.scope;
const META_CACHE = 'africa-meta';
const META_URL = new URL('__africa_meta__', SCOPE).href;
const PREFIX = 'africa-ver-';
const RUNTIME = 'africa-runtime';
const MEDIA = 'africa-media';
const MEDIA_MANIFEST = new URL('__africa_media_manifest__', SCOPE).href;
const INDEX_URL = new URL('index.html', SCOPE).href;

/* one pack step never holds a service-worker event open longer than this */
const PHOTO_BUDGET_MS = 12000;
const MEDIA_BUDGET_MS = 90000;
const ACTIVATE_BUDGET_MS = 6000;
/* the video is stored as fixed-size pieces so an interrupted download resumes instead of restarting */
const MEDIA_CHUNK = 1 << 20;

async function readMeta() {
  try {
    const c = await caches.open(META_CACHE);
    const r = await c.match(META_URL);
    if (!r) return { active: null, updatedAt: 0 };
    const j = await r.json();
    /* the whole record: dropping packBuild here made the done latch and the state report read
       null forever, so the pack re-ran on every launch and never reported itself packed */
    return Object.assign({}, j, { active: j.active || null, updatedAt: j.updatedAt || 0 });
  } catch (e) {
    return { active: null, updatedAt: 0 };
  }
}

/* merge, so writing the build key never drops the active version and vice versa */
async function writeMeta(patch) {
  const c = await caches.open(META_CACHE);
  let cur = {};
  try {
    const r = await c.match(META_URL);
    if (r) cur = (await r.json()) || {};
  } catch (e) {}
  const next = Object.assign({}, cur, patch || {});
  await c.put(META_URL, new Response(JSON.stringify(next), { headers: { 'content-type': 'application/json' } }));
}

function versionKey(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

function assetUrls(html) {
  return Array.from(new Set(
    Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g))
      .map((m) => m[1])
      .filter((u) => !/^(https?:|data:|#)/.test(u))
      .map((u) => new URL(u, SCOPE).href)
  ));
}

async function storeAll(cache, urls) {
  let ok = true;
  await Promise.all(urls.map(async (u) => {
    try {
      if (await cache.match(u)) return;
      const r = await fetch(new Request(u, { cache: 'reload' }));
      if (!r || !r.ok) throw new Error('bad response');
      await cache.put(u, r);
    } catch (e) {
      ok = false;
    }
  }));
  return ok;
}

async function chunkUrls(cache, jsUrls) {
  const out = new Set();
  for (const u of jsUrls) {
    const r = await cache.match(u);
    if (!r) continue;
    let text = '';
    try { text = await r.text(); } catch (e) { continue; }
    for (const m of text.matchAll(/["'`]([^"'`\s]{0,120}\.js)["'`]/g)) {
      const c = m[1];
      if (/^https?:/.test(c)) continue;
      try { out.add(new URL(c, u).href); } catch (e) {}
    }
  }
  return Array.from(out);
}

async function installVersion(html) {
  const key = versionKey(html);
  const name = PREFIX + key;
  const cache = await caches.open(name);
  await cache.put(INDEX_URL, new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }));
  const urls = assetUrls(html);
  /* essential app shell: the versioned JS/CSS (and the chunks they name). Every one must be
     stored before this version may activate, or an offline launch could mix builds */
  const isShell = (u) => /\.(js|css|mjs)($|\?)/i.test(u);
  const shell = urls.filter(isShell);
  const optional = urls.filter((u) => !isShell(u));
  let ok = await storeAll(cache, shell);
  if (ok) ok = await storeAll(cache, await chunkUrls(cache, shell));
  if (!ok) {
    await caches.delete(name);
    return null;
  }
  /* optional imagery and icons are best-effort: a miss falls back to the network at fetch time
     and lands in the runtime cache, so one bad image can no longer abort a whole build install */
  await storeAll(cache, optional);
  return { key, name };
}

async function cleanup(keepName) {
  const keys = await caches.keys();
  await Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== keepName).map((k) => caches.delete(k)));
}

async function notify(msg) {
  try {
    const list = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
    list.forEach((c) => { try { c.postMessage(msg); } catch (e) {} });
  } catch (e) {}
}

/* a stalled connection must never leave the app waiting: every update check is bounded */
function fetchBounded(url, opts, ms) {
  const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = setTimeout(() => { try { if (ctrl) ctrl.abort(); } catch (e) {} }, ms);
  const o = Object.assign({}, opts || {});
  if (ctrl) o.signal = ctrl.signal;
  return fetch(url, o).then(
    (r) => { clearTimeout(timer); return r; },
    (e) => { clearTimeout(timer); throw e; }
  );
}

function online() {
  try { return self.navigator.onLine !== false; } catch (e) { return true; }
}

async function checkForUpdate() {
  const meta = await readMeta();
  /* offline: answer from the saved build at once instead of waiting on a network that is not there */
  if (!online()) {
    return { ok: false, offline: true, updatedAt: meta.updatedAt, active: meta.active };
  }
  let html;
  try {
    const res = await fetchBounded(INDEX_URL, { cache: 'reload' }, 8000);
    if (!res.ok) throw new Error('http ' + res.status);
    html = await res.text();
  } catch (e) {
    return { ok: false, offline: true, updatedAt: meta.updatedAt, active: meta.active };
  }
  const key = versionKey(html);
  if (key === meta.active) {
    return { ok: true, updated: false, updatedAt: meta.updatedAt, active: meta.active };
  }
  const installed = await installVersion(html);
  if (!installed) {
    return { ok: false, failed: true, updatedAt: meta.updatedAt, active: meta.active };
  }
  const at = Date.now();
  await writeMeta({ active: installed.key, updatedAt: at });
  await cleanup(installed.name);
  await presaveBigFive();
  return { ok: true, updated: true, first: !meta.active, updatedAt: at, active: installed.key };
}

/* Every photo the site ships is a hashed asset (name-XXXXXXXX.jpg) referenced by the stored bundle.
   The list is read from the active version itself, so it always matches the deployed build. */
const HASHED_PHOTO = /-[A-Za-z0-9_-]{8}\.(?:jpe?g|png|webp|svg)$/i;

function stemOf(url) {
  const f = String(url).split('?')[0].split('/').pop() || '';
  return f.replace(/-[A-Za-z0-9_-]{8}(\.[a-z0-9]+)$/i, '$1').toLowerCase();
}

async function photoSources() {
  const meta = await readMeta();
  if (!meta.active) return [];
  const vc = await caches.open(PREFIX + meta.active);
  const jsUrls = (await vc.keys()).map((r) => r.url).filter((u) => /\.js($|\?)/.test(u));
  const photoRe = /new URL\(\s*[`"']([^`"'\s]{1,140}\.(?:jpe?g|png|webp|svg))[`"']|["'`](?:\.\/)?assets\/([^"'`\s]{1,140}\.(?:jpe?g|png|webp|svg))["'`]/g;
  const seen = new Set();
  for (const u of jsUrls) {
    const r = await vc.match(u);
    if (!r) continue;
    let text = '';
    try { text = await r.text(); } catch (e) { continue; }
    for (const m of text.matchAll(photoRe)) {
      const c = m[1] || m[2];
      if (!c || /^https?:/.test(c)) continue;
      /* a credit line can name a flag file that the build does not ship; only a hashed asset is ours */
      if (/\.svg$/i.test(c) && !/-[A-Za-z0-9_-]{8}\.svg$/i.test(c)) continue;
      try { seen.add(new URL(c, u).href); } catch (e) {}
    }
  }
  return Array.from(seen).map((u) => ({ url: u, size: 0 }));
}

/* the five photos shown on pull are kept on the device, unlike the optional full photo download */
const BIGFIVE_STEMS = ['lion', 'leopard', 'african-bush-elephant', 'african-buffalo', 'white-rhinoceros'];

async function resolveStems(stems) {
  const urls = {};
  try {
    const meta = await readMeta();
    if (meta.active) {
      const vc = await caches.open(PREFIX + meta.active);
      const jsUrls = (await vc.keys()).map((r) => r.url).filter((u) => /\.js($|\?)/.test(u));
      for (const u of jsUrls) {
        const r = await vc.match(u);
        if (!r) continue;
        let text = '';
        try { text = await r.text(); } catch (e) { continue; }
        for (const stem of stems) {
          if (urls[stem]) continue;
          const m = text.match(new RegExp(stem + '-[A-Za-z0-9_-]{8}\\.(?:jpe?g|png|webp)', 'i'));
          if (m) urls[stem] = new URL('assets/' + m[0], SCOPE).href;
        }
      }
    }
    const rc = await caches.open(RUNTIME);
    for (const req of await rc.keys()) {
      const st = stemOf(req.url).replace(/\.[a-z0-9]+$/, '');
      if (stems.indexOf(st) >= 0 && !urls[st]) urls[st] = req.url;
    }
  } catch (e) {}
  return urls;
}

async function presaveBigFive() {
  try {
    const urls = await resolveStems(BIGFIVE_STEMS);
    const rc = await caches.open(RUNTIME);
    for (const u of Object.keys(urls)) {
      const url = urls[u];
      if (await rc.match(url)) continue;
      try {
        const r = await fetch(new Request(url, { cache: 'reload' }));
        if (r && r.ok) await rc.put(url, r);
      } catch (e) {}
    }
  } catch (e) {}
}

/* ---------------- photos ---------------- */

async function packPhotos(budgetMs) {
  const meta = await readMeta();
  const list = await photoSources();
  const total = list.length;
  if (!total) return { total: 0, resolved: 0, complete: false, note: 'no build' };
  const cache = await caches.open(RUNTIME);
  const missing = [];
  let resolved = 0, fetched = 0, failed = 0, bytes = 0, remaining = 0;
  const t0 = Date.now();
  for (let i = 0; i < list.length; i++) {
    const url = list[i].url;
    let have = null;
    try { have = await cache.match(url); } catch (e) {}
    if (have) {
      resolved++;
      const cl = have.headers.get('content-length');
      bytes += cl ? parseInt(cl, 10) : 0;
      continue;
    }
    if (Date.now() - t0 > budgetMs) { remaining = total - i; break; }
    try {
      const r = await fetch(new Request(url, { cache: 'reload' }));
      if (r && r.status === 404) {
        /* a real image the build references but does not ship: reported, never counted as stored,
           so the pack stays incomplete until the build carries it */
        missing.push(url.split('/').pop());
        continue;
      }
      if (!r || !r.ok) { failed++; continue; }
      const cl = r.headers.get('content-length');
      await cache.put(url, r.clone());
      resolved++;
      fetched++;
      bytes += cl ? parseInt(cl, 10) : 0;
    } catch (e) {
      failed++;
    }
  }
  /* keep one copy per photo name, even after a rebuild gives it a new hash */
  try {
    const keys = await cache.keys();
    const keep = new Map();
    for (const item of list) keep.set(stemOf(item.url), item.url);
    for (const req of keys) {
      if (!HASHED_PHOTO.test(new URL(req.url).pathname)) continue;
      const want = keep.get(stemOf(req.url));
      if (want && want !== req.url) await cache.delete(req);
    }
  } catch (e) {}
  const complete = resolved === total && missing.length === 0 && failed === 0;
  await notify({ type: 'AFRICA_PHOTO_PROGRESS', done: resolved, total, fetched, failed, bytes, complete, missing: missing.slice(0, 20) });
  return { total, resolved, fetched, failed, bytes, remaining, complete, missing: missing.slice(0, 20) };
}

/* ---------------- the narrated video ---------------- */

async function mediaSources() {
  const meta = await readMeta();
  if (!meta.active) return [];
  const vc = await caches.open(PREFIX + meta.active);
  const out = new Set();
  const re = /["'`]([^"'`\s]{0,160}\.(?:mp4|webm|m4v|mp3|m4a|aac|ogg|wav|opus))["'`]/g;
  const ir = await vc.match(INDEX_URL);
  if (ir) {
    let html = '';
    try { html = await ir.text(); } catch (e) {}
    for (const m of html.matchAll(re)) { try { out.add(new URL(m[1], INDEX_URL).href); } catch (e) {} }
  }
  for (const req of await vc.keys()) {
    if (!/\.js($|\?)/.test(req.url)) continue;
    const jr = await vc.match(req);
    if (!jr) continue;
    let t = '';
    try { t = await jr.text(); } catch (e) { continue; }
    for (const m of t.matchAll(re)) { try { out.add(new URL(m[1], /^\.?\//.test(m[1]) ? INDEX_URL : req.url).href); } catch (e) {} }
  }
  return Array.from(out).filter((u) => { try { const x = new URL(u); return x.origin === self.location.origin && !isFilmUrl(x); } catch (e) { return false; } });
}

async function readManifests() {
  try {
    const c = await caches.open(MEDIA);
    const r = await c.match(MEDIA_MANIFEST);
    if (!r) return {};
    const j = await r.json();
    if (j && j.files) return j.files;
    if (j && j.url) return { [j.url]: j };   /* a single-file manifest from an earlier version */
    return {};
  } catch (e) {
    return {};
  }
}

async function writeManifests(files) {
  const c = await caches.open(MEDIA);
  await c.put(MEDIA_MANIFEST, new Response(JSON.stringify({ files }), { headers: { 'content-type': 'application/json' } }));
}

function chunkKey(url, i) {
  return url + (url.indexOf('?') >= 0 ? '&' : '?') + '__pack=' + i;
}

async function fileState(url, files) {
  const man = files[url];
  if (!man) return { url, size: 0, chunks: 0, stored: 0, complete: false };
  const cache = await caches.open(MEDIA);
  let stored = 0;
  for (let i = 0; i < man.chunks; i++) if (await cache.match(chunkKey(url, i))) stored++;
  return { url, size: man.size, chunks: man.chunks, stored, complete: !!man.complete && stored === man.chunks };
}

/* stores one media file in pieces; a piece already on the device is never fetched twice, so an
   interrupted run continues where it stopped instead of starting over */
async function packFile(url, budgetMs, files) {
  const cache = await caches.open(MEDIA);
  const man = files[url];
  if (man && man.complete) {
    const st = await fileState(url, files);
    if (st.complete) return { url, complete: true, cached: true, size: man.size, chunks: man.chunks, stored: st.stored };
  }

  /* one ranged probe gives the exact size and whether the server honours ranges */
  let size = 0, ranged = false, first = null;
  try {
    first = await fetchBounded(url, { cache: 'reload', headers: { Range: 'bytes=0-0' } }, 30000);
  } catch (e) {
    return { url, complete: false, error: 'probe failed' };
  }
  if (!first) return { url, complete: false, error: 'probe failed' };
  if (first.status === 206) {
    const cr = first.headers.get('content-range') || '';
    const m = /\/(\d+)\s*$/.exec(cr);
    if (!m) return { url, complete: false, error: 'no size in 206' };
    size = parseInt(m[1], 10);
    ranged = true;
  } else if (first.ok) {
    size = parseInt(first.headers.get('content-length') || '0', 10);
  } else if (first.status === 404) {
    return { url, complete: false, missing: true, error: 'media file not on the server' };
  } else {
    return { url, complete: false, error: 'http ' + first.status };
  }
  if (!size) return { url, complete: false, error: 'no size' };

  const type = (first.headers.get('content-type') || 'video/mp4');
  if (!/^(video|audio)\//i.test(type)) return { url, complete: false, notMedia: true, type };
  const chunks = ranged ? Math.max(1, Math.ceil(size / MEDIA_CHUNK)) : 1;
  const entry = { url, size, chunk: ranged ? MEDIA_CHUNK : size, chunks, complete: false, type, ranged, at: Date.now() };
  let stored = 0, bytes = 0, failed = 0, remaining = 0;
  const t0 = Date.now();
  for (let i = 0; i < chunks; i++) {
    const key = chunkKey(url, i);
    const have = await cache.match(key);
    if (have) {
      stored++;
      const cl = have.headers.get('content-length');
      bytes += cl ? parseInt(cl, 10) : 0;
      continue;
    }
    if (Date.now() - t0 > budgetMs) { remaining = chunks - i; break; }
    try {
      let r;
      if (ranged) {
        const start = i * MEDIA_CHUNK;
        const end = Math.min(size - 1, start + MEDIA_CHUNK - 1);
        r = await fetchBounded(url, { cache: 'reload', headers: { Range: 'bytes=' + start + '-' + end } }, 60000);
      } else if (i === 0 && first && first.ok) {
        r = first;
      } else {
        failed++;
        break;
      }
      if (!r || (!r.ok && r.status !== 206)) { failed++; break; }
      const buf = await r.arrayBuffer();
      if (!buf || !buf.byteLength) { failed++; break; }
      await cache.put(key, new Response(buf, { headers: { 'content-type': type, 'content-length': String(buf.byteLength) } }));
      stored++;
      bytes += buf.byteLength;
      if (i % 4 === 0) await notify({ type: 'AFRICA_MEDIA_PROGRESS', url, stored, chunks, bytes, size });
    } catch (e) {
      failed++;
      break;
    }
  }
  const complete = stored === chunks && failed === 0;
  entry.complete = complete;
  entry.stored = stored;
  files[url] = entry;
  if (complete) {
    await notify({ type: 'AFRICA_MEDIA_DONE', url, total: 1, stored, failed, bytes, size, complete: true });
  } else {
    await notify({ type: 'AFRICA_MEDIA_DONE', url, total: 1, stored, failed, bytes, size, complete: false, remaining });
  }
  return { url, complete, stored, chunks, bytes, size, remaining, failed };
}

/* every media file the build references is packed, so a split or renamed video still lands whole */
async function packMedia(budgetMs) {
  const urls = await mediaSources();
  if (!urls.length) return { total: 0, complete: true, note: 'no media in this build' };
  const files = await readManifests();
  const out = [];
  const t0 = Date.now();
  for (const url of urls) {
    const left = budgetMs - (Date.now() - t0);
    if (left <= 0) { out.push({ url, complete: false, skipped: true }); continue; }
    const r = await packFile(url, left, files);
    if (r && r.notMedia) files[url] = { url, size: 0, chunks: 0, stored: 0, complete: false, skipped: 'not media', type: r.type };
    out.push(r);
  }
  await writeManifests(files);
  const complete = urls.every((u) => files[u] && (files[u].complete || files[u].skipped));
  if (complete) {
    /* the previous video is dropped only now that every current file is whole and on the device */
    try {
      const cache = await caches.open(MEDIA);
      const keys = await cache.keys();
      for (const req of keys) {
        if (req.url === MEDIA_MANIFEST) continue;
        const base = req.url.split('?__pack=')[0];
        if (urls.indexOf(base) >= 0) continue;
        await cache.delete(req);
      }
    } catch (e) {}
  }
  let chunks = 0, stored = 0, bytes = 0;
  for (const u of urls) {
    const f = files[u];
    if (!f) continue;
    chunks += f.chunks || 0;
    stored += f.stored || 0;
    bytes += f.size || 0;
  }
  return { total: urls.length, files: urls.length, chunks, stored, bytes, complete, results: out };
}

/* serves packed media with real Range answers, so the player can seek and stream offline */
async function serveMedia(req, url) {
  const files = await readManifests();
  const man = files[url.href];
  if (!man || !man.complete) return null;
  const head = req.method === 'HEAD';
  const cache = await caches.open(MEDIA);
  const size = man.size;
  let start = 0, end = size - 1, ranged = false;
  const range = req.headers.get('range');
  if (range) {
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    if (m) {
      ranged = true;
      if (!m[1] && m[2]) {
        start = Math.max(0, size - parseInt(m[2], 10));
        end = size - 1;
      } else {
        start = m[1] ? parseInt(m[1], 10) : 0;
        end = m[2] ? parseInt(m[2], 10) : size - 1;
      }
      if (isNaN(start) || start < 0) start = 0;
      if (isNaN(end) || end >= size) end = size - 1;
      if (start > end) {
        return new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + size, 'accept-ranges': 'bytes' } });
      }
    }
  }
  const headers = {
    'content-type': man.type || 'video/mp4',
    'content-length': String(end - start + 1),
    'accept-ranges': 'bytes'
  };
  if (ranged) headers['content-range'] = 'bytes ' + start + '-' + end + '/' + size;
  if (head) return new Response(null, { status: ranged ? 206 : 200, headers });
  const first = Math.floor(start / man.chunk);
  const last = Math.floor(end / man.chunk);
  const parts = [];
  for (let i = first; i <= last; i++) {
    const r = await cache.match(chunkKey(man.url || url.href, i));
    if (!r) return null;
    parts.push(await r.blob());
  }
  const whole = parts.length === 1 ? parts[0] : new Blob(parts);
  const offset = start - first * man.chunk;
  const body = whole.slice(offset, offset + (end - start + 1));
  return new Response(body, { status: ranged ? 206 : 200, headers });
}

/* ---------------- the pack ---------------- */

let packInFlight = null;

/* One step of the pack: photos first, then the video. The build key is remembered only when
   everything is stored, so an interrupted or partial run is retried on the next launch, and a
   new build packs its own new assets. Each step is short enough to survive being cut off. */
async function packStepBody(reason, photoBudget, mediaBudget) {
  const meta = await readMeta();
  const buildKey = meta.active || '';
  if (!buildKey) return { skipped: 'no build' };
  if (meta.packBuild === buildKey) return { done: true, build: buildKey, already: true };
  const photos = await packPhotos(typeof photoBudget === 'number' ? photoBudget : PHOTO_BUDGET_MS);
  let media = { complete: false, skipped: true };
  if (photos.remaining === 0) {
    media = await packMedia(typeof mediaBudget === 'number' ? mediaBudget : MEDIA_BUDGET_MS);
  }
  const after = await readMeta();
  const complete = photos.complete && media.complete;
  if (complete && after.active === buildKey) {
    await writeMeta({ packBuild: buildKey, packAt: Date.now() });
    await notify({ type: 'AFRICA_PACK_DONE', build: buildKey, reason: reason || 'auto', photos, media });
    return { done: true, build: buildKey, photos, media };
  }
  await notify({ type: 'AFRICA_PACK_INCOMPLETE', build: buildKey, reason: reason || 'auto', photos, media });
  return { done: false, build: buildKey, photos, media };
}

/* only one step runs at a time: a second caller waits and is told to come back, so two drivers
   never download the same pieces at once */
function runPackStep(reason, photoBudget, mediaBudget) {
  if (packInFlight) return packInFlight.then(() => ({ busy: true }), () => ({ busy: true }));
  packInFlight = packStepBody(reason, photoBudget, mediaBudget);
  return packInFlight.then(
    (r) => { packInFlight = null; return r; },
    (e) => { packInFlight = null; throw e; }
  );
}

async function packState() {
  const meta = await readMeta();
  const list = await photoSources();
  const rc = await caches.open(RUNTIME);
  let stored = 0;
  for (const item of list) { if (await rc.match(item.url)) stored++; }
  const urls = await mediaSources();
  let media = { complete: true, size: 0, chunks: 0, stored: 0, files: 0 };
  if (urls.length) {
    const files = await readManifests();
    const st = [];
    for (const u of urls) st.push(await fileState(u, files));
    media = {
      files: urls.length,
      complete: st.every((x) => x.complete),
      size: st.reduce((n, x) => n + (x.size || 0), 0),
      chunks: st.reduce((n, x) => n + (x.chunks || 0), 0),
      stored: st.reduce((n, x) => n + (x.stored || 0), 0)
    };
  }
  return {
    type: 'AFRICA_PACK_STATE_RESULT',
    build: meta.active,
    packBuild: meta.packBuild || null,
    packed: meta.packBuild === meta.active,
    photos: { total: list.length, stored },
    media
  };
}

let justUpdated = false;
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const r = await checkForUpdate();
    if (r.updated) { justUpdated = !r.first; await notify({ type: 'AFRICA_UPDATED', at: r.updatedAt, first: r.first }); }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const meta = await readMeta();
    const keep = new Set([META_CACHE, RUNTIME, PREFIX + meta.active, MEDIA, FILM_CACHE]);
    /* FILM_CACHE is const-declared below but this handler only runs after full script eval, so the reference is safe: the downloaded offline film must survive every update */
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k)));
    await self.clients.claim();
    /* recovery for pages too old to listen for AFRICA_UPDATED: when this worker just installed a
       newer build, reload every controlled page once so the user actually sees it */
    if (justUpdated) {
      justUpdated = false;
      try {
        const cls = await self.clients.matchAll({ type: 'window' });
        for (const c of cls) { try { if (c.url.startsWith(self.location.origin)) await c.navigate(c.url); } catch (e) {} }
      } catch (e) {}
    }
    /* first activation makes a start on the pack even if no page drives it yet; the step is
       bounded and resumable, so being cut off here costs nothing */
    try { await runPackStep('activate', ACTIVATE_BUDGET_MS, ACTIVATE_BUDGET_MS); } catch (e) {}
  })());
});

/* ---------------- optional offline film (separate from the main pack) ----------------
   The film is hosted as same-origin byte parts (film/film.json lists them). It is saved on request
   in 1 MiB pieces into its own cache, so it never touches the pack latch, and it is served back as
   ONE file at film/africa_1800_master.mp4 with real Range answers (seek works across part borders). */

const FILM_CACHE = 'africa-film';
const FILM_PATH = 'film/africa-overview-v14-480p.mp4';
const FILM_JSON = new URL('film/film.json', SCOPE).href;
const FILM_STATE = new URL('__africa_film_state__', SCOPE).href;
const FILM_PIECE = 1 << 20;
const FILM_RANGE_CAP = 8 << 20;
const FILM_BUDGET_MS = 60000;
const FILM_MARGIN = 64 << 20;

let filmInFlight = null;

function isFilmUrl(url) {
  return url.pathname.endsWith('/' + FILM_PATH) || url.pathname === '/' + FILM_PATH;
}

function filmKey(id, i) { return new URL('__film__/' + id + '/' + i, SCOPE).href; }

async function filmReadState() {
  try {
    const c = await caches.open(FILM_CACHE);
    const r = await c.match(FILM_STATE);
    return r ? await r.json() : null;
  } catch (e) { return null; }
}

async function filmWriteState(st) {
  const c = await caches.open(FILM_CACHE);
  await c.put(FILM_STATE, new Response(JSON.stringify(st), { headers: { 'content-type': 'application/json' } }));
}

async function filmCount(st) {
  if (!st) return 0;
  const c = await caches.open(FILM_CACHE);
  let n = 0;
  for (let i = 0; i < st.pieces; i++) if (await c.match(filmKey(st.id, i))) n++;
  return n;
}

async function filmEstimate() {
  try {
    if (self.navigator.storage && self.navigator.storage.estimate) {
      const e = await self.navigator.storage.estimate();
      return { quota: e.quota || 0, usage: e.usage || 0 };
    }
  } catch (e) {}
  return null;
}

async function filmStateReport() {
  const st = await filmReadState();
  const stored = await filmCount(st);
  const est = await filmEstimate();
  const complete = !!(st && st.complete && stored === st.pieces);
  return {
    type: 'AFRICA_FILM_STATE_RESULT',
    status: !st ? 'none' : (complete ? 'complete' : (stored ? 'partial' : 'none')),
    id: st && st.id, size: st ? st.size : 0, pieces: st ? st.pieces : 0, stored,
    bytes: st ? Math.min(st.size, stored * FILM_PIECE) : 0,
    last: st && st.last || null, estimate: est
  };
}

async function filmLoadManifest() {
  const r = await fetchBounded(FILM_JSON, { cache: 'reload' }, 20000);
  if (!r || !r.ok) throw new Error('film manifest http ' + (r && r.status));
  const m = await r.json();
  if (!m || !m.size || !m.parts || !m.parts.length) throw new Error('bad film manifest');
  return m;
}

/* one piece is one 1 MiB range of one part; parts are a whole number of pieces, so a piece never
   straddles two files. */
async function filmFetchPiece(man, i) {
  const off = i * FILM_PIECE;
  const part = Math.floor(off / man.partSize);
  const p = man.parts[part];
  const inPart = off - part * man.partSize;
  const end = Math.min(p.size, inPart + FILM_PIECE) - 1;
  const r = await fetchBounded(new URL(p.path, SCOPE).href, { cache: 'reload', headers: { Range: 'bytes=' + inPart + '-' + end } }, 60000);
  if (!r || r.status !== 206) throw new Error('part ' + part + ' answered ' + (r && r.status) + ' to a range request');
  const buf = await r.arrayBuffer();
  if (buf.byteLength !== end - inPart + 1) throw new Error('short piece ' + i);
  return buf;
}

async function filmSaveBody(budgetMs) {
  let man;
  try { man = await filmLoadManifest(); } catch (e) {
    const st0 = await filmReadState();
    return { status: st0 ? 'partial' : 'none', error: 'manifest', detail: String(e && e.message || e) };
  }
  const pieces = Math.ceil(man.size / FILM_PIECE);
  let st = await filmReadState();
  const stale = st && st.id && st.id !== man.id;
  if (!st || stale) {
    st = { id: man.id, size: man.size, pieces, complete: false, type: man.type || 'video/mp4', prev: stale ? st : null };
    await filmWriteState(st);
  }
  const have = await filmCount(st);
  const need = (pieces - have) * FILM_PIECE;
  const est = await filmEstimate();
  if (est && est.quota && est.quota - est.usage < need + FILM_MARGIN) {
    const r = { status: 'no-space', need, free: est.quota - est.usage, stored: have, pieces };
    st.last = r; await filmWriteState(st);
    await notify({ type: 'AFRICA_FILM_PROGRESS', status: 'no-space', stored: have, pieces, size: man.size, need, free: est.quota - est.usage });
    return r;
  }
  const c = await caches.open(FILM_CACHE);
  const t0 = Date.now();
  let stored = have, status = 'saving', err = null;
  for (let i = 0; i < pieces; i++) {
    if (await c.match(filmKey(st.id, i))) continue;
    if (Date.now() - t0 > budgetMs) break;
    try {
      const buf = await filmFetchPiece(man, i);
      await c.put(filmKey(st.id, i), new Response(buf, { headers: { 'content-type': st.type, 'content-length': String(buf.byteLength) } }));
      stored++;
      if (stored % 8 === 0) await notify({ type: 'AFRICA_FILM_PROGRESS', status: 'saving', stored, pieces, size: man.size });
    } catch (e) {
      const name = e && e.name || '';
      status = /quota/i.test(name) || /quota/i.test(String(e && e.message)) ? 'quota' : 'error';
      err = String(e && e.message || e).slice(0, 120);
      break;
    }
  }
  const complete = stored === pieces;
  if (complete) {
    status = 'complete';
    st.complete = true;
    /* the previous film is removed only now that the new one is whole */
    if (st.prev && st.prev.id) {
      for (let i = 0; i < st.prev.pieces; i++) await c.delete(filmKey(st.prev.id, i));
    }
    st.prev = null;
  }
  st.last = { status, err, at: Date.now() };
  await filmWriteState(st);
  const res = { status, stored, pieces, size: man.size, error: err };
  await notify(Object.assign({ type: 'AFRICA_FILM_PROGRESS' }, res));
  return res;
}

function filmSave(budgetMs) {
  if (filmInFlight) return filmInFlight.then(() => ({ status: 'busy' }), () => ({ status: 'busy' }));
  const run = filmSaveBody(typeof budgetMs === 'number' ? budgetMs : FILM_BUDGET_MS);
  filmInFlight = run;
  const clear = () => { if (filmInFlight === run) filmInFlight = null; };
  run.then(clear, clear);
  return run;
}

async function filmDelete() {
  try { await caches.delete(FILM_CACHE); } catch (e) {}
  return await filmStateReport();
}

/* one logical file out of the stored pieces; an open-ended range is answered in slices of at most
   8 MiB, so a phone never has to hold the whole film in memory */
async function serveFilm(req) {
  const st = await filmReadState();
  if (!st || !st.complete) return null;
  const c = await caches.open(FILM_CACHE);
  const size = st.size;
  let start = 0, end = size - 1, ranged = false;
  const range = req.headers.get('range');
  if (range) {
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    if (m) {
      ranged = true;
      if (!m[1] && m[2]) { start = Math.max(0, size - parseInt(m[2], 10)); end = size - 1; }
      else { start = m[1] ? parseInt(m[1], 10) : 0; end = m[2] ? parseInt(m[2], 10) : size - 1; }
      if (isNaN(start) || start < 0) start = 0;
      if (isNaN(end) || end >= size) end = size - 1;
      if (start >= size || start > end) {
        return new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + size, 'accept-ranges': 'bytes' } });
      }
      if (end - start + 1 > FILM_RANGE_CAP) end = start + FILM_RANGE_CAP - 1;
    }
  }
  const headers = { 'content-type': st.type || 'video/mp4', 'content-length': String(end - start + 1), 'accept-ranges': 'bytes' };
  if (ranged) headers['content-range'] = 'bytes ' + start + '-' + end + '/' + size;
  if (req.method === 'HEAD') return new Response(null, { status: ranged ? 206 : 200, headers });
  const first = Math.floor(start / FILM_PIECE), last = Math.floor(end / FILM_PIECE);
  const parts = [];
  for (let i = first; i <= last; i++) {
    const r = await c.match(filmKey(st.id, i));
    if (!r) return null;
    parts.push(await r.blob());
  }
  const whole = parts.length === 1 ? parts[0] : new Blob(parts);
  const off = start - first * FILM_PIECE;
  return new Response(whole.slice(off, off + (end - start + 1)), { status: ranged ? 206 : 200, headers });
}

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'AFRICA_FILM_SAVE') {
    event.waitUntil((async () => {
      let res;
      try { res = await filmSave(data.budgetMs); } catch (e) { res = { status: 'error', error: String(e && e.message || e) }; }
      if (event.source) { try { event.source.postMessage({ type: 'AFRICA_FILM_RESULT', result: res }); } catch (e) {} }
    })());
  } else if (data.type === 'AFRICA_FILM_STATE') {
    event.waitUntil((async () => { const r = await filmStateReport(); if (event.source) event.source.postMessage(r); })());
  } else if (data.type === 'AFRICA_FILM_DELETE') {
    event.waitUntil((async () => { const r = await filmDelete(); if (event.source) event.source.postMessage(r); })());
  }
});

self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'AFRICA_REFRESH') {
    event.waitUntil((async () => {
      const r = await checkForUpdate();
      const reply = { type: 'AFRICA_STATE', ok: r.ok, updated: !!r.updated, failed: !!r.failed, offline: !!r.offline, updatedAt: r.updatedAt, active: r.active };
      if (event.source) event.source.postMessage(reply);
      if (r.updated) await notify({ type: 'AFRICA_UPDATED', at: r.updatedAt, first: r.first });
      if (r.failed) await notify({ type: 'AFRICA_UPDATE_FAILED', at: Date.now() });
    })());
    return;
  }
  if (data.type === 'AFRICA_RESOLVE_PHOTOS') {
    event.waitUntil((async () => {
      const urls = await resolveStems((data.stems || []).map((x) => String(x).toLowerCase()));
      if (event.source) event.source.postMessage({ type: 'AFRICA_PHOTOS', urls });
    })());
    return;
  }
  if (data.type === 'AFRICA_PACK_STEP' || data.type === 'AFRICA_ENSURE_PACK') {
    event.waitUntil((async () => {
      let res = null;
      try { res = await runPackStep(data.type === 'AFRICA_ENSURE_PACK' ? 'ensure' : 'page'); } catch (e) { res = { error: String(e && e.message || e) }; }
      if (event.source && res) { try { event.source.postMessage({ type: 'AFRICA_PACK_RESULT', result: res }); } catch (e) {} }
    })());
    return;
  }
  if (data.type === 'AFRICA_PACK_STATE') {
    event.waitUntil((async () => {
      const st = await packState();
      if (event.source) event.source.postMessage(st);
    })());
    return;
  }
  if (data.type === 'AFRICA_CACHE_PHOTOS') {
    event.waitUntil(runPackStep('manual'));
    return;
  }
  if (data.type === 'AFRICA_CACHE_MEDIA') {
    event.waitUntil(packMedia(MEDIA_BUDGET_MS));
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  /* version.json is the update check: never answer it from a saved copy */
  if (/\/version\.json$/.test(url.pathname)) return;
  if (isFilmUrl(url) && (req.method === 'GET' || req.method === 'HEAD')) {
    event.respondWith((async () => {
      try { const f = await serveFilm(req); if (f) return f; } catch (e) {}
      return fetch(req);
    })());
    return;
  }
  if (/\.(mp4|webm|m4v|mp3|m4a|aac|ogg|wav|opus)$/i.test(url.pathname)) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return;
    event.respondWith((async () => {
      try {
        const m = await serveMedia(req, url);
        if (m) return m;
      } catch (e) {}
      if (req.method === 'HEAD') return fetch(req);
      return fetch(req);
    })());
    return;
  }
  if (req.method !== 'GET') return;

  if (req.mode === 'navigate') {
    /* fast first: answer the launch from the saved copy straight away, so opening the app never
       waits on the network and works with no connection at all. The page asks for a fresh build
       in the background as soon as it renders, and a new build installs then reloads once. */
    event.respondWith((async () => {
      const meta = await readMeta();
      if (meta.active) {
        const cache = await caches.open(PREFIX + meta.active);
        const hit = (await cache.match(INDEX_URL)) || (await cache.match(req));
        if (hit && online()) {
          /* online: ask the network first (short bound) so a launch with internet always shows the live build;
             the saved copy is only used when offline or the network is too slow */
          try {
            const fresh = await fetchBounded(INDEX_URL, { cache: 'reload' }, 3500);
            if (fresh && fresh.ok) {
              const html = await fresh.clone().text();
              if (versionKey(html) !== meta.active) {
                event.waitUntil((async () => {
                  try { const r = await checkForUpdate(); if (r && r.updated) await notify({ type: 'AFRICA_UPDATED', at: r.updatedAt, first: r.first }); } catch (e) {}
                })());
              }
              return fresh;
            }
          } catch (e) {}
        }
        if (hit) {
          /* self-heal: every navigation re-checks for a newer build in the background, so a page
             too old to ask for updates still reaches the latest build after one reload */
          event.waitUntil((async () => {
            try { const r = await checkForUpdate(); if (r && r.updated) await notify({ type: 'AFRICA_UPDATED', at: r.updatedAt, first: r.first }); } catch (e) {}
          })());
          return hit;
        }
      }
      try {
        return await fetch(new Request(req, { cache: 'reload' }));
      } catch (err) {
        const rc = await caches.open(RUNTIME);
        return (await rc.match(req)) || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const meta = await readMeta();
    if (meta.active) {
      const vc = await caches.open(PREFIX + meta.active);
      const hit = await vc.match(req);
      if (hit) return hit;
    }
    const rc = await caches.open(RUNTIME);
    const cached = await rc.match(req);
    if (cached) return cached;
    const network = fetch(req).then((res) => {
      if (res && res.ok) rc.put(req, res.clone());
      return res;
    }).catch(() => null);
    const fresh = await network;
    if (fresh) return fresh;
    // offline: a photo saved before a rebuild keeps working under its old hash
    if (HASHED_PHOTO.test(url.pathname)) {
      const stem = stemOf(url.href);
      for (const req2 of await rc.keys()) {
        if (stemOf(req2.url) !== stem) continue;
        const hit2 = await rc.match(req2);
        if (hit2) return hit2;
      }
    }
    return Response.error();
  })());
});
