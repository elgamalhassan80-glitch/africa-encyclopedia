import React from 'react';
import { useLocation } from 'react-router-dom';
import { isUnderMinAge } from './settings';
import { hasLock, lockedAgeView } from './profilelock';

/* وضع العرض المبسّط (الطفل): اعتمده المستخدم 02:09:56.
   - بدون ملف شخصي أو بدون تاريخ ميلاد → عرض مبسّط (إغلاق ثغرة مسح التاريخ).
   - تاريخ ميلاد صحيح وعمر >= 12 → العرض الكامل.
   - الأقسام المقفولة: الحساسة (صيد/حروب/رق/أمراض/طب تقليدي) والمختلطة غير المراجعة والأرشيف الخارجية. */
export const RESTRICTED_ROUTES: readonly string[] = [
    '/hunting', '/hunters', '/conflicts', '/rivers', '/slavery',
    '/diseases', '/medicine', '/beliefs',
    '/religions', '/economy', '/colonial', '/atlas-library', '/explorers',
];

export function readChildMode(): boolean {
    try {
        if (hasLock()) return lockedAgeView() !== 'adult';
        const raw = localStorage.getItem('africa-profile');
        if (!raw) return true;
        const p = JSON.parse(raw);
        if (!(p.dobDay && p.dobMonth && p.dobYear)) return true;
        return isUnderMinAge(p);
    } catch { return true; }
}

export const isRouteAllowed = (path: string, child: boolean): boolean =>
    !child || !RESTRICTED_ROUTES.some(r => path === r || path.startsWith(r + '/'));

export function useChildMode(): boolean {
    const [child, setChild] = React.useState(readChildMode);
    React.useEffect(() => {
        const update = () => setChild(readChildMode());
        window.addEventListener('africa-profile-changed', update);
        window.addEventListener('storage', update);
        return () => {
            window.removeEventListener('africa-profile-changed', update);
            window.removeEventListener('storage', update);
        };
    }, []);
    return child;
}

export function AgeGate({ children }: { children: React.ReactNode }) {
    const loc = useLocation();
    const child = useChildMode();
    if (isRouteAllowed(loc.pathname, child)) return <>{children}</>;
    return <div style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h2>هذا القسم غير متاح في العرض المبسّط</h2>
        <p>العرض المبسّط مخصص لمن هم دون 12 سنة. إذا كان عمرك 12 سنة أو أكثر، سجّل تاريخ ميلادك من قائمة الإعدادات ⚙️ ثم «الملف الشخصي». العمر يُحسب من التاريخ الذي تدخله على جهازك ولا يُتحقق منه بهوية.</p>
    </div>;
}
