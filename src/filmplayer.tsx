import React from 'react';

/* فيلم الموسوعة: مشغّل واحد لكل مسارات الترجمة الـ33.
   لا يُعرض شيء حتى يوجد ملف الفيلم (FILM.src)، وحتى ذلك الحين تبقى ملاحظة «تحت المراجعة». */
export const FILM: { src: string; lowSrc: string; tracksBase: string; poster: string } = { src: './film/africa-overview-v14.mp4', lowSrc: './film/africa-overview-v14-480p.mp4', tracksBase: './film/subs-v14', poster: './film/africa-overview-poster.jpg' };

export const filmLanguages: { code: string; label: string }[] = [
    { code: 'ar', label: 'العربية' },
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'es', label: 'Español' },
    { code: 'de', label: 'Deutsch' },
    { code: 'pt', label: 'Português' },
    { code: 'it', label: 'Italiano' },
    { code: 'tr', label: 'Türkçe' },
    { code: 'ru', label: 'Русский' },
    { code: 'zh', label: '中文' },
    { code: 'sw', label: 'Kiswahili' },
    { code: 'ha', label: 'Hausa' },
    { code: 'am', label: 'አማርኛ' },
    { code: 'nl', label: 'Nederlands' },
    { code: 'ja', label: '日本語' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'pl', label: 'Polski' },
    { code: 'el', label: 'Ελληνικά' },
    { code: 'ga', label: 'Gaeilge' },
    { code: 'da', label: 'Dansk' },
    { code: 'no', label: 'Norsk' },
    { code: 'sv', label: 'Svenska' },
    { code: 'so', label: 'Soomaali' },
    { code: 'yo', label: 'Yorùbá' },
    { code: 'ig', label: 'Igbo' },
    { code: 'zu', label: 'isiZulu' },
    { code: 'af', label: 'Afrikaans' },
    { code: 'mg', label: 'Malagasy' },
    { code: 'wo', label: 'Wolof' },
    { code: 'ko', label: '한국어' },
    { code: 'ur', label: 'اردو' },
    { code: 'id', label: 'Bahasa Indonesia' },
    { code: 'uk', label: 'Українська' },
];

const RTL = new Set(['ar', 'ur']);

// The site language is the Google Translate cookie (/ar/<code>); no cookie means Arabic.
function siteLang(): string {
    const m = document.cookie.match(/googtrans=\/ar\/([^;]+)/);
    const c = m ? decodeURIComponent(m[1]) : 'ar';
    return c === 'zh-CN' ? 'zh' : c;
}
const hasTrack = (c: string) => filmLanguages.some(l => l.code === c);


type OfflineState = { status: string; stored: number; pieces: number; size: number; need?: number; free?: number; quota?: number; usage?: number; error?: string };

function mb(n: number) { return (n / 1e6).toFixed(n >= 1e8 ? 0 : 1); }

