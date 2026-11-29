/* موسوعة أفريقيا — offline support.
   - Online: page loads are network-first, so the newest content is always what is shown.
   - A complete build (HTML + JS + CSS + lazy chunks) is stored as one versioned cache. It only becomes
     the active offline version when every file is stored. A failed download discards the partial copy
     and the previous complete version keeps working.
   - Offline: the active complete version is served.
   - Photos are cached as they are viewed; an opt-in message caches all of them.
   - The intro video is never cached. */
const SCOPE = self.registration.scope;
const META_CACHE = 'africa-meta';
const META_URL = new URL('__africa_meta__', SCOPE).href;
const PREFIX = 'africa-ver-';
const RUNTIME = 'africa-runtime';
const INDEX_URL = new URL('index.html', SCOPE).href;

async function readMeta() {
  try {
    const c = await caches.open(META_CACHE);
    const r = await c.match(META_URL);
    if (!r) return { active: null, updatedAt: 0 };
    const j = await r.json();
    return { active: j.active || null, updatedAt: j.updatedAt || 0 };
  } catch (e) {
    return { active: null, updatedAt: 0 };
  }
}

async function writeMeta(meta) {
  const c = await caches.open(META_CACHE);
  await c.put(META_URL, new Response(JSON.stringify(meta), { headers: { 'content-type': 'application/json' } }));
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
  let ok = await storeAll(cache, urls);
  if (ok) ok = await storeAll(cache, await chunkUrls(cache, urls.filter((u) => /\.js($|\?)/.test(u))));
  if (!ok) {
    await caches.delete(name);
    return null;
  }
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

async function checkForUpdate() {
  const meta = await readMeta();
  let html;
  try {
    const res = await fetch(INDEX_URL, { cache: 'reload' });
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
const HASHED_PHOTO = /-[A-Za-z0-9_-]{8}\.(?:jpe?g|png|webp)$/i;

function stemOf(url) {
  const f = String(url).split('?')[0].split('/').pop() || '';
  return f.replace(/-[A-Za-z0-9_-]{8}(\.[a-z0-9]+)$/i, '$1').toLowerCase();
}

async function photoSources() {
  const meta = await readMeta();
  if (!meta.active) return [];
  const vc = await caches.open(PREFIX + meta.active);
  const jsUrls = (await vc.keys()).map((r) => r.url).filter((u) => /\.js($|\?)/.test(u));
  const photoRe = /["'`]([^"'`\s]{0,140}\.(?:jpe?g|png|webp))["'`]/g;
  const seen = new Set();
  for (const u of jsUrls) {
    const r = await vc.match(u);
    if (!r) continue;
    let text = '';
    try { text = await r.text(); } catch (e) { continue; }
    for (const m of text.matchAll(photoRe)) {
      const c = m[1];
      if (/^https?:/.test(c)) continue;
      if (!HASHED_PHOTO.test(c.split('?')[0])) continue;
      try { seen.add(new URL(c, u).href); } catch (e) {}
    }
  }
  return Array.from(seen).map((u) => ({ url: u, size: 0 }));
}

async function cacheAllPhotos() {
  const list = await photoSources();
  const cache = await caches.open(RUNTIME);
  let done = 0;
  let stored = 0;
  let skipped = 0;
  let failed = 0;
  let bytes = 0;
  for (const item of list) {
    try {
      const have = await cache.match(item.url);
      if (have) {
        stored++;
        const cl = have.headers.get('content-length');
        bytes += cl ? parseInt(cl, 10) : (item.size || 0);
      } else {
        const r = await fetch(new Request(item.url, { cache: 'reload' }));
        if (r && r.ok) {
          await cache.put(item.url, r.clone());
          stored++;
          const cl = r.headers.get('content-length');
          bytes += cl ? parseInt(cl, 10) : (item.size || 0);
        } else {
          skipped++;
        }
      }
    } catch (e) {
      failed++;
    }
    done++;
    if (done % 25 === 0) await notify({ type: 'AFRICA_PHOTO_PROGRESS', done, total: list.length, stored, skipped, failed, bytes });
  }
  // keep one copy per photo name, even after a rebuild gives it a new hash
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
  await notify({ type: 'AFRICA_PHOTO_DONE', done, total: list.length, stored, skipped, failed, bytes });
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

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const r = await checkForUpdate();
    if (r.updated) await notify({ type: 'AFRICA_UPDATED', at: r.updatedAt, first: r.first });
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const meta = await readMeta();
    const keep = new Set([META_CACHE, RUNTIME, PREFIX + meta.active]);
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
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
  if (data.type === 'AFRICA_CACHE_PHOTOS') {
    event.waitUntil(cacheAllPhotos());
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/\.(mp4|webm|m4v)$/i.test(url.pathname)) return;

  if (req.mode === 'navigate') {
    /* fast first: answer the launch from the saved copy straight away, so opening the app never
       waits on the network and works with no connection at all. The page asks for a fresh build
       in the background as soon as it renders, and a new build installs then reloads once. */
    event.respondWith((async () => {
      const meta = await readMeta();
      if (meta.active) {
        const cache = await caches.open(PREFIX + meta.active);
        const hit = (await cache.match(INDEX_URL)) || (await cache.match(req));
        if (hit) return hit;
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
