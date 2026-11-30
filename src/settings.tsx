import { hasLock, isUnlocked, getUnlocked, setPasscode, unlock, saveUnlocked, lockNow, resetAll, passcodeOk } from './profilelock';
import React, { useEffect, useRef, useState } from 'react';
import { UpdatePanel } from './updatepanel';
import { COUNTRIES, flagOf } from './countries-world';

type Theme = 'natural' | 'day' | 'night';
type FontSize = 'small' | 'normal' | 'large';
type View = 'root' | 'theme' | 'font' | 'profile' | 'about' | 'update';

type Profile = {
    name: string; /* مُشتق من الاسم الأول/الأوسط/الأخير عند الحفظ */
    nameFirst: string;
    nameMid: string;
    nameLast: string;
    country: string; /* الاسم العربي للدولة كما في COUNTRIES */
    age: string; /* قديم: محفوظ للتوافق فقط، العمر يُحسب من تاريخ الميلاد */
    dobDay: string;
    dobMonth: string;
    dobYear: string;
    sex: '' | 'male' | 'female';
    phone: string;
    photo: string | null;
};

const EMPTY_PROFILE: Profile = { name: '', nameFirst: '', nameMid: '', nameLast: '', country: '', age: '', dobDay: '', dobMonth: '', dobYear: '', sex: '', phone: '', photo: null };

const displayName = (p: Profile): string => [p.nameFirst, p.nameMid, p.nameLast].map(x => (x || '').trim()).filter(Boolean).join(' ') || (p.name || '').trim();