function OfflineSave({ lang, hq }: { lang: string; hq: boolean }) {
    const [st, setSt] = React.useState<OfflineState | null>(null);
    const [busy, setBusy] = React.useState(false);
    const [, tick] = React.useReducer((x: number) => x + 1, 0);
    const ctl = () => (navigator.serviceWorker && navigator.serviceWorker.controller) || null;
    React.useEffect(() => {
        if (!('serviceWorker' in navigator)) return;
        const on = (e: MessageEvent) => {
            const d = e.data || {};
            if (d.type === 'AFRICA_FILM_STATE_RESULT') {
                setSt({ status: d.status, stored: d.stored || 0, pieces: d.pieces || 0, size: d.size || 0, quota: d.estimate && d.estimate.quota, usage: d.estimate && d.estimate.usage });
            } else if (d.type === 'AFRICA_FILM_PROGRESS') {
                setSt(s => ({ ...(s || { size: 0 }), status: d.status, stored: d.stored || 0, pieces: d.pieces || 0, size: d.size || (s ? s.size : 0), need: d.need, free: d.free } as OfflineState));
            } else if (d.type === 'AFRICA_FILM_RESULT') {
                const r = d.result || {};
                if (r.status === 'saving') { const c = ctl(); if (c) c.postMessage({ type: 'AFRICA_FILM_SAVE' }); return; }
                setBusy(false);
                if (r.status === 'complete') {
                    [ 'ar', lang ].forEach(l => { try { fetch(FILM.tracksBase + '/' + l + '.vtt').catch(() => {}); } catch (e) {} });
                }
                const c = ctl(); if (c) c.postMessage({ type: 'AFRICA_FILM_STATE' });
            }
        };
        const cc = () => { tick(); const c = ctl(); if (c) c.postMessage({ type: 'AFRICA_FILM_STATE' }); };
        navigator.serviceWorker.addEventListener('message', on);
        navigator.serviceWorker.addEventListener('controllerchange', cc);
        const t = setTimeout(cc, 1500);
        const c = ctl(); if (c) c.postMessage({ type: 'AFRICA_FILM_STATE' });
        return () => { clearTimeout(t); navigator.serviceWorker.removeEventListener('message', on); navigator.serviceWorker.removeEventListener('controllerchange', cc); };
    }, [lang]);
    const save = () => { const c = ctl(); if (!c) return; setBusy(true); c.postMessage({ type: 'AFRICA_FILM_SAVE' }); };
    const del = () => { const c = ctl(); if (c) c.postMessage({ type: 'AFRICA_FILM_DELETE' }); };
    const supported = 'serviceWorker' in navigator && !!ctl();
    let msg = '';
    if (!supported) msg = 'الحفظ للعرض بدون إنترنت يعمل بعد فتح الموقع أو التطبيق مرة واحدة بالإنترنت ثم إعادة فتحه.';
    else if (st && st.status === 'complete') msg = 'النسخة العادية محفوظة على هذا الجهاز (' + mb(st.size) + ' ميغابايت) وتعمل بدون إنترنت. الجودة العالية تحتاج إنترنت.';
    else if (st && st.status === 'no-space') msg = 'المساحة المتاحة غير كافية: المطلوب نحو ' + mb(st.need || 0) + ' ميغابايت والمتاح نحو ' + mb(st.free || 0) + ' ميغابايت. فرّغ مساحة ثم أعد المحاولة.';
    else if (st && (st.status === 'quota' || st.status === 'error')) msg = 'توقف الحفظ (' + (st.status === 'quota' ? 'حصة التخزين امتلأت' : 'خطأ في التنزيل') + '). المحفوظ حتى الآن ' + mb(st.stored * 1048576) + ' من ' + mb(st.size) + ' ميغابايت؛ أعد المحاولة.';
    else if (busy || (st && (st.status === 'saving' || st.status === 'partial'))) msg = 'جارٍ الحفظ: ' + mb(Math.min((st ? st.stored : 0) * 1048576, st ? st.size : 0)) + ' من ' + mb(st ? st.size : 20005257) + ' ميغابايت. اترك الصفحة مفتوحة.';
    else msg = 'يمكن حفظ النسخة العادية (نحو 20 ميغابايت) على هذا الجهاز لتعمل بدون إنترنت. المتصفح قد يمسح التخزين إذا قلّت المساحة، فالحفظ ليس مضمونًا للأبد.';
    const complete = !!st && st.status === 'complete';
    return <div className="film-offline notranslate" translate="no">
        <p className="film-note">{msg}</p>
        {hq && <p className="film-warn">أنت تشاهد الجودة العالية؛ النسخة المحفوظة هي العادية فقط.</p>}
        {supported && !complete && <button type="button" className="film-save" disabled={busy} onClick={save}>حفظ للعرض بدون إنترنت</button>}
        {supported && (complete || (st && st.stored > 0)) && <button type="button" className="film-save" onClick={del}>حذف النسخة المحفوظة</button>}
    </div>;
}

