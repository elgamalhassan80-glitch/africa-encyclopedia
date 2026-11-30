import React from 'react';
import { useLocation } from 'react-router-dom';
import { isUnderMinAge } from './settings';

/* بوابة العمر: تُفعَّل بعد أن يحدد المستخدم الأقسام المفتوحة لمن هم دون 12 سنة.
   حتى ذلك الحين تبقى غير مفعّلة (AGE_GATE_ENABLED = false) ولا تغيّر أي سلوك. */
export const AGE_GATE_ENABLED = false;
export const ALLOWED_UNDER_12: readonly string[] = [];

function storedProfile() {
    try {
        const raw = localStorage.getItem('africa-profile');
        return raw ? JSON.parse(raw) : null;
    } catch { return null; }
}

export function AgeGate({ children }: { children: React.ReactNode }) {
    const loc = useLocation();
    if (!AGE_GATE_ENABLED) return <>{children}</>;
    const p = storedProfile();
    if (!p || !isUnderMinAge(p)) return <>{children}</>;
    if (ALLOWED_UNDER_12.some(r => loc.pathname === r || loc.pathname.startsWith(r + '/'))) return <>{children}</>;
    return <div style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h2>هذا القسم غير متاح لمن هم دون 12 سنة</h2>
        <p>يمكنك تصفح الأقسام المفتوحة لفئتك العمرية من الصفحة الرئيسية.</p>
    </div>;
}
