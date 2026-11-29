import * as React from 'react';
import { Heading, Caption } from './kit';
import { atlasCountries, REGION } from './countryatlas';
import reliefUrl from './maprelief.jpg';
import koppenUrl from './mapkoppen.png';
import { NE_W, NE_H, neProj, neLand, neCountries, neLakes, neRivers } from './nedata';

const X = (lon: number) => (lon - neProj.l0) * neProj.s;
const Y = (lat: number) => (neProj.b1 - lat) * neProj.s;
const SEA = '#08251a', LAND = '#12402b', EDGE = 'rgba(251,240,214,.55)';
const byIso: Record<string, (typeof atlasCountries)[number]> = {};
atlasCountries.forEach(c => { byIso[c.iso] = c; });

const labelPos: Record<string, [number, number]> = {};
neCountries.forEach(c => { labelPos[c.iso] = [c.lx, c.ly]; });

function Frame({ label, children, base = true }: { label: string; children: React.ReactNode; base?: boolean }) {
    return <><div className="themap-hint">◀ اسحب الخريطة يمينًا ويسارًا لرؤيتها كاملة ▶</div><div className="themap-scroll" tabIndex={0} role="group" aria-label={label}>
        <svg className="themap" viewBox={`0 0 ${NE_W} ${NE_H}`} width={NE_W} height={NE_H} dir="ltr" style={{ direction: 'ltr' }} role="img" aria-label={label}>
            {base && <><rect width={NE_W} height={NE_H} fill={SEA} />
            <path d={neLand} fill="#0d3022" stroke="rgba(251,240,214,.2)" strokeWidth=".6" /></>}
            {children}
        </svg>
    </div></>;
}

const rivLabels: [string, string, number, number][] = [
    ['نهر النيل', 'Nile', 33.2, 27.2], ['نهر الكونغو', 'Congo', 20.5, -3.2], ['نهر النيجر', 'Niger', -6.8, 17.0],
    ['نهر أورانج', 'Orange', 19.5, -28.4], ['نهر ليمبوبو', 'Limpopo', 29.5, -22.2], ['نهر السنغال', 'Sénégal', -14.3, 16.8],
];
const lakeLabels: [string, number, number][] = [
    ['فيكتوريا', 33.0, -1.2], ['تنجانيقا', 30.0, -6.5], ['ملاوي', 34.8, -12.3], ['تشاد', 14.0, 13.4], ['توركانا', 36.1, 4.1], ['ناصر', 32.8, 22.0],
];
const regionPos: Record<string, [number, number, string]> = {
    N: [16, 27, 'شمال أفريقيا'], W: [-3, 11, 'غرب أفريقيا'], C: [20, 4, 'وسط أفريقيا'], E: [38, 6, 'شرق أفريقيا'], S: [24, -21, 'الجنوب الأفريقي'],
};
const T = (x: number, y: number, s: string, size = 11, fill = '#fbf0d6', weight = 600) =>
    <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor="middle" stroke="#08251a" strokeWidth="2.6" paintOrder="stroke" style={{ fontFamily: 'inherit' }}>{s}</text>;

const neIsos = new Set(neCountries.map(c => c.iso));
export function PoliticalMap() {
    return <>
        <Frame label="خريطة سياسية لأفريقيا بحدود الدول وعلامات العواصم">
            {neCountries.map(c => <path key={c.iso} d={c.d} fill={byIso[c.iso] ? REGION[byIso[c.iso].region].color : LAND} fillOpacity=".55" stroke={EDGE} strokeWidth=".8" />)}
            {atlasCountries.filter(c => neIsos.has(c.iso)).map(c => <circle key={'k' + c.iso} cx={X(c.capitalCoord[0])} cy={Y(c.capitalCoord[1])} r="2.8" fill="#d6332f" stroke="#fbf0d6" strokeWidth=".8"><title>{c.mapLabel || c.capital}</title></circle>)}
            {neCountries.map(c => { const a = byIso[c.iso]; if (!a || c.d.length < 700) return null; return <g key={'t' + c.iso}>{T(c.lx, c.ly + 14, a.ar, 10)}</g>; })}
        </Frame>
        <Caption>خريطة سياسية مبسطة من Natural Earth 50m (ملكية عامة)، ألوان الدول حسب أقاليم الموسوعة. النقاط الحمراء عواصم الدول من بيانات الأطلس (نقطة واحدة لكل دولة، والأدوار المتعددة في بطاقة الدولة). الأسماء مكتوبة للدول الأوسع مساحة فقط وتُترك الدول الضيقة بلا اسم على الخريطة. الدول الجزرية التي لا يرسمها هذا المقياس (موريشيوس وسيشل والرأس الأخضر وساو تومي وبرينسيب) بلا نقطة هنا حتى لا تظهر علامة في عرض البحر، وعواصمها في بطاقاتها بالأطلس. الحدود هنا كما ترسمها Natural Earth وتختلف أحيانًا عن حدود مصادر أخرى، والمناطق المتنازع عليها مبيّنة في بطاقات أطلس الدول. مرّر الخريطة أفقيًا على الشاشات الصغيرة.</Caption>
    </>;
}

