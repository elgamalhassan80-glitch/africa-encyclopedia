/* Optional offline film: one card with save / resume / delete and playback of the saved copy.
   Mount point: an element with id="africa-film-panel". Without one, the card is added at the end of the page. */
(function () {
  if (window.__africaFilmPanel || !('serviceWorker' in navigator)) return;
  window.__africaFilmPanel = true;
  var MB = 1048576;
  var T = {
    title: 'الفيلم كاملاً دون اتصال',
    size: 'الحجم ٢٠١٫٥ ميبيبايت — نحو ٢١١ ميجابايت — (٣٠ دقيقة). الحفظ اختياري ولا يؤثر على المشاهدة عبر الإنترنت.',
    save: 'حفظ الفيلم على الجهاز',
    resume: 'متابعة الحفظ',
    del: 'حذف النسخة المحفوظة',
    pause: 'إيقاف مؤقت',
    saving: 'جارٍ الحفظ…',
    saved: 'الفيلم محفوظ على جهازك ويعمل دون اتصال.',
    partial: 'الحفظ لم يكتمل. المحفوظ يبقى، ويمكنك المتابعة.',
    offlineNow: 'لا يوجد اتصال. سيُستكمل الحفظ عند عودته.',
    nospace: 'المساحة المتاحة على الجهاز لا تكفي لحفظ الفيلم. احذف ملفات أو اترك الفيلم للمشاهدة المباشرة.',
    quota: 'امتلأت مساحة التخزين المسموحة للتطبيق. ما حُفظ باقٍ، ويمكنك حذفه أو المتابعة بعد تفريغ مساحة.',
    error: 'تعذّر الحفظ الآن. المحفوظ باقٍ ويمكنك المتابعة.',
    confirmDel: 'حذف النسخة المحفوظة من الفيلم؟'
  };
  var running = false, stopped = false, backoff = 3000;
  var el = {};

  function fmt(b) { return (b / MB).toFixed(b >= 10 * MB ? 0 : 1); }
  function css() {
    var s = document.createElement('style');
    s.textContent = '.afp{direction:rtl;font-family:inherit;background:#1b1712;color:#f3e9d2;border:1px solid #5a4a2c;border-radius:14px;padding:14px;margin:16px 12px;max-width:560px}' +
      '.afp h3{margin:0 0 6px;font-size:17px}.afp p{margin:4px 0;font-size:13px;line-height:1.6;opacity:.9}' +
      '.afp .bar{height:10px;border-radius:6px;background:#3a3122;overflow:hidden;margin:10px 0}.afp .bar i{display:block;height:100%;width:0;background:#e8b540;transition:width .3s}' +
      '.afp button{font:inherit;font-size:14px;border:0;border-radius:10px;padding:9px 14px;margin:4px 0 4px 8px;background:#e8b540;color:#1b1712;font-weight:700}' +
      '.afp button.sec{background:#3a3122;color:#f3e9d2}.afp button[hidden]{display:none}.afp video{width:100%;border-radius:10px;margin-top:10px;background:#000}' +
      '.afp .msg{font-weight:700}';
    document.head.appendChild(s);
  }
  function build() {
    css();
    var d = document.createElement('div');
    d.className = 'afp'; d.id = 'afp-card';
    d.innerHTML = '<h3></h3><p class="sz"></p><div class="bar"><i></i></div><p class="msg"></p><div class="row"><button class="save"></button><button class="sec pause" hidden></button><button class="sec del" hidden></button></div><div class="pl"></div>';
    d.querySelector('h3').textContent = T.title;
    d.querySelector('.sz').textContent = T.size;
    el.card = d; el.bar = d.querySelector('.bar i'); el.msg = d.querySelector('.msg');
    el.save = d.querySelector('.save'); el.del = d.querySelector('.del'); el.pl = d.querySelector('.pl');
    el.save.textContent = T.save; el.del.textContent = T.del;
    el.pause = d.querySelector('.pause'); el.pause.textContent = T.pause;
    el.pause.onclick = function () { stopped = true; el.pause.hidden = true; };
    el.save.onclick = function () { stopped = false; run(); };
    el.del.onclick = function () { if (window.confirm(T.confirmDel)) del(); };
    var host = document.getElementById('africa-film-panel');
    if (host) { host.appendChild(d); return; }
    var placed = false;
    var obs = new MutationObserver(function () {
      var h = document.getElementById('africa-film-panel');
      if (h && !placed) { placed = true; obs.disconnect(); h.appendChild(d); }
    });
    obs.observe(document.body, { childList: true, subtree: true });
    setTimeout(function () { if (!placed) { placed = true; obs.disconnect(); document.body.appendChild(d); } }, 20000);
  }
  function sw() {
    return navigator.serviceWorker.ready.then(function (r) { return navigator.serviceWorker.controller || r.active; });
  }
  function ask(type, wantType, extra, ms) {
    return sw().then(function (w) {
      return new Promise(function (res) {
        var to = setTimeout(function () { navigator.serviceWorker.removeEventListener('message', h); res(null); }, ms || 15000);
        function h(e) { if (e.data && e.data.type === wantType) { clearTimeout(to); navigator.serviceWorker.removeEventListener('message', h); res(e.data); } }
        navigator.serviceWorker.addEventListener('message', h);
        w.postMessage(Object.assign({ type: type }, extra || {}));
      });
    });
  }
  function show(st, note) {
    var pct = st && st.pieces ? Math.round(100 * st.stored / st.pieces) : 0;
    el.bar.style.width = pct + '%';
    var status = st ? st.status : 'none';
    el.del.hidden = !(st && st.stored > 0);
    el.save.hidden = status === 'complete';
    el.save.textContent = status === 'partial' ? T.resume : T.save;
    el.save.disabled = running;
    el.pause.hidden = !running;
    var line = note || (status === 'complete' ? T.saved : (running ? T.saving : (status === 'partial' ? T.partial : '')));
    if (st && st.stored && status !== 'complete') line += ' — المحفوظ ' + (st.stored) + ' ميبيبايت من أصل ' + (st.size / MB).toFixed(1) + ' (' + pct + '٪)';
    el.msg.textContent = line;
    if (status === 'complete') ensureVideo(); else if (el.pl.firstChild && status === 'none') el.pl.textContent = '';
  }
  function ensureVideo() {
    if (el.pl.firstChild) return;
    var v = document.createElement('video');
    v.id = 'afp-video'; v.controls = true; v.playsInline = true; v.preload = 'metadata';
    v.src = new URL('film/africa_1800_master.mp4', document.baseURI).href;
    el.pl.appendChild(v);
  }
  function refresh(note) {
    return ask('AFRICA_FILM_STATE', 'AFRICA_FILM_STATE_RESULT').then(function (st) { show(st, note); return st; });
  }
  function run() {
    if (running) return; running = true;
    refresh();
    (function loop() {
      if (stopped) { running = false; return refresh(); }
      if (navigator.onLine === false) { running = false; return refresh(T.offlineNow); }
      ask('AFRICA_FILM_SAVE', 'AFRICA_FILM_RESULT', { budgetMs: 25000 }, 70000).then(function (r) {
        var res = r && r.result || {};
        return refresh().then(function (st) {
          if (res.status === 'complete') { running = false; return refresh(); }
          if (res.status === 'no-space') { running = false; return refresh(T.nospace); }
          if (res.status === 'quota') { running = false; return refresh(T.quota); }
          if (res.status === 'error' || res.status === 'none' || !r) {
            backoff = Math.min(backoff * 2, 60000);
            if (backoff >= 60000) { running = false; return refresh(T.error); }
            return setTimeout(loop, backoff);
          }
          backoff = 3000;
          setTimeout(loop, 200);
        });
      });
    })();
  }
  function del() {
    stopped = true;
    var v = document.getElementById('afp-video'); if (v) { try { v.pause(); v.removeAttribute('src'); v.load(); } catch (e) {} }
    el.pl.textContent = '';
    ask('AFRICA_FILM_DELETE', 'AFRICA_FILM_STATE_RESULT').then(function (st) { running = false; show(st, ''); });
  }
  navigator.serviceWorker.addEventListener('message', function (e) {
    var d = e.data;
    if (!d || d.type !== 'AFRICA_FILM_PROGRESS' || !el.bar || d.status !== 'saving') return;
    el.bar.style.width = Math.round(100 * d.stored / d.pieces) + '%';
    el.msg.textContent = T.saving + ' — المحفوظ ' + d.stored + ' من أصل ' + (d.size / MB).toFixed(1) + ' ميبيبايت (' + Math.round(100 * d.stored / d.pieces) + '٪)';
  });
  function start() {
    build();
    window.__africaFilm = { run: run, del: del, refresh: refresh };
    refresh();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
