import React from 'react';
import { Callout, Caption, Heading, Paragraph, TextLink } from '@instinct/files';
import { countries } from './mapdata';

type P = 'UK' | 'FR' | 'DE' | 'BE' | 'PT' | 'ES' | 'IT' | 'ZA' | 'IND';
const powers: Record<P, { ar: string; color: string }> = {
    UK: { ar: 'بريطانيا', color: '#d4576b' },
    FR: { ar: 'فرنسا', color: '#4a78c9' },
    DE: { ar: 'ألمانيا', color: '#7d8590' },
    BE: { ar: 'بلجيكا', color: '#e39a2d' },
    PT: { ar: 'البرتغال', color: '#2f9a5b' },
    ES: { ar: 'إسبانيا', color: '#d9c534' },
    IT: { ar: 'إيطاليا', color: '#a56ad0' },
    ZA: { ar: 'جنوب أفريقيا', color: '#c97d3a' },
    IND: { ar: 'مستقلة', color: '#ece4cc' },
};
type Row = { iso: string; y14: P; y39: P; n14?: string; n39?: string };
const rows: Row[] = [
    { iso: 'DZA', y14: 'FR', y39: 'FR' },
    { iso: 'AGO', y14: 'PT', y39: 'PT' },
    { iso: 'BEN', y14: 'FR', y39: 'FR' },
    { iso: 'BWA', y14: 'UK', y39: 'UK', n14: 'محمية بتشوانالاند البريطانية' },
    { iso: 'BFA', y14: 'FR', y39: 'FR' },
    { iso: 'BDI', y14: 'DE', y39: 'BE', n14: 'ضمن شرق أفريقيا الألمانية', n39: 'روندا أوروندي تحت الانتداب البلجيكي' },
    { iso: 'CMR', y14: 'DE', y39: 'FR', n14: 'مستعمرة كاميرون الألمانية', n39: 'انتداب فرنسي في الأغلب، وانتداب بريطاني في الغرب (الكاميرون البريطانية) غير مرسوم منفصلًا' },
    { iso: 'CPV', y14: 'PT', y39: 'PT' },
    { iso: 'CAF', y14: 'FR', y39: 'FR' },
    { iso: 'TCD', y14: 'FR', y39: 'FR' },
    { iso: 'COM', y14: 'FR', y39: 'FR' },
    { iso: 'COD', y14: 'BE', y39: 'BE', n14: 'الكونغو البلجيكي (دولة الكونغو الحرة للملك ليوبولد حتى 1908)', n39: 'الكونغو البلجيكي' },
    { iso: 'COG', y14: 'FR', y39: 'FR' },
    { iso: 'CIV', y14: 'FR', y39: 'FR' },
    { iso: 'DJI', y14: 'FR', y39: 'FR', n14: 'الصومال الفرنسي' },
    { iso: 'EGY', y14: 'UK', y39: 'IND', n14: 'احتلال بريطاني منذ 1882 مع دور عثماني اسمي حتى 1914، ثم أعلنت لندن الحماية عليها. لم تكن مستعمرة بريطانية فعلية.', n39: 'مملكة مستقلة في الخريطة المرجعية لعام 1939' },
    { iso: 'GNQ', y14: 'ES', y39: 'ES', n14: 'غينيا الإسبانية' },
    { iso: 'ERI', y14: 'IT', y39: 'IT', n39: 'ضمن أفريقيا الشرقية الإيطالية' },
    { iso: 'SWZ', y14: 'UK', y39: 'UK' },
    { iso: 'ETH', y14: 'IND', y39: 'IT', n14: 'إحدى دولتين مستقلتين فقط في القارة عام 1914 مع ليبيريا', n39: 'احتلتها إيطاليا في الحرب الإيطالية الحبشية الثانية 1935 إلى 1936' },
    { iso: 'GAB', y14: 'FR', y39: 'FR' },
    { iso: 'GMB', y14: 'UK', y39: 'UK' },
    { iso: 'GHA', y14: 'UK', y39: 'UK', n14: 'ساحل الذهب' },
    { iso: 'GIN', y14: 'FR', y39: 'FR' },
    { iso: 'GNB', y14: 'PT', y39: 'PT' },
    { iso: 'KEN', y14: 'UK', y39: 'UK', n14: 'تشمل جوبالاند الحالية في الصومال، وكانت جزءًا من مستعمرة كينيا قبل أن تُسلَّم لإيطاليا عام 1924' },
    { iso: 'LSO', y14: 'UK', y39: 'UK', n14: 'باسوتولاند' },
    { iso: 'LBR', y14: 'IND', y39: 'IND', n14: 'مستقلة مع إثيوبيا' },
    { iso: 'LBY', y14: 'IT', y39: 'IT', n14: 'تبعية إيطالية بعد 1911 إلى 1912، وسيطرتها الفعلية آنذاك على أجزاء من الشمال، وأظهرت خريطة 1913 جنوب غرب ليبيا فرنسيًا', n39: 'مستعمرة إيطالية' },
    { iso: 'MDG', y14: 'FR', y39: 'FR' },
    { iso: 'MWI', y14: 'UK', y39: 'UK', n14: 'نياسالاند' },
    { iso: 'MLI', y14: 'FR', y39: 'FR' },
    { iso: 'MRT', y14: 'FR', y39: 'FR' },
    { iso: 'MAR', y14: 'FR', y39: 'FR', n14: 'محمية فرنسية منذ 1912. في الخريطتين المرجعيتين منطقة إسبانية في الشمال وشريط إسباني في الجنوب، وهما غير مرسومين منفصلين هنا' },
    { iso: 'MOZ', y14: 'PT', y39: 'PT' },
    { iso: 'NAM', y14: 'DE', y39: 'ZA', n14: 'جنوب غرب أفريقيا الألمانية', n39: 'جنوب غرب أفريقيا تحت إدارة جنوب أفريقيا' },
    { iso: 'NER', y14: 'FR', y39: 'FR' },
    { iso: 'NGA', y14: 'UK', y39: 'UK' },
    { iso: 'RWA', y14: 'DE', y39: 'BE', n14: 'ضمن شرق أفريقيا الألمانية', n39: 'روندا أوروندي تحت الانتداب البلجيكي' },
    { iso: 'STP', y14: 'PT', y39: 'PT' },
    { iso: 'SEN', y14: 'FR', y39: 'FR' },
    { iso: 'SLE', y14: 'UK', y39: 'UK' },
    { iso: 'SOM', y14: 'IT', y39: 'IT', n14: 'الصومال الإيطالي، دون جوبالاند الحالية التي كانت بريطانية حتى 1924', n39: 'الصومال الإيطالي' },
    { iso: 'SOL', y14: 'UK', y39: 'UK', n14: 'الصومال البريطاني' },
    { iso: 'ZAF', y14: 'UK', y39: 'ZA', n14: 'اتحاد جنوب أفريقيا، دومينيون ذاتي الحكم تحت التاج البريطاني', n39: 'تظهرها الخريطة المرجعية قوة بحد ذاتها مع جنوب غرب أفريقيا' },
    { iso: 'SSD', y14: 'UK', y39: 'UK', n14: 'السودان الإنجليزي المصري (حكم ثنائي)' },
    { iso: 'SDN', y14: 'UK', y39: 'UK', n14: 'السودان الإنجليزي المصري (حكم ثنائي)', n39: 'السودان الإنجليزي المصري (حكم ثنائي)' },
    { iso: 'TZA', y14: 'DE', y39: 'UK', n14: 'شرق أفريقيا الألمانية (تنجانيقا)', n39: 'إقليم تنجانيقا تحت الانتداب البريطاني' },
    { iso: 'TGO', y14: 'DE', y39: 'FR', n14: 'توغولاند الألمانية', n39: 'انتداب فرنسي (التوغو البريطانية صارت جزءًا من غانا)' },
    { iso: 'TUN', y14: 'FR', y39: 'FR' },
    { iso: 'UGA', y14: 'UK', y39: 'UK' },
    { iso: 'ESH', y14: 'ES', y39: 'ES', n14: 'ريو دي أورو (الصحراء الإسبانية)' },
    { iso: 'ZMB', y14: 'UK', y39: 'UK', n14: 'روديسيا الشمالية' },
    { iso: 'ZWE', y14: 'UK', y39: 'UK', n14: 'روديسيا الجنوبية' },
];
const small = ['GMB', 'GNB', 'SLE', 'TGO', 'SWZ', 'LSO', 'RWA', 'BDI', 'STP', 'GNQ', 'DJI', 'COM', 'CPV'];
const badgeAt: Record<string, [number, number]> = { RWA: [496, 396], BDI: [503, 416], GMB: [40, 244], GNB: [46, 262] };
const x = (lon: number) => (lon + 20) * 10, y = (lat: number) => (38 - lat) * 10;
const lats = [30, 20, 10, 0, -10, -20, -30];
const short: Record<string, string> = { CAF: 'أفريقيا الوسطى', COG: 'الكونغو', COD: 'الكونغو الديمقراطية', BFA: 'بوركينا فاسو', ESH: 'الصحراء الغربية', SOL: 'أرض الصومال', SSD: 'جنوب السودان', CIV: 'ساحل العاج', ERI: 'إريتريا' };
const names = Object.fromEntries(countries.map(c => [c.iso, c]));