export function FilmPlayer({ src = FILM.src, lowSrc = FILM.lowSrc, tracksBase = FILM.tracksBase, poster = FILM.poster, initial = 'ar' }: {
    src?: string; lowSrc?: string; tracksBase?: string; poster?: string; initial?: string;
}) {
    const [lang, setLang] = React.useState(() => { const c = siteLang(); return hasTrack(c) ? c : initial; });
    const [hq, setHq] = React.useState(false);
    const resume = React.useRef<{ t: number; play: boolean } | null>(null);

    // Follow the site language: when it changes (menu or reload), the subtitles follow it.
    React.useEffect(() => {
        let last = siteLang();
        const iv = window.setInterval(() => { const c = siteLang(); if (c !== last) { last = c; setLang(hasTrack(c) ? c : initial); } }, 1000);
        return () => window.clearInterval(iv);
    }, [initial]);
    const [shown, setShown] = React.useState(false);
    const video = React.useRef<HTMLVideoElement>(null);

    const [cue, setCue] = React.useState('');
    const [fs, setFs] = React.useState(false);

    // Fullscreen: the browser's own captions are used (the strip below the video is not visible there).
    React.useEffect(() => {
        const v = video.current;
        if (!v) return;
        const on = () => setFs(!!(document.fullscreenElement || (document as any).webkitFullscreenElement));
        const begin = () => setFs(true), end = () => setFs(false);
        document.addEventListener('fullscreenchange', on);
        document.addEventListener('webkitfullscreenchange', on);
        v.addEventListener('webkitbeginfullscreen', begin);
        v.addEventListener('webkitendfullscreen', end);
        return () => {
            document.removeEventListener('fullscreenchange', on);
            document.removeEventListener('webkitfullscreenchange', on);
            v.removeEventListener('webkitbeginfullscreen', begin);
            v.removeEventListener('webkitendfullscreen', end);
        };
    }, []);

    React.useEffect(() => {
        const v = video.current;
        if (!v) return;
        const tracks = Array.from(v.textTracks);
        // 'hidden' still loads cues and fires cuechange, but the browser paints nothing:
        // the text is shown in the strip under the video, clear of controls and burned-in titles.
        tracks.forEach(t => { t.mode = t.language === lang ? (fs ? 'showing' : 'hidden') : 'disabled'; });
        const cur = tracks.find(t => t.language === lang);
        const read = () => {
            const cs = cur && cur.activeCues ? Array.from(cur.activeCues as any as ArrayLike<VTTCue>) : [];
            setCue(cs.map(c => c.text.replace(/<[^>]+>/g, '')).join('\n'));
        };
        const enforce = () => Array.from(v.textTracks).forEach(t => { const m = t.language === lang ? (fs ? 'showing' : 'hidden') : 'disabled'; if (t.mode !== m) t.mode = m; });
        const update = () => { enforce(); setShown(!!(cur && cur.cues && cur.cues.length > 0)); };
        update(); read();
        if (cur) { cur.addEventListener('load', update); cur.addEventListener('cuechange', read); }
        v.addEventListener('seeked', read);
        v.addEventListener('loadedmetadata', enforce);
        const iv = window.setInterval(update, 400);
        const stop = window.setTimeout(() => window.clearInterval(iv), 12000);
        return () => {
            if (cur) { cur.removeEventListener('load', update); cur.removeEventListener('cuechange', read); }
            v.removeEventListener('seeked', read); v.removeEventListener('loadedmetadata', enforce);
            window.clearInterval(iv); window.clearTimeout(stop);
        };
    }, [lang, fs, hq]);

    return <div className="film-player" dir={RTL.has(lang) ? 'rtl' : 'ltr'}>
        <video key={hq ? 'hq' : 'sd'} ref={video} className="film-video" controls onLoadedMetadata={e => { const r = resume.current; if (r) { resume.current = null; e.currentTarget.currentTime = r.t; if (r.play) e.currentTarget.play().catch(() => {}); } }} preload="metadata" poster={poster || undefined} crossOrigin="anonymous">
            <source src={hq ? src : lowSrc} type="video/mp4" />
            {filmLanguages.map(l => <track key={l.code} kind="subtitles" srcLang={l.code} label={l.label}
                src={`${tracksBase}/${l.code}.vtt`} default={l.code === initial} />)}
        </video>
        <div className="film-strip notranslate" translate="no" aria-live="off" lang={lang}>{cue}</div>
        <div className="film-bar">
            <div className="film-skip notranslate" translate="no">
                <button type="button" aria-label="رجوع 5 ثوانٍ" onClick={() => { const v = video.current; if (v) v.currentTime = Math.max(0, v.currentTime - 5); }}>⏪ 5 ث</button>
                <button type="button" aria-label="تقديم 5 ثوانٍ" onClick={() => { const v = video.current; if (v) v.currentTime = Math.min(v.duration || 1e9, v.currentTime + 5); }}>5 ث ⏩</button>
            </div>
            <label className="film-lang">
                <span>الترجمة</span>
                <select className="notranslate" translate="no" value={lang} onChange={e => setLang(e.target.value)}>
                    {filmLanguages.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
                </select>
            </label>
            <label className="film-lang">
                <span>الجودة</span>
                <select value={hq ? 'hq' : 'sd'} onChange={e => { const v = video.current; resume.current = v ? { t: v.currentTime, play: !v.paused } : null; setHq(e.target.value === 'hq'); }}>
                    <option value="sd">عادية (نحو 20 ميغابايت)</option>
                    <option value="hq">عالية (نحو 102 ميغابايت)</option>
                </select>
            </label>
            <OfflineSave lang={lang} hq={hq} />
            <p className="film-note">العربية هي لغة التعليق المسموع. الترجمات الأخرى ترجمة آلية غير مراجَعة بشريًا، وقد تحتوي أخطاء.</p>
            {!shown && <p className="film-warn">لم تُحمَّل ترجمة هذه اللغة بعد؛ شغّل الفيديو أو انتظر لحظة.</p>}
        </div>
    </div>;
}
