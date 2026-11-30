/* قفل الملف الشخصي محليًا: بلا خادم وبلا حساب. كل بيانات الملف (الاسم والصورة وتاريخ الميلاد والهاتف والبلد والنوع)
   تُشفَّر في كتلة واحدة AES-GCM بمفتاح مشتق من كلمة السر عبر PBKDF2. كلمة السر لا تُخزَّن أبدًا.
   خارج القفل يبقى فقط علم محلي بسيط (بالغ/طفل) لعرض الموقع، وهو ليس رقابة أبوية آمنة. */
const ENC_KEY = 'africa-profile-enc';
const VIEW_KEY = 'africa-age-view';
const PLAIN_KEY = 'africa-profile';
const OUT_KEY = 'africa-profile-loggedout';
const ITER = 200000;

type Blob = { s: string; i: string; c: string };
let cryptoKey: CryptoKey | null = null;
let salt: Uint8Array | null = null;
let current: unknown = null;

const b64 = (u: Uint8Array) => { let s = ''; u.forEach(x => { s += String.fromCharCode(x); }); return btoa(s); };
const unb64 = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const notify = () => { try { window.dispatchEvent(new Event('africa-profile-changed')); } catch { /* ignore */ } };

export const passcodeOk = (p: string) => p.length >= 4 && /^[\p{L}\p{N}]+$/u.test(p);
export const hasLock = (): boolean => { try { return !!localStorage.getItem(ENC_KEY); } catch { return false; } };
export const isUnlocked = (): boolean => cryptoKey !== null && current !== null;
export function getUnlocked<T>(): T | null { return current as T | null; }

async function derive(pass: string, s: Uint8Array): Promise<CryptoKey> {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: s as BufferSource, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

async function seal(profile: unknown) {
    if (!cryptoKey || !salt) throw new Error('locked');
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cryptoKey, new TextEncoder().encode(JSON.stringify(profile))));
    const blob: Blob = { s: b64(salt), i: b64(iv), c: b64(ct) };
    localStorage.setItem(ENC_KEY, JSON.stringify(blob));
}

function setView(adult: boolean) { try { localStorage.setItem(VIEW_KEY, adult ? 'adult' : 'child'); } catch { /* ignore */ } }

/* يشفّر الملف الحالي بكلمة سر جديدة ويحذف النسخة الصريحة من الجهاز */
export async function setPasscode(pass: string, profile: unknown, adult: boolean): Promise<void> {
    salt = crypto.getRandomValues(new Uint8Array(16));
    cryptoKey = await derive(pass, salt);
    current = profile;
    await seal(profile);
    setView(adult);
    try { localStorage.removeItem(PLAIN_KEY); } catch { /* ignore */ }
    notify();
}

export async function unlock(pass: string): Promise<boolean> {
    try {
        const blob = JSON.parse(localStorage.getItem(ENC_KEY) || 'null') as Blob | null;
        if (!blob) return false;
        const s = unb64(blob.s);
        const k = await derive(pass, s);
        const pt = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unb64(blob.i) as BufferSource }, k, unb64(blob.c) as BufferSource);
        current = JSON.parse(new TextDecoder().decode(pt));
        cryptoKey = k; salt = s;
        notify();
        return true;
    } catch { return false; }
}

export async function saveUnlocked(profile: unknown, adult: boolean): Promise<void> {
    current = profile;
    await seal(profile);
    setView(adult);
    notify();
}

export function lockNow() { cryptoKey = null; salt = null; current = null; notify(); }

/* نسيت كلمة السر: مسح الملف كاملًا من هذا الجهاز */
export function resetAll() {
    cryptoKey = null; salt = null; current = null;
    try { [ENC_KEY, VIEW_KEY, PLAIN_KEY, OUT_KEY].forEach(k => localStorage.removeItem(k)); } catch { /* ignore */ }
    notify();
}

/* للعرض المبسّط: علم محلي فقط عندما يكون الملف مقفولًا */
export function lockedAgeView(): 'adult' | 'child' {
    try { return localStorage.getItem(VIEW_KEY) === 'adult' ? 'adult' : 'child'; } catch { return 'child'; }
}