export default function ColonialMap() {
    const [year, setYear] = React.useState<1914 | 1939>(1914);
    const [sel, setSel] = React.useState<string | null>(null);
    const get = (r: Row): P => year === 1914 ? r.y14 : r.y39;
    const byIso = Object.fromEntries(rows.map(r => [r.iso, r]));
    const used = Array.from(new Set(rows.map(get)));
    const sr = sel ? byIso[sel] : null;
    const sc = sel ? names[sel] : null;
    const legendName = (p: P) => p === 'IND' ? 'دول مستقلة' : p === 'ZA' ? 'جنوب أفريقيا (دومينيون وإدارة ناميبيا)' : powers[p].ar;
    return <div>
        <Heading sub="Colonial Africa, by colonizer">خريطة الاستعمار الملونة بحسب الدولة المستعمِرة</Heading>
        <div className="fauna-filter" role="group" aria-label="السنة">
            <button type="button" className="fauna-chip" aria-pressed={year === 1914} onClick={() => setYear(1914)}>عشية الحرب العالمية الأولى (1914)</button>
            <button type="button" className="fauna-chip" aria-pressed={year === 1939} onClick={() => setYear(1939)}>عشية الحرب العالمية الثانية (1939)</button>
        </div>
        <div className="colmap-scroll"><div className="fauna-map-wrap colmap-wrap">
            <svg className="fauna-map colmap-svg" viewBox="-70 20 820 720" role="img" aria-label={'خريطة أفريقيا الاستعمارية ' + year + ' ملونة بحسب الدولة المستعمِرة'} dir="ltr">
                <rect x="-70" y="20" width="820" height="720" fill="#0a2a1c" />
                {lats.map(l => <line key={l} x1="-70" x2="750" y1={y(l)} y2={y(l)} className="colmap-grid" />)}
                {countries.map(c => { const r = byIso[c.iso]; if (!r) return null; return <path key={c.iso} d={c.d} className={'colmap-c' + (sel === c.iso ? ' is-on' : '')} style={{ fill: powers[get(r)].color }} onClick={() => setSel(c.iso)} tabIndex={0} role="button" aria-label={c.ar + '، ' + legendName(get(r))} onKeyDown={e => { if (e.key === 'Enter') setSel(c.iso); }} />; })}
                {countries.filter(c => byIso[c.iso] && !small.includes(c.iso)).map(c => {
                    const r = byIso[c.iso]; const p = get(r); const a = (c.b[2] - c.b[0]) * (c.b[3] - c.b[1]);
                    const fs = c.iso === 'GAB' ? 7.5 : a > 400 ? 13 : a > 120 ? 11 : a > 60 ? 9.5 : 8; const dark = p === 'IND' || p === 'ES';
                    const label = p === 'IND' ? 'مستقلة' : p === 'ZA' ? 'جنوب أفريقيا' : powers[p].ar;
                    return <g key={'l' + c.iso} className={'colmap-t' + (dark ? ' is-dark' : '')} pointerEvents="none" textAnchor="middle" dir="rtl">
                        <text x={c.c[0]} y={c.c[1] - fs * 0.15} style={{ fontSize: fs, fontWeight: 700 }}>{short[c.iso] || c.ar}</text>
                        <text x={c.c[0]} y={c.c[1] + fs * 1.05} style={{ fontSize: fs * 0.88 }}>{label}</text>
                    </g>;
                })}
                {small.map((iso, i) => { const c = names[iso]; const r = byIso[iso]; const pos = badgeAt[iso] || c.c; const p = get(r); return <g key={'b' + iso} pointerEvents="none"><circle cx={pos[0]} cy={pos[1]} r="6.5" fill={powers[p].color} stroke="#fffaf0" strokeWidth="1.2" /><text x={pos[0]} y={pos[1] + 3.2} textAnchor="middle" className="colmap-n" style={{ fill: p === 'IND' || p === 'ES' ? '#1a1a1a' : '#fff' }}>{i + 1}</text></g>; })}
            </svg>
        </div></div>
        <div className="colmap-legend" role="list">{used.map(p => <span role="listitem" key={p} className="colmap-key"><i style={{ background: powers[p].color }} />{legendName(p)}</span>)}</div>
        <Paragraph>الأرقام على الدول الصغيرة: {small.map((iso, i) => `${i + 1} ${names[iso].ar} (${powers[get(byIso[iso])].ar === 'مستقلة' ? 'مستقلة' : powers[get(byIso[iso])].ar})`).join('، ')}.</Paragraph>
        {sr && sc ? <div className="fauna-order">
            <Heading sub={sc.en}>{sc.ar}</Heading>
            <Paragraph>{'1914: ' + legendName(sr.y14) + (sr.n14 ? '. ' + sr.n14 : '') + '.'}</Paragraph>
            <Paragraph>{'1939: ' + legendName(sr.y39) + (sr.n39 ? '. ' + sr.n39 : '') + '.'}</Paragraph>
        </div> : <Callout title="اضغط على أي دولة">لتظهر لك تبعيتها في عامي 1914 و1939 مع ملاحظات الحالات الخاصة.</Callout>}
        <Callout title="طبقة ألوان فوق حدود حديثة، وليست خريطة تاريخية" tone="warning">الحدود المرسومة هي حدود الدول الحديثة (بيانات Natural Earth)، لا حدود المستعمرات في ذلك الوقت. لذلك لا تظهر الأقاليم التي انقسمت أو تغيّرت تبعيتها داخل حدود دولة حديثة واحدة، وقد دُوّنت أبرز هذه الحالات في ملاحظات كل دولة: منطقة المغرب الإسبانية، وجوبالاند، والكاميرون البريطانية، والتوغو البريطانية، وبعض جنوب غرب ليبيا. وُضع لون كل دولة بحسب السلطة المهيمنة على معظم أرضها. بدأ الغزو والاحتلال الفعلي في كثير من المناطق متأخرًا عن الإعلان الرسمي.</Callout>
        <Caption>المصادر: <TextLink href="https://en.wikipedia.org/wiki/Scramble_for_Africa">Scramble for Africa</TextLink> و<TextLink href="https://en.wikipedia.org/wiki/Colonisation_of_Africa">Colonisation of Africa</TextLink> على ويكيبيديا. جرى التحقق من الجدول على خريطتين مرجعيتين في ويكيميديا كومنز: <TextLink href="https://commons.wikimedia.org/wiki/File:Colonial_Africa_1913_map.svg">Colonial Africa 1913</TextLink> (Eric Gaba، CC BY-SA 3.0) و<TextLink href="https://commons.wikimedia.org/wiki/File:Colonial_Africa_(1939).svg">Colonial Africa (1939)</TextLink> (Amitchell125 عن Richard Overy، The Times Complete History of the World، CC BY-SA 4.0). أشكال الدول من Natural Earth. للمقارنة مع خريطة مطبوعة في عام 1914 نفسه، انظر الخريطة الألمانية الممسوحة من مكتبة الكونغرس أسفل هذا القسم.</Caption>
    </div>;
}
