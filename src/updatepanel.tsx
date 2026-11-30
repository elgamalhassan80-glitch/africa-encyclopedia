import React, { useEffect, useRef, useState } from 'react';

declare const __BUILD_STAMP__: string;

type Remote = { build: string; apk: string; apkFile: string };
type Status = 'idle' | 'checking' | 'same' | 'newer' | 'older' | 'fail';

const APK_FALLBACK: Remote = { build: '', apk: '1.0.3', apkFile: 'MawsuatAfrica-1.0.3.apk' };

function cmpVer(a: string, b: string): number {
    const x = a.split('.').map(n => parseInt(n, 10) || 0), y = b.split('.').map(n => parseInt(n, 10) || 0);
    for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d < 0 ? -1 : 1; }
    return 0;
}
function fmt(iso: string): string {
    try { return new Date(iso).toLocaleString('ar-EG', { day: '2-digit', month: 'long', hour: '2-digit', minute: '2-digit' }); } catch { return iso; }
}
/* النسخة المثبتة من التطبيق تُقرأ من سلسلة المتصفح التي يضيفها التطبيق نفسه */
export function installedApkVersion(): string | null {
    const m = /AfricaEncyclopediaApp\/([0-9][0-9.]*)/.exec(navigator.userAgent);
    return m ? m[1] : null;
}