export function RiversMap() {
    return <>
        <Frame label="خريطة أنهار أفريقيا وبحيراتها">
            {neCountries.map(c => <path key={c.iso} d={c.d} fill={LAND} stroke="rgba(251,240,214,.22)" strokeWidth=".6" />)}
            {neRivers.map((r, i) => <path key={i} d={r.d} fill="none" stroke="#5fb4e8" strokeWidth={r.sr <= '2' ? 1.9 : r.sr <= '4' ? 1.4 : 1} strokeLinejoin="round" />)}
            {neLakes.map((l, i) => <path key={'l' + i} d={l.d} fill="#5fb4e8" stroke="#b7e0f7" strokeWidth=".5" />)}
            {rivLabels.map(([ar, , lo, la]) => <g key={ar}>{T(X(lo), Y(la), ar, 11, '#b7e0f7')}</g>)}
            {lakeLabels.map(([ar, lo, la]) => <g key={ar}>{T(X(lo), Y(la), 'بحيرة ' + ar, 10, '#d8f0ff', 500)}</g>)}
        </Frame>
        <Caption>الأنهار والبحيرات من Natural Earth 50m (ملكية عامة)، وهي مجموعة مختارة المقياس لا تشمل كل نهر. سُمّيت هنا ستة أنهار وست بحيرات فقط، ومواضع الأسماء تقريبية. سمك الخط يتبع تصنيف Natural Earth لا طول النهر. المجرى يمتد في أكثر من دولة، وتفاصيل الأطوال والمساحات في قسم <a href="#/waters">المسطحات المائية</a>.</Caption>
    </>;
}

export function RegionsMap() {
    return <>
        <Frame label="خريطة أقاليم أفريقيا كما تقسمها الموسوعة">
            {neCountries.map(c => <path key={c.iso} d={c.d} fill={byIso[c.iso] ? REGION[byIso[c.iso].region].color : LAND} fillOpacity=".7" stroke={EDGE} strokeWidth=".8" />)}
            {Object.entries(regionPos).map(([k, [lo, la, ar]]) => <g key={k}>{T(X(lo), Y(la), ar, 13)}</g>)}
        </Frame>
        <Caption>التقسيم الإقليمي هو تقسيم الموسوعة نفسه في أطلس الدول، والحدود من Natural Earth 50m (ملكية عامة). وهو تقسيم عملي للموسوعة وليس التقسيم الوحيد الممكن. أرض الصومال تُلوَّن مع شرق أفريقيا بوصفها إقليمًا متنازعًا عليه، دون حسم لوضعها.</Caption>
    </>;
}


const KG: [string, string, string][] = [
    ['Af', '#0000ff', 'استوائي ماطر'], ['Am', '#0078ff', 'استوائي موسمي'], ['Aw', '#46aafa', 'سافانا استوائية'],
    ['BWh', '#ff0000', 'صحراء حارة'], ['BWk', '#ff9696', 'صحراء باردة'], ['BSh', '#f5a500', 'شبه جافة حارة'], ['BSk', '#ffdc64', 'شبه جافة باردة'],
    ['Csa', '#ffff00', 'متوسطي صيف حار'], ['Csb', '#c8c800', 'متوسطي صيف دافئ'],
    ['Cwa', '#96ff96', 'معتدل شتاء جاف صيف حار'], ['Cwb', '#64c864', 'معتدل شتاء جاف صيف دافئ'],
    ['Cfa', '#c8ff50', 'معتدل رطب صيف حار'], ['Cfb', '#64ff50', 'معتدل رطب صيف دافئ'],
];

export function ReliefMap() {
    return <>
        <Frame label="خريطة تضاريس أفريقيا" base={false}>
            <image href={reliefUrl} x="0" y="0" width={NE_W} height={NE_H} preserveAspectRatio="none" />
            {neCountries.map(c => <path key={c.iso} d={c.d} fill="none" stroke="rgba(255,255,255,.55)" strokeWidth=".6" />)}
        </Frame>
        <Caption>التضاريس من Natural Earth I مع الظلال التضاريسية والمياه (مقياس 1:50 مليون، ملكية عامة)، وهي صورة نقطية ملوّنة بحسب الغطاء الأرضي وليست خريطة ارتفاعات بمقياس ألوان. الخطوط البيضاء حدود الدول كما ترسمها Natural Earth. لا توجد هنا قيم ارتفاع ولا أسماء جبال.</Caption>
    </>;
}

export function ClimateMap() {
    return <>
        <Frame label="خريطة المناخ في أفريقيا بتصنيف كوبن وجايغر" base={false}>
            <defs><clipPath id="kgclip">{neCountries.map(c => <path key={'c' + c.iso} d={c.d} />)}</clipPath></defs>
            <rect width={NE_W} height={NE_H} fill={SEA} />
            <path d={neLand} fill="#0d3022" />
            <g clipPath="url(#kgclip)"><image href={koppenUrl} x="0" y="0" width={NE_W} height={NE_H} preserveAspectRatio="none" style={{ imageRendering: 'pixelated' }} /></g>
            {neCountries.map(c => <path key={c.iso} d={c.d} fill="none" stroke="rgba(8,37,26,.7)" strokeWidth=".6" />)}
        </Frame>
        <div className="themap-legend" dir="rtl">{KG.map(([k, col, ar]) => <span key={k}><i style={{ background: col }} />{k} {ar}</span>)}</div>
        <Caption>تصنيف كوبن وجايغر للفترة 1980 إلى 2016 من خريطة Beck وآخرين (2018)، بدقة 0.083 درجة، ومرخصة CC BY 4.0. تُعرض هنا الفئات الثلاث عشرة الأوسع انتشارًا في أفريقيا، وتوجد فئات أصغر جدًا (مثل Cwc وCfc والتندرا ET على قمم الجبال) لم تُدرج في المفتاح. هذه تصنيفات مناخية عامة وليست درجات حرارة أو رطوبة أو جفاف موسميًا، ولا تُظهر تغير المناخ. حدود الدول من Natural Earth وقد لا تطابق حواف التصنيف عند السواحل.</Caption>
    </>;
}

export function ThematicMaps() {
    return <>
        <Heading sub="Maps from Natural Earth">خرائط موضوعية لأفريقيا</Heading>
        <PoliticalMap />
        <RiversMap />
        <RegionsMap />
        <ReliefMap />
        <ClimateMap />
    </>;
}
