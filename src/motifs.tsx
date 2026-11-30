import React from 'react';
const INK = '#2b1a10', TERRA = '#c0603b', OCHRE = '#d9ab52', GREEN = '#2e6a46', SAND = '#f3e4c9';

export function Mask({ size = 120 }: { size?: number }) {
    return <svg width={size} height={size * 1.5} viewBox="0 0 80 120" aria-hidden="true">
        <path d="M40 4 C62 4 72 24 70 52 C68 84 54 112 40 116 C26 112 12 84 10 52 C8 24 18 4 40 4Z" fill={TERRA} stroke={INK} strokeWidth="3" />
        <path d="M40 4 L40 30 M30 14 L40 30 L50 14" fill="none" stroke={OCHRE} strokeWidth="3" />
        <path d="M18 44 Q28 36 36 46 Q28 52 18 44Z M62 44 Q52 36 44 46 Q52 52 62 44Z" fill={INK} />
        <path d="M40 48 L34 76 L46 76Z" fill={OCHRE} stroke={INK} strokeWidth="2" />
        <rect x="28" y="88" width="24" height="8" rx="4" fill={INK} />
        <path d="M30 92 H50 M35 88 V96 M40 88 V96 M45 88 V96" stroke={SAND} strokeWidth="1.5" />
        <path d="M14 62 L24 66 M14 72 L24 74 M66 62 L56 66 M66 72 L56 74" stroke={GREEN} strokeWidth="3" strokeLinecap="round" />
        <path d="M32 106 L40 116 L48 106" fill="none" stroke={OCHRE} strokeWidth="3" />
    </svg>;
}
export function Shield({ size = 120 }: { size?: number }) {
    return <svg width={size * 0.8} height={size * 1.5} viewBox="0 0 64 120" aria-hidden="true">
        <path d="M32 0 L36 8 L32 112 L28 8Z" fill={INK} />
        <path d="M32 0 L26 14 L32 10 L38 14Z" fill={INK} />
        <ellipse cx="32" cy="62" rx="26" ry="52" fill={OCHRE} stroke={INK} strokeWidth="3" />
        <path d="M32 10 V114" stroke={INK} strokeWidth="3" />
        <path d="M10 40 Q32 52 54 40 M8 62 Q32 74 56 62 M10 84 Q32 96 54 84" fill="none" stroke={TERRA} strokeWidth="4" />
        <circle cx="32" cy="62" r="5" fill={GREEN} stroke={INK} strokeWidth="2" />
    </svg>;
}
export function Spears({ size = 120 }: { size?: number }) {
    return <svg width={size * 0.7} height={size * 1.5} viewBox="0 0 56 120" aria-hidden="true">
        <g stroke={INK} strokeWidth="3" strokeLinecap="round">
            <path d="M14 20 V116" /><path d="M42 12 V116" />
        </g>
        <path d="M14 2 L22 22 L14 18 L6 22Z" fill={TERRA} stroke={INK} strokeWidth="2" />
        <path d="M42 0 L50 18 L42 14 L34 18Z" fill={GREEN} stroke={INK} strokeWidth="2" />
        <path d="M10 60 H18 M38 60 H46 M10 66 H18 M38 66 H46" stroke={OCHRE} strokeWidth="3" />
    </svg>;
}
export function Kente({ width = 200 }: { width?: number }) {
    return <svg width={width} height="40" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => <g key={i} transform={`translate(${i * 20} 0)`}>
            <rect width="20" height="40" fill={i % 2 ? INK : TERRA} />
            <path d="M10 4 L18 20 L10 36 L2 20Z" fill={i % 2 ? OCHRE : GREEN} />
            <circle cx="10" cy="20" r="3" fill={INK} />
        </g>)}
    </svg>;
}
import bgImg from './photos/bg-savanna.jpg';
import bgStrip from './photos/bg-savanna-strip.jpg';
import pyramidsImg from './photos/all-gizah-pyramids.jpg';
import abuSimbelImg from './photos/abu-simbel.jpg';
import tutImg from './photos/tutanchamun-maske.jpg';
import hatshepsutImg from './photos/egypt-hatshepsut-temple.jpg';
import maskImg from './photos/masks-trio.png';
import arrowImg from './photos/arrow-cut.png';
import knifeImg from './photos/knife_real.png';
import gandaImg from './photos/shield_cowhide.png';
import shieldImg from './photos/shield_maasai_cut.png';
import maasaiManImg from './photos/maasai-man.jpg';
import maasaiWomanImg from './photos/maasai-woman.jpg';
import alAzharImg from './photos/al-azhar.jpg';
import victoriaFallsImg from './photos/victoria-falls.jpg';
import kilimanjaroImg from './photos/kilimanjaro.jpg';
export function Hero() {
    return <>
        <div className="bg-fixed" aria-hidden="true"><img src={bgImg} alt="" /><div className="bg-scrim" /></div>
    </>;
}
export function HeroStrip() {
    return <div className="hero-strip" aria-hidden="true">
        <img src={bgStrip} alt="" />
        <div className="hs-scrim"></div>
    </div>;
}
export function BgCredit() {
    return <p className="bg-credit">صورة الخلفية: مشهد سافانا من تصميم الموسوعة (صورة مولّدة، ليست صورة موقع حقيقي). صور الهوية من ويكيميديا كومنز برخص حرة: أهرامات الجيزة، Ricardo Liberato (CC BY-SA 2.0)؛ معبد أبو سمبل الكبير، Arian Zwegers (CC BY 2.0)؛ قناع توت عنخ آمون، MykReeve (CC BY-SA 3.0)؛ معبد حتشبسوت (الدير البحري) في الأقصر، Diego Delso (CC BY-SA 4.0)؛  سكين رمي أزندي، متحف هونولولو للفنون، Hiart (CC0)؛ درع ماساي، المتحف الأمريكي للتاريخ الطبيعي، Daderot (CC0)، مع قصّ آلي للخلفية؛ درع افريقي من جلد البقر: صورة من صاحب الموسوعة مع إزالة آلية للخلفية؛ صورتان منفصلتان من كينيا: رجل من الماساي، Nagarjun (CC BY 2.0)؛ وامرأة من الماساي، Ondřej Havelka (CC BY 4.0)؛ الجامع الأزهر في القاهرة (باب المزينين)، efouché (CC BY 2.0)؛ شلالات فيكتوريا، Diego Delso (CC BY-SA 4.0)؛ جبل كليمنجارو، Muhammad Mahdi Karim (GFDL 1.2).</p>;
}
export function Watermark() {
    return <div className="fauna-wm" aria-hidden="true">
        <img className="wm-mask" src={maskImg} alt="" />
        <img className="wm-shield" src={gandaImg} alt="" />
        <img className="wm-knife" src={knifeImg} alt="" />
        <img className="wm-arrow" src={arrowImg} alt="" />
    </div>;
}

