import React, { useEffect, useState } from 'react';

type Theme = 'natural' | 'day' | 'night';
type FontSize = 'small' | 'normal' | 'large';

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

export function SettingsDock() {
    const [open, setOpen] = useState(false);
    const [theme, setTheme] = useState<Theme>(() => readPref(T_KEY, 'natural', ['natural', 'day', 'night'] as const));
    const [fs, setFs] = useState<FontSize>(() => readPref(F_KEY, 'normal', ['small', 'normal', 'large'] as const));

    useEffect(() => {
        applyPrefs(theme, fs);
        try {
            localStorage.setItem(T_KEY, theme);
            localStorage.setItem(F_KEY, fs);
        } catch { /* التخزين المحلي غير متاح: تبقى الإعدادات للجلسة فقط */ }
    }, [theme, fs]);

    return <>
        <button type="button" className="settings-fab" aria-label="الإعدادات" aria-expanded={open} onClick={() => setOpen(o => !o)}>⚙️</button>
        {open && <div className="settings-panel" role="dialog" aria-label="الإعدادات">
            <div className="settings-head">
                <strong>الإعدادات</strong>
                <button type="button" className="settings-close" aria-label="إغلاق الإعدادات" onClick={() => setOpen(false)}>✕</button>
            </div>
            <div className="settings-group" role="group" aria-label="الإضاءة">
                <span className="settings-label">الإضاءة</span>
                <div className="settings-opts">
                    {THEME_OPTIONS.map(o => <button type="button" key={o.v} className="settings-opt" aria-pressed={theme === o.v} onClick={() => setTheme(o.v)}>{o.label}</button>)}
                </div>
            </div>
            <div className="settings-group" role="group" aria-label="حجم الخط">
                <span className="settings-label">حجم الخط</span>
                <div className="settings-opts">
                    {FONT_OPTIONS.map(o => <button type="button" key={o.v} className="settings-opt" aria-pressed={fs === o.v} onClick={() => setFs(o.v)}>{o.label}</button>)}
                </div>
            </div>
        </div>}
    </>;
}