export function UpdatePanel() {
    const [status, setStatus] = useState<Status>('idle');
    const [remote, setRemote] = useState<Remote | null>(null);
    const [busy, setBusy] = useState(false);
    const [confirmClear, setConfirmClear] = useState(false);
    const [msg, setMsg] = useState<string | null>(null);
    const alive = useRef(true);
    useEffect(() => { alive.current = true; void check(); return () => { alive.current = false; }; }, []);

    async function check() {
        setStatus('checking'); setMsg(null);
        try {
            const r = await fetch('./version.json?t=' + Date.now(), { cache: 'no-store' });
            if (!r.ok) throw new Error('http ' + r.status);
            const j = await r.json() as Remote;
            if (!j || typeof j.build !== 'string') throw new Error('bad');
            if (!alive.current) return;
            setRemote(j);
            const here = __BUILD_STAMP__;
            setStatus(j.build > here ? 'newer' : j.build < here ? 'older' : 'same');
        } catch {
            if (alive.current) setStatus('fail');
        }
    }

    async function refreshNow() {
        setBusy(true); setMsg('جارٍ طلب أحدث نسخة من الموقع...');
        try {
            const sw = navigator.serviceWorker;
            if (sw) {
                try { const reg = await sw.getRegistration(); if (reg) await reg.update(); } catch { /* ignore */ }
                const c = sw.controller;
                if (c) await new Promise<void>(res => {
                    const on = (e: MessageEvent) => { if (e.data && e.data.type === 'AFRICA_STATE') { sw.removeEventListener('message', on); res(); } };
                    sw.addEventListener('message', on);
                    setTimeout(() => { sw.removeEventListener('message', on); res(); }, 12000);
                    c.postMessage({ type: 'AFRICA_REFRESH' });
                });
            }
        } catch { /* ignore */ }
        location.reload();
    }

    /* يمسح نسخ الصفحات المحفوظة فقط. الفيديو المحفوظ للاستخدام دون اتصال والصور المحفوظة لا تُمسّ. */
    async function clearAndReload() {
        setBusy(true); setMsg('جارٍ مسح النسخ المحفوظة من الصفحات...');
        try {
            if ('caches' in window) {
                const names = await caches.keys();
                await Promise.all(names.filter(n => n.startsWith('africa-ver-') || n === 'africa-runtime' || n === 'africa-meta').map(n => caches.delete(n)));
            }
            try { const reg = await navigator.serviceWorker?.getRegistration(); if (reg) await reg.update(); } catch { /* ignore */ }
        } catch { /* ignore */ }
        location.reload();
    }

    const installed = installedApkVersion();
    const latest = remote || APK_FALLBACK;
    const apkOlder = installed ? cmpVer(installed, latest.apk) < 0 : false;

    return <div className="sm-form">
        <p className="sm-note"><b>محتوى الموسوعة (الأقسام والصور)</b></p>
        <p className="sm-note">النسخة المفتوحة الآن: {fmt(__BUILD_STAMP__)}</p>
        <p className="sm-note" role="status">
            {status === 'checking' && 'جارٍ الفحص...'}
            {status === 'idle' && 'لم يبدأ الفحص بعد.'}
            {status === 'fail' && 'تعذر الفحص الآن (لا اتصال بالإنترنت أو الملف غير متاح). جرّب لاحقًا.'}
            {status === 'same' && `أنت على أحدث نسخة منشورة (${fmt(latest.build)}).`}
            {status === 'newer' && `يوجد إصدار أحدث منشور (${fmt(latest.build)}). اضغط «تحديث المحتوى الآن».`}
            {status === 'older' && `النسخة المفتوحة أحدث من الملف المنشور الذي قرأناه (${fmt(latest.build)}). غالبًا الفحص قرأ نسخة مخزنة مؤقتًا؛ أعد الفحص بعد دقائق.`}
        </p>
        <button type="button" className="sm-save" disabled={busy || status === 'checking'} onClick={() => void check()}>فحص وجود تحديث</button>
        <button type="button" className="sm-save" disabled={busy} onClick={() => void refreshNow()}>تحديث المحتوى الآن</button>
        <p className="sm-note">هذا الزر يطلب أحدث نسخة ثم يعيد تحميل الصفحة. إن بقي المحتوى قديمًا فاستخدم المسح أدناه.</p>
        {!confirmClear
            ? <button type="button" className="sm-row" disabled={busy} onClick={() => setConfirmClear(true)}><span className="sm-row-label">مسح النسخ المحفوظة وإعادة التحميل</span></button>
            : <><p className="sm-note" role="alert">سيمسح هذا نسخ الصفحات المحفوظة ثم يحمّلها من جديد، ويحتاج إنترنت. الفيديو المحفوظ للاستخدام دون اتصال والصور المحفوظة لا تُمسح.</p>
                <button type="button" className="sm-row sm-danger" disabled={busy} onClick={() => void clearAndReload()}><span className="sm-row-label">تأكيد المسح وإعادة التحميل</span></button></>}
        {msg && <p className="sm-note" role="status">{msg}</p>}

        <p className="sm-note" style={{ marginTop: 16 }}><b>تطبيق أندرويد (ملف APK)</b></p>
        <p className="sm-note">
            {installed
                ? <>المثبت على جهازك: <bdi dir="ltr">{installed}</bdi>. الأحدث المنشور: <bdi dir="ltr">{latest.apk}</bdi>. {apkOlder ? 'نسختك أقدم.' : 'نسختك محدّثة.'}</>
                : <>أنت تتصفح من المتصفح لا من التطبيق، فلا تحتاج تثبيتًا. أحدث تطبيق منشور: <bdi dir="ltr">{latest.apk}</bdi>.</>}
        </p>
        {(apkOlder || !installed) && <a className="sm-row" href={latest.apkFile} download={latest.apkFile}>
            <span className="sm-row-label">{apkOlder ? 'تنزيل التطبيق الأحدث' : 'تنزيل التطبيق'}</span>
            <span className="sm-row-value">إصدار <bdi dir="ltr">{latest.apk}</bdi></span>
        </a>}
        <p className="sm-note">تثبيت التطبيق لا يتم تلقائيًا ولا يستطيع الموقع إجراءه بنفسه: يطلب أندرويد منك فتح الملف المنزّل وتأكيد التثبيت، وقد تحتاج السماح بالتثبيت من المتصفح. أما محتوى الموسوعة فيتحدث من الموقع دون تثبيت جديد.</p>
    </div>;
}