const plates = [
    { src: pyramidsImg, alt: 'أهرامات الجيزة الثلاثة في مصر', cap: 'أهرامات الجيزة، مصر', kind: 'photo' },
    { src: abuSimbelImg, alt: 'واجهة المعبد الكبير في أبو سمبل جنوب مصر', cap: 'معبد أبو سمبل، مصر', kind: 'photo' },
    { src: tutImg, alt: 'قناع توت عنخ آمون الذهبي، ويُعرض الآن في المتحف المصري الكبير', cap: 'قناع توت عنخ آمون، مصر', kind: 'photo' },
    { src: hatshepsutImg, alt: 'معبد حتشبسوت (الدير البحري) تحت جبال طيبة في الأقصر', cap: 'معبد حتشبسوت، الأقصر', kind: 'photo' },
    { src: maskImg, alt: 'ثلاثة أقنعة خشبية مصبوغة بالأحمر والأبيض والأسود (صورة من صاحب الموسوعة)', cap: 'ثلاثة أقنعة خشبية', kind: 'cutwide' },
    { src: shieldImg, alt: 'درع ماساي جلدي في المتحف الأمريكي للتاريخ الطبيعي', cap: 'درع ماساي', kind: 'cut' },
    { src: maasaiManImg, alt: 'رجل من الماساي في كينيا بملابس تقليدية حمراء', cap: 'رجل من الماساي، كينيا', kind: 'portrait' },
    { src: kilimanjaroImg, alt: 'قمة جبل كليمنجارو المكللة بالثلوج في تنزانيا من الجو', cap: 'جبل كليمنجارو، تنزانيا', kind: 'photo' },
    { src: maasaiWomanImg, alt: 'امرأة من الماساي في كينيا بحلي خرزية تقليدية', cap: 'امرأة من الماساي، كينيا', kind: 'portrait' },
    { src: knifeImg, alt: 'سكين رمي حديدي لشعب الأزندي في متحف هونولولو للفنون', cap: 'سكين رمي أزندي', kind: 'cut' },
    { src: arrowImg, alt: 'سهم حديدي برأس عريض ومقبض ملتف (صورة من صاحب الموسوعة)', cap: 'سهم حديدي', kind: 'cut' },
    { src: gandaImg, alt: 'درع من جلد البقر بخطوط سوداء وبيضاء', cap: 'درع افريقي من جلد البقر', kind: 'cut' },
    { src: alAzharImg, alt: 'الجامع الأزهر في القاهرة من جهة باب المزينين بمئذنتيه وقبابه', cap: 'الجامع الأزهر، القاهرة', kind: 'photo' },
    { src: victoriaFallsImg, alt: 'شلالات فيكتوريا على نهر الزمبيزي بين زامبيا وزيمبابوي من الجو', cap: 'شلالات فيكتوريا، زامبيا/زيمبابوي', kind: 'photo' },
];