/* تاريخ الميلاد: يُحسب العمر من تاريخ الجهاز المحلي، لا من طرح سنوات ثابت */
export const dobDate = (p: Pick<Profile, 'dobDay' | 'dobMonth' | 'dobYear'>): Date | null => {
    const d = parseInt(p.dobDay, 10), m = parseInt(p.dobMonth, 10), y = parseInt(p.dobYear, 10);
    if (!d || !m || !y) return null;
    const dt = new Date(y, m - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
    return dt;
};

export const ageFromDob = (p: Pick<Profile, 'dobDay' | 'dobMonth' | 'dobYear'>): number | null => {
    const dt = dobDate(p);
    if (!dt) return null;
    const now = new Date();
    let a = now.getFullYear() - dt.getFullYear();
    const mDiff = now.getMonth() - dt.getMonth();
    if (mDiff < 0 || (mDiff === 0 && now.getDate() < dt.getDate())) a--;
    return a;
};

/* تحقق الميلاد: إما الخانات الثلاث فارغة معًا أو تاريخ ماضٍ صحيح كامل */
const dobError = (p: Pick<Profile, 'dobDay' | 'dobMonth' | 'dobYear'>): string | null => {
    const any = p.dobDay.trim() || p.dobMonth.trim() || p.dobYear.trim();
    if (!any) return null;
    if (!p.dobDay.trim() || !p.dobMonth.trim() || !p.dobYear.trim()) return 'أكمل اليوم والشهر والسنة معًا، أو اتركها كلها فارغة.';
    const d = parseInt(p.dobDay, 10), m = parseInt(p.dobMonth, 10), y = parseInt(p.dobYear, 10);
    const nowY = new Date().getFullYear();
    if (!(y >= 1900 && y <= nowY)) return 'سنة الميلاد غير صحيحة.';
    if (!(m >= 1 && m <= 12)) return 'الشهر من 1 إلى 12.';
    if (!dobDate(p)) return 'هذا التاريخ غير موجود في التقويم.';
    if (dobDate(p)!.getTime() > Date.now()) return 'تاريخ الميلاد لا يمكن أن يكون في المستقبل.';
    return null;
};

/* الحد الأدنى للعمر 12 سنة: قرار نطاق الحظر (الموقع كله أم أقسام) ما زال عند المستخدم، فلا يُطبَّق الحظر بعد */
export const MIN_AGE = 12;
export const isUnderMinAge = (p: Pick<Profile, 'dobDay' | 'dobMonth' | 'dobYear'>): boolean => {
    const a = ageFromDob(p);
    return a !== null && a < MIN_AGE;
};

const T_KEY = 'africa-theme';
const F_KEY = 'africa-font';
const P_KEY = 'africa-profile';
const P_OUT_KEY = 'africa-profile-loggedout';
const isAdult = (p: Profile) => { const a = ageFromDob(p); return a !== null && a >= MIN_AGE; };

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
        const p = { ...EMPTY_PROFILE, ...(JSON.parse(raw) as Partial<Profile>) };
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
            return v === 'theme' || v === 'font' || v === 'profile' || v === 'about' ? v : 'root';
        } catch { return 'root'; }
    });
    const [theme, setTheme] = useState<Theme>(() => readPref(T_KEY, 'natural', ['natural', 'day', 'night'] as const));
    const [fs, setFs] = useState<FontSize>(() => readPref(F_KEY, 'normal', ['small', 'normal', 'large'] as const));
    const [profile, setProfile] = useState<Profile | null>(() => getUnlocked<Profile>() ?? readProfile());
    const [locked, setLocked] = useState<boolean>(() => hasLock() && !isUnlocked());
    const [pass, setPass] = useState('');
    const [pass2, setPass2] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [passErr, setPassErr] = useState<string | null>(null);
    const [settingPass, setSettingPass] = useState(false);
    const [confirmReset, setConfirmReset] = useState(false);
    const [busy, setBusy] = useState(false);
    const [loggedOut, setLoggedOut] = useState<boolean>(() => {
        try { return localStorage.getItem(P_OUT_KEY) === '1'; } catch { return false; }
    });
    const [draft, setDraft] = useState<Profile>(EMPTY_PROFILE);
    const [editing, setEditing] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [photoErr, setPhotoErr] = useState(false);
    const [dobErr, setDobErr] = useState<string | null>(null);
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
        if (hasLock()) {
            if (p) { saveUnlocked(p, isAdult(p)).catch(() => { /* ignore */ }); return; }
            resetAll(); setLocked(false); return;
        }
        try {
            if (p) localStorage.setItem(P_KEY, JSON.stringify(p));
            else localStorage.removeItem(P_KEY);
        } catch { /* مساحة التخزين ممتلئة أو غير متاحة */ }
        try { window.dispatchEvent(new Event('africa-profile-changed')); } catch { /* ignore */ }
    };

    const resetPassUi = () => { setPass(''); setPass2(''); setShowPass(false); setPassErr(null); setSettingPass(false); setConfirmReset(false); setBusy(false); };

    const doSetPasscode = async () => {
        if (!profile) return;
        if (!passcodeOk(pass)) { setPassErr('كلمة السر 4 أحرف أو أرقام على الأقل، بلا رموز أو مسافات.'); return; }
        if (pass !== pass2) { setPassErr('كلمتا السر غير متطابقتين.'); return; }
        setBusy(true);
        try { await setPasscode(pass, profile, isAdult(profile)); setLocked(false); resetPassUi(); } catch { setPassErr('تعذّر القفل على هذا المتصفح.'); setBusy(false); }
    };

    const doUnlock = async () => {
        setBusy(true);
        const ok = await unlock(pass);
        if (ok) { setProfile(getUnlocked<Profile>()); setLocked(false); resetPassUi(); }
        else { setPassErr('كلمة السر غير صحيحة.'); setBusy(false); }
    };

    const doLock = () => { lockNow(); setProfile(null); setLocked(true); setEditing(false); resetPassUi(); };
    const doReset = () => { resetAll(); setProfile(null); setLocked(false); setDraft(EMPTY_PROFILE); setEditing(false); resetPassUi(); };

    const passField = (value: string, set: (v: string) => void, label: string) => (
        <div className="sm-field">
            <span>{label}</span>
            <div className="sm-pass">
                <input type={showPass ? 'text' : 'password'} value={value} autoComplete="off" aria-label={label} onChange={e => { set(e.target.value); setPassErr(null); }} />
                <button type="button" className="sm-eye" aria-label={showPass ? 'إخفاء كلمة السر' : 'إظهار كلمة السر'} aria-pressed={showPass} onClick={() => setShowPass(v => !v)}>{showPass ? 'إخفاء' : 'إظهار'}</button>
            </div>
        </div>
    );

    const setOut = (out: boolean) => {
        setLoggedOut(out);
        try {
            if (out) localStorage.setItem(P_OUT_KEY, '1');
            else localStorage.removeItem(P_OUT_KEY);
        } catch { /* ignore */ }
    };

    const toggle = () => setOpen(o => { const n = !o; if (n) { setView('root'); setEditing(false); setConfirmDelete(false); } return n; });

    /* while the menu is open the page behind it must not scroll: lock the body,
       the panel scrolls its own content, and the page scroll position is restored on close */
    useEffect(() => {
        if (!open) return;
        const y = window.scrollY;
        const b = document.body;
        const prev = { position: b.style.position, top: b.style.top, width: b.style.width, overflow: b.style.overflow };
        b.style.position = 'fixed';
        b.style.top = `-${y}px`;
        b.style.width = '100%';
        b.style.overflow = 'hidden';
        return () => {
            b.style.position = prev.position;
            b.style.top = prev.top;
            b.style.width = prev.width;
            b.style.overflow = prev.overflow;
            window.scrollTo(0, y);
        };
    }, [open]);

    const profileValue = () => {
        if (locked) return 'مقفول 🔒';
        if (!profile) return 'غير مسجّل';
        return loggedOut ? 'مسجّل خروج' : displayName(profile);
    };

    const openProfile = () => {
        resetPassUi();
        setView('profile');
        setConfirmDelete(false);
        setPhotoErr(false);
        setEditing(false);
    };

    const saveProfile = () => {
        const err = dobError(draft);
        if (err) { setDobErr(err); return; }
        setDobErr(null);
        const p: Profile = {
            ...draft,
            nameFirst: draft.nameFirst.trim(), nameMid: draft.nameMid.trim(), nameLast: draft.nameLast.trim(),
            name: displayName(draft),
            country: draft.country.trim(),
            dobDay: draft.dobDay.trim(), dobMonth: draft.dobMonth.trim(), dobYear: draft.dobYear.trim(),
            age: '',
            phone: draft.phone.trim(),
        };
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
        {open && <div className="settings-overlay" aria-hidden="true" onClick={toggle} />}
        <button type="button" className="settings-fab" aria-label="الإعدادات" aria-expanded={open} onClick={toggle}>⚙️</button>
        {open && <div className="settings-menu" role="dialog" aria-label="الإعدادات">
            {view === 'root' && <>
                <div className="sm-title"><span>الإعدادات</span><button type="button" className="sm-close" aria-label="إغلاق الإعدادات" onClick={toggle}>✕</button></div>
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
                <a className="sm-row" href="MawsuatAfrica-1.0.3.apk" download="MawsuatAfrica-1.0.3.apk">
                    <span className="sm-row-label">تنزيل التطبيق</span>
                    <span className="sm-row-value">إصدار 1.0.3</span>
                </a>
                <button type="button" className="sm-row" onClick={() => setView('update')}>
                    <span className="sm-row-label">التحديث</span>
                    <span className="sm-row-value">فحص النسخة</span>
                </button>
                <button type="button" className="sm-row" onClick={() => setView('about')}>
                    <span className="sm-row-label">نبذة عن الموقع</span>
                </button>
            </>}
            {view === 'update' && <>
                <button type="button" className="sm-back" onClick={() => setView('root')}><span>‹ التحديث</span><span className="sm-close" aria-label="إغلاق الإعدادات" onClick={e => { e.stopPropagation(); toggle(); }}>✕</span></button>
                <UpdatePanel />
            </>}
            {view === 'about' && <>
                <button type="button" className="sm-back" onClick={() => setView('root')}><span>‹ نبذة عن الموقع</span><span className="sm-close" aria-label="إغلاق الإعدادات" onClick={e => { e.stopPropagation(); toggle(); }}>✕</span></button>
                <p className="sm-note" style={{ margin: '12px 16px' }}>موسوعة أفريقيا: موسوعة عربية عن القارة، تغطي حيواناتها وشعوبها وجغرافيتها وتاريخها ولغاتها وأقسامًا أخرى تُضاف تباعًا. الصفحات التي تفتحها تُحفظ على جهازك وتعمل لاحقًا دون اتصال (الترجمة الآلية للواجهة تحتاج اتصالًا)، وتُحفظ إعداداتك وملفك الشخصي على جهازك فقط. كل قسم يذكر مصادره في نهايته.</p>
            </>}
            {view === 'theme' && <>
                <button type="button" className="sm-back" onClick={() => setView('root')}><span>‹ الإضاءة</span><span className="sm-close" aria-label="إغلاق الإعدادات" onClick={e => { e.stopPropagation(); toggle(); }}>✕</span></button>
                {THEME_OPTIONS.map(o => <button type="button" key={o.v} className="sm-row" aria-pressed={theme === o.v} onClick={() => { setTheme(o.v); setView('root'); }}>
                    <span className="sm-row-label">{o.label}</span>
                    <span className="sm-check" aria-hidden="true">{theme === o.v ? '✓' : ''}</span>
                </button>)}
            </>}
            {view === 'font' && <>
                <button type="button" className="sm-back" onClick={() => setView('root')}><span>‹ حجم الخط</span><span className="sm-close" aria-label="إغلاق الإعدادات" onClick={e => { e.stopPropagation(); toggle(); }}>✕</span></button>
                {FONT_OPTIONS.map(o => <button type="button" key={o.v} className="sm-row" aria-pressed={fs === o.v} onClick={() => { setFs(o.v); setView('root'); }}>
                    <span className="sm-row-label">{o.label}</span>
                    <span className="sm-check" aria-hidden="true">{fs === o.v ? '✓' : ''}</span>
                </button>)}
            </>}
            {view === 'profile' && locked && <>
                <button type="button" className="sm-back" onClick={() => setView('root')}><span>‹ الملف الشخصي</span><span className="sm-close" aria-label="إغلاق الإعدادات" onClick={e => { e.stopPropagation(); toggle(); }}>✕</span></button>
                <div className="sm-form">
                    <p className="sm-note">🔒 الملف الشخصي مقفول. أدخل كلمة السر ليظهر اسمك وصورتك.</p>
                    {passField(pass, setPass, 'كلمة السر')}
                    {passErr && <p className="sm-note" role="alert">{passErr}</p>}
                    <button type="button" className="sm-save" disabled={busy || !pass} onClick={doUnlock}>فتح القفل</button>
                    {!confirmReset
                        ? <button type="button" className="sm-row sm-danger" onClick={() => setConfirmReset(true)}><span className="sm-row-label">نسيت كلمة السر</span></button>
                        : <><p className="sm-note">سيُمسح الملف الشخصي كاملًا (الاسم والصورة وتاريخ الميلاد وغيرها) من هذا الجهاز ولا يمكن استرجاعه، ثم تنشئ ملفًا جديدًا.</p>
                            <button type="button" className="sm-row sm-danger" onClick={doReset}><span className="sm-row-label">تأكيد المسح وبدء ملف جديد</span></button></>}
                </div>
            </>}
            {view === 'profile' && !locked && settingPass && profile && <>
                <button type="button" className="sm-back" onClick={() => { resetPassUi(); }}><span>‹ قفل الملف بكلمة سر</span><span className="sm-close" aria-label="إغلاق الإعدادات" onClick={e => { e.stopPropagation(); toggle(); }}>✕</span></button>
                <div className="sm-form">
                    {passField(pass, setPass, 'كلمة السر (4 أحرف أو أرقام على الأقل)')}
                    {passField(pass2, setPass2, 'أعد كتابة كلمة السر')}
                    {passErr && <p className="sm-note" role="alert">{passErr}</p>}
                    <p className="sm-note">القفل على هذا الجهاز والمتصفح فقط، بلا حساب ولا مزامنة. كلمة السر لا تُحفظ في أي مكان، وإذا نسيتها فالحل الوحيد مسح الملف وإنشاء ملف جديد. كلمة سر قصيرة تحمي حماية متوسطة فقط.</p>
                    <button type="button" className="sm-save" disabled={busy} onClick={doSetPasscode}>قفل الملف</button>
                </div>
            </>}
            {view === 'profile' && !locked && !editing && !settingPass && profile && <>
                <button type="button" className="sm-back" onClick={() => setView('root')}><span>‹ الملف الشخصي</span><span className="sm-close" aria-label="إغلاق الإعدادات" onClick={e => { e.stopPropagation(); toggle(); }}>✕</span></button>
                <div className="sm-profile">
                    <div className="sm-avatar">{profile.photo ? <img src={profile.photo} alt="" /> : '👤'}</div>
                    <div className="sm-profile-name">{displayName(profile) || 'بدون اسم'}</div>
                    <div className="sm-profile-meta">{[profile.country, (() => { const a = ageFromDob(profile); return a !== null ? `${a} سنة` : ''; })(), sexLabel(profile.sex)].filter(Boolean).join(' · ') || '—'}</div>
                </div>
                {loggedOut
                    ? <button type="button" className="sm-row" onClick={() => setOut(false)}><span className="sm-row-label">تسجيل الدخول</span></button>
                    : <button type="button" className="sm-row" onClick={() => setOut(true)}><span className="sm-row-label">تسجيل الخروج</span><span className="sm-row-value">يبقى محفوظًا على جهازك</span></button>}
                <button type="button" className="sm-row" onClick={() => { setDraft(profile); setEditing(true); }}>
                    <span className="sm-row-label">تعديل الملف</span>
                </button>
                {hasLock()
                    ? <button type="button" className="sm-row" onClick={doLock}><span className="sm-row-label">🔒 قفل الملف الآن</span></button>
                    : <button type="button" className="sm-row" onClick={() => { resetPassUi(); setSettingPass(true); }}><span className="sm-row-label">🔒 قفل الملف بكلمة سر</span><span className="sm-row-value">غير مقفول الآن</span></button>}
                {!confirmDelete
                    ? <button type="button" className="sm-row sm-danger" onClick={() => setConfirmDelete(true)}><span className="sm-row-label">حذف الملف من هذا الجهاز</span></button>
                    : <button type="button" className="sm-row sm-danger" onClick={() => { persistProfile(null); setOut(false); setConfirmDelete(false); setDraft(EMPTY_PROFILE); setEditing(true); }}><span className="sm-row-label">تأكيد الحذف نهائيًا</span></button>}
            </>}
            {view === 'profile' && !locked && !settingPass && (editing || !profile) && <>
                <button type="button" className="sm-back" onClick={() => profile ? setEditing(false) : setView('root')}><span>‹ {profile ? 'تعديل الملف' : 'إنشاء الملف الشخصي'}</span><span className="sm-close" aria-label="إغلاق الإعدادات" onClick={e => { e.stopPropagation(); toggle(); }}>✕</span></button>
                <div className="sm-form">
                    <div className="sm-photo-row">
                        <div className="sm-avatar">{draft.photo ? <img src={draft.photo} alt="" /> : '👤'}</div>
                        <button type="button" className="sm-photo-btn" onClick={() => photoInput.current?.click()}>{draft.photo ? 'تغيير الصورة' : 'إضافة صورة (اختياري)'}</button>
                        {draft.photo && <button type="button" className="sm-photo-btn" onClick={() => setDraft(d => ({ ...d, photo: null }))}>إزالة الصورة</button>}
                        <input ref={photoInput} type="file" accept="image/*" hidden onChange={e => { onPhoto(e.target.files?.[0]); e.target.value = ''; }} />
                    </div>
                    {photoErr && <p className="sm-note">تعذّرت قراءة الصورة، جرّب صورة أخرى.</p>}
                    <div className="sm-field">
                        <span>الاسم (الأول، الأوسط، الأخير)</span>
                        <div className="sm-dob">
                            <input placeholder="الأول" aria-label="الاسم الأول" value={draft.nameFirst} onChange={e => setDraft(d => ({ ...d, nameFirst: e.target.value }))} />
                            <input placeholder="الأوسط" aria-label="الاسم الأوسط" value={draft.nameMid} onChange={e => setDraft(d => ({ ...d, nameMid: e.target.value }))} />
                            <input placeholder="الأخير" aria-label="الاسم الأخير" value={draft.nameLast} onChange={e => setDraft(d => ({ ...d, nameLast: e.target.value }))} />
                        </div>
                    </div>
                    <label className="sm-field">
                        <span>البلد</span>
                        <input value={draft.country} onChange={e => setDraft(d => ({ ...d, country: e.target.value }))} placeholder="اكتب اسم البلد أو اختر من الاقتراحات" list="sm-countries" aria-label="البلد" />
                        <datalist id="sm-countries">
                            {COUNTRIES.map(([n, c]) => <option key={c} value={n}>{flagOf(c)} {n}</option>)}
                        </datalist>
                    </label>
                    <div className="sm-field">
                        <span>تاريخ الميلاد (اليوم / الشهر / السنة)</span>
                        <div className="sm-dob">
                            <input placeholder="اليوم" aria-label="يوم الميلاد" inputMode="numeric" value={draft.dobDay} onChange={e => { setDraft(d => ({ ...d, dobDay: e.target.value })); setDobErr(null); }} />
                            <input placeholder="الشهر" aria-label="شهر الميلاد" inputMode="numeric" value={draft.dobMonth} onChange={e => { setDraft(d => ({ ...d, dobMonth: e.target.value })); setDobErr(null); }} />
                            <input placeholder="السنة" aria-label="سنة الميلاد" inputMode="numeric" value={draft.dobYear} onChange={e => { setDraft(d => ({ ...d, dobYear: e.target.value })); setDobErr(null); }} />
                        </div>
                    </div>
                    {dobErr && <p className="sm-note">{dobErr}</p>}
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
                    <p className="sm-note">الملف يُحفظ على جهازك ومتصفحك فقط، ولا تُرفع بياناتك أو صورتك لأي مكان. العمر يُحسب من تاريخ الميلاد الذي تدخله بنفسك ولا يُتحقق منه بإثبات هوية.</p>
                    <button type="button" className="sm-save" onClick={saveProfile}>حفظ</button>
                </div>
            </>}
        </div>}
    </>;
}
