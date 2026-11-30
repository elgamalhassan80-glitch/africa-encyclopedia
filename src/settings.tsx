import React, { useEffect, useRef, useState } from 'react';

type Theme = 'natural' | 'day' | 'night';
type FontSize = 'small' | 'normal' | 'large';
type View = 'root' | 'theme' | 'font' | 'profile';

type Profile = {
    name: string;
    country: string;
    age: string;
    sex: '' | 'male' | 'female';
    phone: string;
    photo: string | null;
};

const EMPTY_PROFILE: Profile = { name: '', country: '', age: '', sex: '', phone: '', photo: null };

const T_KEY = 'africa-theme';
const F_KEY = 'africa-font';
const P_KEY = 'africa-profile';
const P_OUT_KEY = 'africa-profile-loggedout';

function readPref<T extends string>(key: string, fallback: T, allowed: readonly T[]): T {
    try {
        const v = localStorage.getItem(key) as T | null;
        return v && allowed.includes(v) ? v : fallback;
    } catch {
        return fallback;
    }
}

function readProfile(): Profile | null {
    try {
        const raw = localStorage.getItem(P_KEY);
        if (!raw) return null;
        const p = JSON.parse(raw) as Profile;
        return p && typeof p.name === 'string' ? p : null;
    } catch {
        return null;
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
const sexLabel = (s: Profile['sex']) => s === 'male' ? 'ذكر' : s === 'female' ? 'أنثى' : '';

/* تصغير الصورة على الجهاز قبل حفظها محليًا: أقصى بُعد 256 بكسل، JPEG مضغوط */
function fileToSmallDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onload = () => {
            URL.revokeObjectURL(url);
            const max = 256;
            const scale = Math.min(1, max / Math.max(img.width, img.height));
            const w = Math.max(1, Math.round(img.width * scale));
            const h = Math.max(1, Math.round(img.height * scale));
            const c = document.createElement('canvas');
            c.width = w; c.height = h;
            const ctx = c.getContext('2d');
            if (!ctx) { reject(new Error('no canvas')); return; }
            ctx.drawImage(img, 0, 0, w, h);
            resolve(c.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('bad image')); };
        img.src = url;
    });
}

