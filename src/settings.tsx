import React, { useEffect, useState } from 'react';

type Theme = 'natural' | 'day' | 'night';
type FontSize = 'small' | 'normal' | 'large';
type View = 'root' | 'theme' | 'font' | 'login';

const T_KEY = 'africa-theme';
const F_KEY = 'africa-font';

function readPref<T extends string>(key: string, fallback: T, allowed: readonly T[]): T {
    try {
        const v = localStorage.getItem(key) as T | null;
        return v && allowed.includes(v) ? v : fallback;
    } catch {
        return fallback;
    }
}

function applyPrefs(theme: Theme, fs: FontSize) {
    const el = document.documentElement;
    el.classList.toggle('th-day', theme === 'day');
    el.classList.toggle('th-night', theme === 'night');
    el.classList.toggle('fs-small', fs === 'small');
    el.classList.toggle('fs-large', fs === 'large');
}

const THEME_OPTIONS: readonly { v: Theme; label: string }[] = [
    { v: 'day', label: 'نهاري' },
    { v: 'natural', label: 'طبيعي' },
    { v: 'night', label: 'ليلي' },
];

const FONT_OPTIONS: readonly { v: FontSize; label: string }[] = [
    { v: 'small', label: 'صغير' },
    { v: 'normal', label: 'عادي' },
    { v: 'large', label: 'كبير' },
];

const themeLabel = (t: Theme) => THEME_OPTIONS.find(o => o.v === t)?.label ?? '';
const fontLabel = (f: FontSize) => FONT_OPTIONS.find(o => o.v === f)?.label ?? '';

export function SettingsDock() {
    const [open, setOpen] = useState(() => {
        try { return new URLSearchParams(location.search).get('settings') === 'open'; } catch { return false; }
    });
    const [view, setView] = useState<View>('root');
    const [theme, setTheme] = useState<Theme>(() => readPref(T_KEY, 'natural', ['natural', 'day', 'night'] as const));
    const [fs, setFs] = useState<FontSize>(() => readPref(F_KEY, 'normal', ['small', 'normal', 'large'] as const));

    useEffect(() => {
        applyPrefs(theme, fs);
        try {
            localStorage.setItem(T_KEY, theme);
            localStorage.setItem(F_KEY, fs);
        } catch { /* التخزين المحلي غير متاح: تبقى الإعدادات للجلسة فقط */ }
    }, [theme, fs]);

    const toggle = () => setOpen(o => { const n = !o; if (n) setView('root'); return n; });

    return <>
        <button type="button" className="settings-fab" aria-label="الإعدادات" aria-expanded={open} onClick={toggle}>⚙️</button>
        {open && <div className="settings-menu" role="dialog" aria-label="الإعدادات">
            {view === 'root' && <>
                <div className="sm-title">الإعدادات</div>
                <button type="button" className="sm-row" onClick={() => setView('theme')}>
                    <span className="sm-row-label">الإضاءة</span>
                    <span className="sm-row-value">{themeLabel(theme)}</span>
                </button>
                <button type="button" className="sm-row" onClick={() => setView('font')}>
                    <span className="sm-row-label">حجم الخط</span>
                    <span className="sm-row-value">{fontLabel(fs)}</span>
                </button>
                <button type="button" className="sm-row" onClick={() => setView('login')}>
                    <span className="sm-row-label">تسجيل الدخول</span>
                    <span className="sm-row-value">غير مفعّل بعد</span>
                </button>
            </>}
            {view === 'theme' && <>
                <button type="button" className="sm-back" onClick={() => setView('root')}>‹ الإضاءة</button>
                {THEME_OPTIONS.map(o => <button type="button" key={o.v} className="sm-row" aria-pressed={theme === o.v} onClick={() => { setTheme(o.v); setView('root'); }}>
                    <span className="sm-row-label">{o.label}</span>
                    <span className="sm-check" aria-hidden="true">{theme === o.v ? '✓' : ''}</span>
                </button>)}
            </>}
            {view === 'font' && <>
                <button type="button" className="sm-back" onClick={() => setView('root')}>‹ حجم الخط</button>
                {FONT_OPTIONS.map(o => <button type="button" key={o.v} className="sm-row" aria-pressed={fs === o.v} onClick={() => { setFs(o.v); setView('root'); }}>
                    <span className="sm-row-label">{o.label}</span>
                    <span className="sm-check" aria-hidden="true">{fs === o.v ? '✓' : ''}</span>
                </button>)}
            </>}
            {view === 'login' && <>
                <button type="button" className="sm-back" onClick={() => setView('root')}>‹ تسجيل الدخول</button>
                <p className="sm-note">تسجيل الحسابات غير مفعّل بعد: يتطلب خدمة حسابات آمنة تحفظ بياناتك (الاسم والسن والدولة ورقم التليفون) وتتيح الدخول والخروج الحقيقيين. سيُعلَن هنا عند تفعيله.</p>
                <button type="button" className="sm-row" disabled>
                    <span className="sm-row-label">إنشاء حساب / دخول</span>
                    <span className="sm-row-value">قريبًا</span>
                </button>
            </>}
        </div>}
    </>;
}
