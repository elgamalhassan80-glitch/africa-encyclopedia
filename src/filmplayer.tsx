import React from 'react';

/* فيلم الموسوعة: مشغّل واحد لكل مسارات الترجمة الـ33.
   لا يُعرض شيء حتى يوجد ملف الفيلم (FILM.src)، وحتى ذلك الحين تبقى ملاحظة «تحت المراجعة». */
export const FILM: { src: string; tracksBase: string; poster: string } = { src: './film/africa-overview.mp4', tracksBase: './film/subs', poster: '' };

export const filmLanguages: { code: string; label: string }[] = [
    { code: 'ar', label: 'العربية' },
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'es', label: 'Español' },
    { code: 'pt', label: 'Português' },
    { code: 'de', label: 'Deutsch' },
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
    { code: 'fi', label: 'Suomi' },
    { code: 'cs', label: 'Čeština' },
    { code: 'ro', label: 'Română' },
    { code: 'hu', label: 'Magyar' },
    { code: 'uk', label: 'Українська' },
    { code: 'id', label: 'Bahasa Indonesia' },
    { code: 'ko', label: '한국어' },
    { code: 'ur', label: 'اردو' },
    { code: 'fa', label: 'فارسی' },
    { code: 'he', label: 'עברית' },
    { code: 'yo', label: 'Yorùbá' },
];

const RTL = new Set(['ar', 'ur', 'fa', 'he']);

export function FilmPlayer({ src = FILM.src, tracksBase = FILM.tracksBase, poster = FILM.poster, initial = 'ar' }: {
    src?: string; tracksBase?: string; poster?: string; initial?: string;
}) {
    const [lang, setLang] = React.useState(initial);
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
        const update = () => setShown(!!(cur && cur.cues && cur.cues.length > 0));
        update(); read();
        if (cur) { cur.addEventListener('load', update); cur.addEventListener('cuechange', read); }
        v.addEventListener('seeked', read);
        const iv = window.setInterval(update, 400);
        const stop = window.setTimeout(() => window.clearInterval(iv), 8000);
        return () => {
            if (cur) { cur.removeEventListener('load', update); cur.removeEventListener('cuechange', read); }
            v.removeEventListener('seeked', read);
            window.clearInterval(iv); window.clearTimeout(stop);
        };
    }, [lang, fs]);

    return <div className="film-player" dir={RTL.has(lang) ? 'rtl' : 'ltr'}>
        <video ref={video} className="film-video" controls preload="metadata" poster={poster || undefined} crossOrigin="anonymous">
            <source src={src} type="video/mp4" />
            {filmLanguages.map(l => <track key={l.code} kind="subtitles" srcLang={l.code} label={l.label}
                src={`${tracksBase}/${l.code}.vtt`} default={l.code === initial} />)}
        </video>
        <div className="film-strip" aria-live="off" lang={lang}>{cue}</div>
        <div className="film-bar">
            <label className="film-lang">
                <span>الترجمة</span>
                <select value={lang} onChange={e => setLang(e.target.value)}>
                    {filmLanguages.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
                </select>
            </label>
            <p className="film-note">العربية هي لغة التعليق المسموع. الترجمات الأخرى ترجمة آلية غير مراجَعة بشريًا، وقد تحتوي أخطاء.</p>
            {!shown && <p className="film-warn">لم تُحمَّل ترجمة هذه اللغة بعد؛ شغّل الفيلم أو انتظر لحظة.</p>}
        </div>
    </div>;
}