import lionImg from './photos/lion.jpg';
import leopardImg from './photos/leopard.jpg';
import elephantImg from './photos/african-bush-elephant.jpg';
import buffaloImg from './photos/african-buffalo.jpg';
import rhinoImg from './photos/black-rhinoceros.jpg';
import crocImg from './photos/nile-crocodile.jpg';
import hippoImg from './photos/hippopotamus.jpg';
import giraffeImg from './photos/giraffe.jpg';
import zebraImg from './photos/plains-zebra.jpg';
import wildebeestImg from './photos/blue-wildebeest.jpg';

const bigFivePlates = [
    { src: lionImg, alt: 'أسد ذكر مستلقٍ على صخرة في سيرينجيتي', cap: 'الأسد', kind: 'photo' },
    { src: leopardImg, alt: 'نمر أفريقي ذكر', cap: 'النمر الأفريقي', kind: 'photo' },
    { src: elephantImg, alt: 'فيل أفريقي ذكر في حديقة إيتوشا الوطنية', cap: 'فيل السافانا', kind: 'photo' },
    { src: buffaloImg, alt: 'جاموس الكاب ذكر مع أبو قردان', cap: 'جاموس الكاب', kind: 'photo' },
    { src: rhinoImg, alt: 'وحيد القرن الأسود', cap: 'وحيد القرن الأسود', kind: 'photo' },
    { src: crocImg, alt: 'تمساح النيل في المياه العذبة', cap: 'تمساح النيل', kind: 'photo' },
    { src: hippoImg, alt: 'فرس النهر في الماء', cap: 'فرس النهر', kind: 'photo' },
    { src: giraffeImg, alt: 'زرافة في منتزه ميكومي الوطني بتنزانيا', cap: 'الزرافة', kind: 'photo' },
    { src: zebraImg, alt: 'حمار وحشي سهلي في منتزه إيتوشا بناميبيا', cap: 'الحمار الوحشي', kind: 'photo' },
    { src: wildebeestImg, alt: 'نو أزرق في فوهة نجورونجورو بتنزانيا', cap: 'النو الأزرق', kind: 'photo' },
];

export function BigFiveStrip() {
    return <section className="identity-strip" aria-label="صور الخمسة الكبار">
        <p className="identity-label">الخمسة الكبار: الأسد والنمر الأفريقي وفيل السافانا وجاموس الكاب ووحيد القرن الأسود، ومعهم التمساح وفرس النهر من أخطر حيوانات القارة، والزرافة والحمار الوحشي والنو الأزرق من أشهر حيوانات السافانا. صور حقيقية موثقة</p>
        <div className="identity-scroll">
            {bigFivePlates.map(p => <figure className={'plate-' + p.kind} key={p.cap}>
                <div className="plate"><img src={p.src} alt={p.alt} loading="lazy" /></div>
                <figcaption>{p.cap}</figcaption>
            </figure>)}
        </div>
        <p className="identity-credit">الصور: Giles Laurent (الأسد وفيل السافانا)، Sumeet Moghe (النمر)، Charles J. Sharp (الجاموس)، AfricanConservation (وحيد القرن) — CC BY-SA 4.0؛ Dewet (تمساح النيل) CC BY-SA 2.0؛ Muhammad Mahdi Karim (فرس النهر CC BY-SA 4.0، الزرافة والنو الأزرق GFDL 1.2)؛ Yathin S Krishnappa (الحمار الوحشي) CC BY-SA 3.0؛ جميعها عبر ويكيميديا كومنز. الحقوق الكاملة في سطر الحقوق أعلى الصفحة.</p>
    </section>;
}

export function IdentityStrip() {
    return <section className="identity-strip" aria-label="صور الهوية الأفريقية">
        <p className="identity-label">الهوية البصرية: الأهرامات وأبو سمبل وقناع توت عنخ آمون ومعبد حتشبسوت، ثم قناع ودرع ماساي وسكين، وصورة رجل من الماساي، وجبل كليمنجارو، وصورة امرأة من الماساي، ثم درع افريقي من جلد البقر والجامع الأزهر وشلالات فيكتوريا. صور حقيقية موثقة</p>
        <div className="identity-scroll">
            {plates.map(p => <figure className={'plate-' + p.kind} key={p.cap}>
                <div className="plate"><img src={p.src} alt={p.alt} loading="lazy" /></div>
                <figcaption>{p.cap}</figcaption>
            </figure>)}
        </div>
        <p className="identity-credit">الصور من ويكيميديا كومنز برخص حرة، عدا صورة الأقنعة الثلاثة وصورة السهم وصورة الدرع الافريقي من جلد البقر فهي من صاحب الموسوعة (قصّ الخلفية آلي). الحقوق الكاملة في سطر الحقوق أعلى الصفحة.</p>
    </section>;
}