export function SettingsDock() {
    const [open, setOpen] = useState(() => {
        try { return new URLSearchParams(location.search).get('settings') !== null; } catch { return false; }
    });
    const [view, setView] = useState<View>(() => {
        try {
            const v = new URLSearchParams(location.search).get('settings');
            return v === 'theme' || v === 'font' || v === 'profile' ? v : 'root';
        } catch { return 'root'; }
    });
    const [theme, setTheme] = useState<Theme>(() => readPref(T_KEY, 'natural', ['natural', 'day', 'night'] as const));
    const [fs, setFs] = useState<FontSize>(() => readPref(F_KEY, 'normal', ['small', 'normal', 'large'] as const));
    const [profile, setProfile] = useState<Profile | null>(readProfile);
    const [loggedOut, setLoggedOut] = useState<boolean>(() => {
        try { return localStorage.getItem(P_OUT_KEY) === '1'; } catch { return false; }
    });
    const [draft, setDraft] = useState<Profile>(EMPTY_PROFILE);
    const [editing, setEditing] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [photoErr, setPhotoErr] = useState(false);
    const photoInput = useRef<HTMLInputElement>(null);

    useEffect(() => {
        applyPrefs(theme, fs);
        try {
            localStorage.setItem(T_KEY, theme);
            localStorage.setItem(F_KEY, fs);
        } catch { /* التخزين المحلي غير متاح: تبقى الإعدادات للجلسة فقط */ }
    }, [theme, fs]);

    const persistProfile = (p: Profile | null) => {
        setProfile(p);
        try {
            if (p) localStorage.setItem(P_KEY, JSON.stringify(p));
            else localStorage.removeItem(P_KEY);
        } catch { /* مساحة التخزين ممتلئة أو غير متاحة */ }
    };

    const setOut = (out: boolean) => {
        setLoggedOut(out);
        try {
            if (out) localStorage.setItem(P_OUT_KEY, '1');
            else localStorage.removeItem(P_OUT_KEY);
        } catch { /* ignore */ }
    };

    const toggle = () => setOpen(o => { const n = !o; if (n) { setView('root'); setEditing(false); setConfirmDelete(false); } return n; });

    const profileValue = () => {
        if (!profile) return 'غير مسجّل';
        return loggedOut ? 'مسجّل خروج' : profile.name;
    };

    const openProfile = () => {
        setView('profile');
        setConfirmDelete(false);
        setPhotoErr(false);
        setEditing(false);
    };

    const saveProfile = () => {
        const p: Profile = { ...draft, name: draft.name.trim(), country: draft.country.trim(), age: draft.age.trim(), phone: draft.phone.trim() };
        persistProfile(p);
        setOut(false);
        setEditing(false);
    };

    const onPhoto = async (f: File | undefined) => {
        if (!f) return;
        try {
            const dataUrl = await fileToSmallDataUrl(f);
            setDraft(d => ({ ...d, photo: dataUrl }));
            setPhotoErr(false);
        } catch {
            setPhotoErr(true);
        }
    };

    const field = (key: keyof Profile, label: string, inputMode?: 'numeric' | 'tel') => (
        <label className="sm-field">
            <span>{label}</span>
            <input
                value={(draft[key] as string) ?? ''}
                inputMode={inputMode}
                onChange={e => setDraft(d => ({ ...d, [key]: e.target.value }))}
            />
        </label>
    );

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
                <button type="button" className="sm-row" onClick={openProfile}>
                    <span className="sm-row-label">الملف الشخصي</span>
                    <span className="sm-row-value">{profileValue()}</span>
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
            {view === 'profile' && !editing && profile && <>
                <button type="button" className="sm-back" onClick={() => setView('root')}>‹ الملف الشخصي</button>
                <div className="sm-profile">
                    <div className="sm-avatar">{profile.photo ? <img src={profile.photo} alt="" /> : '👤'}</div>
                    <div className="sm-profile-name">{profile.name || 'بدون اسم'}</div>
                    <div className="sm-profile-meta">{[profile.country, profile.age && `${profile.age} سنة`, sexLabel(profile.sex)].filter(Boolean).join(' · ') || '—'}</div>
                </div>
                {loggedOut
                    ? <button type="button" className="sm-row" onClick={() => setOut(false)}><span className="sm-row-label">تسجيل الدخول</span></button>
                    : <button type="button" className="sm-row" onClick={() => setOut(true)}><span className="sm-row-label">تسجيل الخروج</span><span className="sm-row-value">يبقى محفوظًا على جهازك</span></button>}
                <button type="button" className="sm-row" onClick={() => { setDraft(profile); setEditing(true); }}>
                    <span className="sm-row-label">تعديل الملف</span>
                </button>
                {!confirmDelete
                    ? <button type="button" className="sm-row sm-danger" onClick={() => setConfirmDelete(true)}><span className="sm-row-label">حذف الملف من هذا الجهاز</span></button>
                    : <button type="button" className="sm-row sm-danger" onClick={() => { persistProfile(null); setOut(false); setConfirmDelete(false); setDraft(EMPTY_PROFILE); setEditing(true); }}><span className="sm-row-label">تأكيد الحذف نهائيًا</span></button>}
            </>}
            {view === 'profile' && (editing || !profile) && <>
                <button type="button" className="sm-back" onClick={() => profile ? setEditing(false) : setView('root')}>‹ {profile ? 'تعديل الملف' : 'إنشاء الملف الشخصي'}</button>
                <div className="sm-form">
                    <div className="sm-photo-row">
                        <div className="sm-avatar">{draft.photo ? <img src={draft.photo} alt="" /> : '👤'}</div>
                        <button type="button" className="sm-photo-btn" onClick={() => photoInput.current?.click()}>{draft.photo ? 'تغيير الصورة' : 'إضافة صورة (اختياري)'}</button>
                        {draft.photo && <button type="button" className="sm-photo-btn" onClick={() => setDraft(d => ({ ...d, photo: null }))}>إزالة الصورة</button>}
                        <input ref={photoInput} type="file" accept="image/*" hidden onChange={e => { onPhoto(e.target.files?.[0]); e.target.value = ''; }} />
                    </div>
                    {photoErr && <p className="sm-note">تعذّرت قراءة الصورة، جرّب صورة أخرى.</p>}
                    {field('name', 'الاسم')}
                    {field('country', 'البلد')}
                    {field('age', 'العمر', 'numeric')}
                    <div className="sm-field">
                        <span>النوع</span>
                        <div className="sm-opts" role="radiogroup" aria-label="النوع">
                            <button type="button" role="radio" aria-checked={draft.sex === 'male'} className="sm-opt" onClick={() => setDraft(d => ({ ...d, sex: d.sex === 'male' ? '' : 'male' }))}>
                                <span className="sm-radio" aria-hidden="true">{draft.sex === 'male' ? '✓' : ''}</span>
                                <span>ذكر</span>
                            </button>
                            <button type="button" role="radio" aria-checked={draft.sex === 'female'} className="sm-opt" onClick={() => setDraft(d => ({ ...d, sex: d.sex === 'female' ? '' : 'female' }))}>
                                <span className="sm-radio" aria-hidden="true">{draft.sex === 'female' ? '✓' : ''}</span>
                                <span>أنثى</span>
                            </button>
                        </div>
                    </div>
                    {field('phone', 'رقم الهاتف', 'tel')}
                    <p className="sm-note">الملف يُحفظ على جهازك ومتصفحك فقط، ولا تُرفع بياناتك أو صورتك لأي مكان.</p>
                    <button type="button" className="sm-save" onClick={saveProfile}>حفظ</button>
                </div>
            </>}
        </div>}
    </>;
}
