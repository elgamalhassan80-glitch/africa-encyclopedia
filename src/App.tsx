import { getUnlocked, isUnlocked } from './profilelock';
import React from 'react';
declare const __BUILD_STAMP__: string;
import { useLocation, useNavigate } from 'react-router-dom';
import { Callout, Caption, Closing, Facts, FileCard, Group, Header, NavLink, Paragraph, Photos, Route, Routes, Row, Rows, Heading, TextLink, RecommendationCard, RecommendationGrid } from '@instinct/files';
import type { Animal } from './animals';
import { AnatomySection, AnatomyCoverage } from './anatomy';
let animalsCache: Animal[] | null = null;
function useAnimals(): Animal[] | null {
    const [list, setList] = React.useState<Animal[] | null>(animalsCache);
    React.useEffect(() => {
        if (animalsCache) { setList(animalsCache); return; }
        let live = true;
        import('./animals').then(m => { animalsCache = m.animals; if (live) setList(m.animals); });
        return () => { live = false; };
    }, []);
    return list;
}
import { countries } from './mapdata';
import { AtlasPage } from './countryatlas';
import { AtlasLibraryPage } from './atlaslibrarypage';
import { FuturePage } from './futurepage';
import { ChinaAfricaPage } from './chinaafricapage';
import { ethnicGroups, ethnicNote } from './ethnic';
import { peopleIntro, peopleRefs, peoples, civs, relIntro, rels, Entry } from './culture';
import { BigFiveStrip, BgCredit, Hero, HeroStrip, IdentityStrip, Watermark } from './motifs';
import { FILM, FilmPlayer } from './filmplayer';
import { SettingsDock } from './settings';
import { rivers, lakes, seas, waterfalls, habIntro, habitats } from './nature';
import { whRows, whIntro, whSrc, whListSrc } from './worldheritage';
import { geoIntro, terrain, climate, climateNow, climateNowIntro, geoRegions, coasts, islands, geoRefs } from './geography';
import { plantsIntro, plantsNote, wildPlants, crops, fertileLands, fertileNote, Plant } from './plants';
import { medIntro, medNote, meds, medSafety, medSources } from './medicine';
import { diseases, diseasesIntro, diseasesNote } from './diseases';
import { beliefs, beliefsIntro, beliefsNote } from './beliefs';
import { AgeGate, useChildMode, isRouteAllowed } from './agegate';
import { LangVoices } from './langvoicesui';
import { langIntro, langNote, langFamilies, langMajor, langRows, langSources, langOfficial, langOfficialNote } from './languages';
import { issuesIntro, issuesNote, issueCards } from './issues';
import { safetyIntro, safetyNote, snakeScale, snakeDo, snakeDont, snakeRefs, scorpion, scorpionRefs, mammalBites, mammalRefs, heat, heatNote, heatCdc, heatCdcRefs, heatRefs, diarrhoea, diarrhoeaNote, diarrhoeaRefs, kit, kitRefs, drowning, drowningNote, drowningRefs, roadSafety, roadSafetyNote, roadSafetyRefs } from './safety';
import { curIntro, curNote, curGroups, pegs, curSources } from './currencies';
import { trekIntro, trekNote, water, waterRefs, navigate, navigateRefs, camp, campRefs, eatNote, trails, trailsNote, altitude, altitudeRefs, permitsTitle, permits, permitsNote } from './trek';
import { visaIntro, visaNote, visaCountries } from './visas';
import { citesTitle, citesPoints, citesRefs } from './citesexport';
import { costIntro, costNote, kenya, kenyaNote, kenyaCamp, kenyaCampNote, kenyaAct, kenyaActNote, kenyaStatus, zambia, zambiaNote, uganda, ugandaNote, southAfrica, southAfricaNote, namibia, namibiaNote, tanzania, tanzaniaNote, zimbabwe, zimbabweNote, rwandaNote, rwandaPark, rwandaParkNote, costRefs, akagera, akageraNote, generalCosts, generalCostsNote } from './costs';
import { airIntro, airRows } from './airports';
import { seasonsIntro, seasonsNote, rains, rainsRefs, huntSeasons, huntSeasonsNote, monthMap, monthMapNote } from './seasons';
import { climateIntro, climateNote, climateCards } from './climate';
import { consIntro, consNote, consCards, consSources } from './consumption';
import { econIntro, econNote, econSSA, econCountries, econRows, econSources, debtIntro, debtNote, debtCountries, debtSources } from './economy';
import { eduIntro, eduNote, eduSSA, eduCountries, eduRows, eduSources, compIntro, compNote, eduComp } from './education';
import { conflictsIntro, conflictsNote, conflictRefs, ongoing, civilWars, interstate, revolts, revoltsNote } from './conflicts';
import { portraits } from './portraits';
import { explorers, modern, hunters, huntersNote, colonialIntro, colonial, colonialMaps } from './history';
import map1913 from './photos/map1913.png';
import map1914 from './photos/map1914.jpg';
import loc1914 from './photos/loc1914.jpg';
import berlin1884 from './photos/berlin1884.jpg';
import * as H from './hunting';
import { trIntro, trNote, trRefs, straits, ports, rails, railNote, orgs, road, roadNote } from './transport';
import { slaveryIntro, slaveryNote, slaveryRefs, slaveryFacts, routeKeys, routes, timelineS, regionsS, resist, abolition, firstLast, firstLastNote } from './slavery';
import ColonialMap from './colmap';
import { countryPhotos } from './countryphotos';
import { naturePhotos } from './naturephotos';
import { huntPhotos } from './huntphotos';
import { HuntMedia } from './huntmedia';
import { slaveryPhotos } from './slaveryphotos';
import { conflictPhotos } from './conflictphotos';
import { calendars, calendarsIntro } from './calendars';
import { SectionPhotos } from './sectionphotoview';
import { ThematicMaps } from './thematicmaps';
import { HuntLegal, STATUS_ROW_COUNT } from './huntlegal';
import { MineralsPage } from './minerals';
import { peoplesPhotos } from './peoplesphotos';
import { civPhotos } from './civphotos';
import { relPhotos } from './relphotos';
import { riversIntro, riversNote, riverLinks, gerdFacts, sides, timeline, scenarios, basins } from './rivers';
import { amphibians, birds, fish, insects, mammals, others, regions, reptiles, Order } from './data';
import { egyptIntro, egyptRefs, egyptGroups, egyptPhotos } from './egypt';
import { DamiettaSection } from './damietta';
import { ReligionsSection } from './religions';
import { EgyptAnthem } from './egypt_anthem';
import { EgyptEras } from './egypt_eras';
import { EgyptGovernorates } from './egypt_governorates';
import { EgyptRulers, EgyptAncientRulersList } from './egypt_rulers';
import { BidiIsolate } from './bidi';

function Mixed({ text }: { text: string }) {
    return <>{text.split(/(\{[^}]+\})/).map((part, i) => part.startsWith('{') ? <bdi key={i} dir="ltr"><em>{part.slice(1, -1)}</em></bdi> : <React.Fragment key={i}>{part}</React.Fragment>)}</>;
}

function orderPhotos(o: Order, map: Map<string, Animal> | null, limit = 3): Animal[] {
    if (!map) return [];
    const toks = [...o.sp.matchAll(/\{([^}]+)\}/g)].map(m => m[1]);
    const out: Animal[] = [];
    const seen = new Set<string>();
    const take = (a: Animal) => { if (out.length < limit && !seen.has(a.lat)) { out.push(a); seen.add(a.lat); } };
    for (const t of toks) { const hit = map.get(t); if (hit) take(hit); }
    for (const t of toks) { for (const a of map.values()) { if (a.lat.startsWith(t + ' ')) take(a); } }
    return out;
}

function PhotoFig({ p, className }: { p: Animal; className: string }) {
    return <figure className={className}>
        <img src={p.photo} alt={p.ar} loading="lazy" />
        <figcaption>{p.ar}. صورة: {p.artist}، {p.lic}.{p.file ? <> <TextLink href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file)}>صفحة الملف</TextLink></> : null}</figcaption>
    </figure>;
}

function OrderBlock({ o, n, photoMap }: { o: Order; n: number; photoMap: Map<string, Animal> | null }) {
    const [first, ...rest] = orderPhotos(o, photoMap);
    return <div className="fauna-order">
        <Heading sub={o.lat}>{n}. {o.ar}</Heading>
        {first && <PhotoFig p={first} className="fauna-portrait cp-nat" />}
        {rest.length > 0 && <div className="fauna-gallery">{rest.map(p => <PhotoFig key={p.lat} p={p} className="fauna-gal" />)}</div>}
        <Paragraph><strong>الفصائل: </strong><Mixed text={o.fam.replace(/\.$/, '')} /></Paragraph>
        <p className="fauna-label">أبرز الأنواع</p>
        <ul className="fauna-sp">{o.sp.split('، ').map((t, i) => <li key={i}><Mixed text={t.replace(/\.$/, '')} /></li>)}</ul>
    </div>;
}

function List({ label, intro, orders }: { label: string; intro: string; orders: Order[] }) {
    const [photoMap, setPhotoMap] = React.useState<Map<string, Animal> | null>(animalsCache ? new Map(animalsCache.map(a => [a.lat, a])) : null);
    React.useEffect(() => {
        if (photoMap) return;
        let live = true;
        import('./animals').then(m => { animalsCache = m.animals; if (live) setPhotoMap(new Map(m.animals.map(a => [a.lat, a]))); });
        return () => { live = false; };
    }, []);
    return <Group label={`${orders.length} مجموعات`} heading={label}>
        <Paragraph><Mixed text={intro} /></Paragraph>
        {orders.map((o, i) => <OrderBlock key={o.lat} o={o} n={i + 1} photoMap={photoMap} />)}
    </Group>;
}

const scale = [
    { label: 'الثدييات', value: 'أكثر من 1,100 نوع في القارة، وأكثر من ذلك مع مدغشقر' },
    { label: 'الطيور', value: 'نحو 2,300 إلى 2,600 نوع' },
    { label: 'الزواحف', value: 'نحو 2,000 نوع' },
    { label: 'البرمائيات', value: 'نحو 1,000 نوع أو أكثر' },
    { label: 'أسماك المياه العذبة', value: 'أكثر من 3,000 نوع' },
    { label: 'الحشرات', value: 'عشرات الآلاف، والعدد الكامل غير معروف' },
];

const continentStats = [
    { label: 'عدد السكان', value: 'أكثر من 1.5 مليار نسمة سنة 2024، نحو 18.7% من سكان العالم، ومتوقع أن يصلوا إلى 2.5 مليار سنة 2050' },
    { label: 'العمر الوسيط', value: '19.0 سنة سنة 2023: أفريقيا أصغر قارات العالم سنًا' },
    { label: 'الشباب', value: 'نحو 70% من سكان أفريقيا جنوب الصحراء تحت سن الثلاثين' },
    { label: 'الناتج المحلي الإجمالي', value: 'نحو 2.97 تريليون دولار بالأسعار الجارية سنة 2024، منها نحو 2.02 تريليون لأفريقيا جنوب الصحراء' },
    { label: 'اللغات', value: 'نحو ثلث لغات العالم: تقدرها اليونسكو بين 1,500 و3,000 لغة، وسجلّ إثنولوج 2,193 لغة حية سنة 2025؛ يتسع الفرق حسب التمييز بين اللغة واللهجة، وتُصنف في أسر لغوية كبرى منها النيجر-كونغو والأفروآسيوية' },
    { label: 'الجماعات العرقية', value: 'عدة آلاف من المجتمعات والجماعات العرقية المختلفة' },
    { label: 'المساحة', value: 'نحو 30.07 مليون كيلومتر مربع، أي 20.2% من يابسة العالم' },
];
const continentStatSources = [
    { label: 'UNECA - Africa population crosses 1.5 billion (2024)', href: 'https://akmh.uneca.org/node/1835' },
    { label: 'UN World Population Prospects 2024 - median age (2023)', href: 'https://population.un.org/dataportal/data/indicators/67/locations/903,935,908,904,905,909/start/2023/end/2023/table/pivotbylocation' },
    { label: 'UNECA policy brief - 70% of sub-Saharan Africa under 30', href: 'https://knowledgehub-sro-na.uneca.org/wp-content/uploads/2025/06/Policy-brief-on-Demographic-dividend-and-migration-in-Africa-challenges-and-policy-options-En.pdf' },
    { label: 'IMF World Economic Outlook - Africa GDP (2024)', href: 'https://www.imf.org/external/datamapper/NGDPD@WEO/AFQ' },
    { label: 'UNESCO - languages in Africa (2025): a third of world languages, est. 1,500-3,000', href: 'https://www.unesco.org/en/articles/unesco-and-promotion-languages-africa-cultural-diversity-and-multilingualism' },
    { label: 'Our World in Data / Ethnologue - living languages in Africa: 2,193 (2025)', href: 'https://ourworldindata.org/grapher/living-languages?country=&tab=table' },
    { label: 'Britannica - Africa: people', href: 'https://kids.britannica.com/kids/assembly/view/219559' },
    { label: 'UNECA - Africa land area 30,065,000 km2 (2024)', href: 'https://archive.uneca.org/archive2/eca-events/sites/default/files/resources/documents/acs/un-ggm/tenth-meeting_2024/en_overarching_geospatial_information_governance_for_africa.pdf' },
];

function Overview() {
    const child = useChildMode();
    return <>
        <BigFiveStrip />
        {!child && <Group label="فيديو" heading="نبذة عن الموسوعة">
            {FILM.src
                ? <FilmPlayer />
                : <Callout title="نبذة عن الموسوعة قيد المراجعة" tone="warning">النبذة قيد المراجعة قبل النشر، وتظهر هنا بعد اعتمادها من صاحب الموسوعة.</Callout>}
        </Group>}
        <Callout title="ما المقصود بالشمول هنا" tone="warning">قائمة فيها كل نوع حرفيًا غير ممكنة: الحشرات وحدها عشرات الآلاف من الأنواع، ويُكتشف منها الجديد كل سنة. هذا التصنيف يغطي كل المجموعات الكبرى دون استثناء، ويذكر لكل رتبة فصائلها وأشهر أنواعها. الأرقام تقديرات تقريبية وتختلف حسب المصدر وحسب هل تحسب مدغشقر.</Callout>
        <Group label="الحجم التقريبي" heading="كم نوع في أفريقيا">
            <Facts items={scale} />
        </Group>
        <Group label="القارة في أرقام موثقة" heading="سكان القارة واقتصادها وتنوعها">
            <Facts items={continentStats} />
            <p className="fauna-refs"><strong>المصادر: </strong>{continentStatSources.map((r, i) => <React.Fragment key={r.href}>{i > 0 && '، '}<TextLink href={r.href}><bdi dir="ltr">{r.label}</bdi></TextLink></React.Fragment>)}</p>
        </Group>
        <Group label="كيف تقرأ الصفحات" heading="ترتيب التصنيف">
            <Paragraph>كل صفحة تتبع الترتيب العلمي: الصنف ثم الرتبة ثم الفصيلة ثم الأنواع. الأسماء اللاتينية بين قوسين مضبوطة بالحرف، والأسماء العربية هي الشائعة أو الأقرب للشائعة، وبعضها ليس له اسم عربي متفق عليه.</Paragraph>
        </Group>
    </>;
}


const groups = [
    { id: 'all', label: 'الكل' },
    { id: 'mammals', label: 'الثدييات' },
    { id: 'birds', label: 'الطيور' },
    { id: 'reptiles', label: 'الزواحف' },
    { id: 'amphibians', label: 'البرمائيات' },
    { id: 'fish', label: 'الأسماك' },
    { id: 'invertebrates', label: 'اللافقاريات' },
];
const OVERVIEW_LATS = new Set(['Giraffa', 'Goliathus', 'Dorylus', 'Glossina', 'Harpactirinae', 'Madoqua', 'Chrysochloridae', 'Macroscelidea', 'Mormyridae', 'Cichlidae', 'Solifugae', 'Scarabaeinae']);
const dangerLabels = ['خطر معتاد منخفض', 'خطر منخفض', 'خطر متوسط', 'خطر عالٍ', 'شديد الخطورة'];
const wlLabel = (k: string) => k === 'M' ? 'مدغشقر وجزر المحيط الهندي' : regionInfo[k]?.ar;
const regionInfo: Record<string, { ar: string; color: string }> = {
    N: { ar: 'شمال أفريقيا', color: '#d9ab52' },
    W: { ar: 'غرب أفريقيا', color: '#c0603b' },
    C: { ar: 'وسط أفريقيا', color: '#2e6a46' },
    E: { ar: 'شرق أفريقيا', color: '#d98a2b' },
    S: { ar: 'جنوب أفريقيا', color: '#7d8f3c' },
    M: { ar: 'مدغشقر', color: '#9c4f5a' },
};
const iucnLabels: Record<string, string> = { CR: 'حرج الانقراض', EN: 'مهدد بالانقراض', VU: 'معرض للخطر', NT: 'قريب من التهديد', LC: 'أقل اهتمامًا', DD: 'بيانات غير كافية', EW: 'منقرض في البرية', EX: 'منقرض' };
const wikiUrl = (w: string) => 'https://en.wikipedia.org/wiki/' + encodeURIComponent(w).replace(/%3A/g, ':').replace(/%2C/g, ',').replace(/%28/g, '(').replace(/%29/g, ')');

function AnimalCard({ a }: { a: Animal }) {
    return <RecommendationCard number={a.n} title={a.ar} eyebrow={groups.find(x => x.id === a.g)?.label}
        photos={[{ src: a.photo, alt: `${a.ar}، ${a.en}`, fit: a.fit || 'cover', background: a.fit === 'contain' ? '#f5f1e6' : undefined }]}
        photoCredit={`صورة: ${a.artist}، ${a.lic}${a.picSpecies ? ' · النوع المصوَّر: ' + a.picSpecies : ''}${(a as { cap?: string }).cap ? ' · ' + (a as { cap?: string }).cap : ''}`}
        links={[{ label: 'مصدر الصورة', href: (a as { src?: string }).src || ('https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(a.file.replace(/ /g, '_'))) }, { label: 'المرجع العلمي', href: wikiUrl(a.wiki) }, ...(a.hunt ? [{ label: 'فيديو صيد فعلي (سنة نشر الفيديو ' + a.hunt.y + ') — ' + a.hunt.c, href: 'https://www.youtube.com/watch?v=' + a.hunt.v }] : [])]}>
        <p className="fauna-lat"><bdi dir="ltr">{a.en}</bdi><br /><bdi dir="ltr" style={{ whiteSpace: 'nowrap' }}><em>{a.lat}</em></bdi></p>
        {OVERVIEW_LATS.has(a.lat) && <p className="fauna-hz"><b>بطاقة نظرة عامة: </b>هذه ليست نوعًا واحدًا، بل تعريف بمجموعة أعلى من النوع (جنس أو فصيلة أو رتبة أو دون فصيلة) كما يظهر في الاسم العلمي أعلاه، ولا تُقرأ كبطاقة نوع.</p>}
        {(a as { nodg?: number }).nodg ? ((a as { hz?: string }).hz ? <p className="fauna-hz"><b>الخطر على الإنسان: </b>{(a as { hz?: string }).hz}</p> : null) : <div className="fauna-danger" data-level={a.dg}><span className="fauna-dots" aria-hidden="true">{[0, 1, 2, 3].map(i => <i key={i} className={i < a.dg ? 'on' : ''} />)}</span>{dangerLabels[a.dg]}</div>}
        <div className="fauna-status"><span className="fauna-iucn" data-s={a.iucn || 'NA'}>{a.iucn ? <>IUCN <bdi dir="ltr">{a.iucn}</bdi> · {iucnLabels[a.iucn] || a.iucn}</> : 'IUCN: غير متوفر في المرجع'}</span>{a.cites ? <span className="fauna-cites">CITES <bdi dir="ltr">{a.cites}</bdi></span> : (a as { v?: number }).v === 1 ? <span className="fauna-cites">CITES: لا إدراج وجدته في الملاحق</span> : null}</div>
        <div className="fauna-regs">{a.codes.toUpperCase().split('').map(c => <span key={c} style={{ background: regionInfo[c]?.color }}>{wlLabel(c)}</span>)}</div>
        <Facts items={[{ label: 'الانتشار', value: a.reg }, { label: 'البيئة', value: a.hab }, { label: 'الحجم', value: a.size }, { label: 'الغذاء', value: a.diet }]} />
        <Paragraph>{a.note}</Paragraph>
        <p className="fauna-hz"><b>الصيد والأسر</b>{a.legal && a.legal.length ? a.legal.map((l, i) => <span key={i}>{i ? ' · ' : ' — '}<b>{l.c}</b>: {l.t} (<a href={l.src} target="_blank" rel="noreferrer">النص المنشور</a>)</span>) : ' — لم أقرأ نصًا يثبت صيد هذا الحيوان أو أسره في بلد بعينه.'}</p>
        {(a as { srcv?: number }).srcv === 2 && <p className="fauna-refs">مصادر هذه البطاقة: الانتشار من القائمة العالمية لطيور IOC (الإصدار 15.2)، والاسم العربي من عنوان مقالة النوع في ويكيبيديا العربية (مصدر تحريري مفتوح؛ الاسم اللاتيني هو المعتمد في التعريف بالنوع)، ومعلومة الغذاء من مقالة النوع في ويكيبيديا الإنجليزية، وحالة IUCN من صندوق معلومات مقالة ويكيبيديا الإنجليزية بتقييمها المؤرخ هناك، وإدراج النوع في ملاحق CITES مذكور في البطاقة حيث تحققت منه من قائمة الملاحق، ويظهر «غير متحقق» حيث لم يُتحقق منه، {(a as { src?: string }).src ? 'والصورة من ملاحظة مراجَعة على iNaturalist مطابقة لاسم النوع (رابط مصدر الصورة أعلاه).' : 'والصورة من صفحة ملفها في ويكيميديا كومنز.'}</p>}
        {(a as { srcv?: number }).srcv === 3 && <p className="fauna-refs">مصادر هذه البطاقة: الانتشار والبيئة والحجم والغذاء من مقالة النوع في ويكيبيديا الإنجليزية حيث وُجد نص صريح، وما لم يوجد موثق للنوع مذكور كذلك في الحقل نفسه، والاسم العربي تحريري، وحالة IUCN من صندوق معلومات مقالة ويكيبيديا الإنجليزية حيث وُجد تقييم، وإدراج النوع في ملاحق CITES مذكور في البطاقة حيث تحققت منه من قائمة الملاحق، ويظهر «غير متحقق» حيث لم يُتحقق منه، والصورة من صفحة ملفها في ويكيميديا كومنز بترخيصها واسم مصورها.</p>}
        {(a as { srcv?: number }).srcv !== 2 && (a as { srcv?: number }).srcv !== 3 && (a as { v?: number }).v === 1 && <p className="fauna-refs">مصادر هذه البطاقة: حالة IUCN من صفحة التقييم العالمي للنوع في القائمة الحمراء، وملحق CITES من ملاحق CITES السارية من 5 مارس 2026 {!(a as { cites?: string }).cites && '(وإن لم يظهر ملحق فمعناه أنني لم أجد إدراجًا في بحثي لا أنه تأكيد رسمي بعدم الإدراج)، '}والانتشار والبيئة والحجم والغذاء من ويكيبيديا الإنجليزية وصفحة IUCN، والصورة من صفحة ملفها في كومنز.{(a as { arw?: number }).arw === 1 && ' الاسم العربي مأخوذ من عنوان مقالة النوع في ويكيبيديا العربية، وهو مصدر تحريري مفتوح لم أطابقه بمرجع تصنيفي معتمد؛ الاسم اللاتيني هو المعتمد في التعريف بالنوع.'}</p>}
        {a.n >= 250 && (a as { v?: number }).v !== 1 && <p className="fauna-refs">تنبيه: الانتشار والبيئة والحجم والغذاء في هذه البطاقة ملخص عام لم يُدقَّق بعد على مصدر لكل نوع، واسم الصورة وترخيصها وحالة IUCN من ويكيبيديا وكومنز.</p>}
        <AnatomySection a={a} />
    </RecommendationCard>;
}

function Gallery() {
    const loaded = useAnimals();
    const animals = loaded ?? [];
    const [g, setG] = React.useState('all');
    const [q, setQ] = React.useState('');
    const qq = q.trim().toLowerCase();
    const list = animals.filter(a => (g === 'all' || a.g === g) && (!qq || [a.ar, a.en, a.lat, a.hab, a.reg, a.note, a.diet].join(' ').toLowerCase().includes(qq)));
    return <Group label={loaded ? `${animals.length} بطاقة: ${animals.filter(x => !OVERVIEW_LATS.has(x.lat)).length} بطاقة تحمل اسمًا علميًا مميزًا (ليست عدد أنواع مقبولة، والعدد مؤقت) + ${animals.filter(x => OVERVIEW_LATS.has(x.lat)).length} بطاقة نظرة عامة، والرقم على كل بطاقة معرّف داخلي ثابت وليس عدد البطاقات` : 'جارٍ تحميل البطاقات…'} heading="بطاقات تعريف الحيوانات">
        <Paragraph>بطاقة لكل حيوان: صورة، الاسم بالعربية والإنجليزية واللاتينية، درجة الخطر على الإنسان، مناطق الانتشار، البيئة، الحجم، الغذاء، ومرجع علمي. في البطاقات التي لا تحمل سطر «مصادر هذه البطاقة» حالة IUCN وملحق CITES منقولة من صندوق المعلومات في ويكيبيديا وقد تتأخر عن آخر تحديث رسمي، وغيابها يعني أن المرجع لم يذكرها. أما البطاقات التي تحمل ذلك السطر فقد قُرئت حالتها على المصدر الرسمي. الدفعات التالية تضيف أنواعًا أخرى.</Paragraph>
        <AnatomyCoverage />
        <input className="fauna-search" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="ابحث باسم الحيوان أو بيئته أو الاسم الإنجليزي أو اللاتيني" aria-label="بحث في الحيوانات" />
        <div className="fauna-filter" role="group" aria-label="تصفية حسب المجموعة">
            {groups.map(x => <button type="button" key={x.id} className="fauna-chip" aria-pressed={g === x.id} onClick={() => setG(x.id)}>{x.label}<span>{x.id === 'all' ? animals.length : animals.filter(a => a.g === x.id).length}</span></button>)}
        </div>
        {list.length === 0 && <Paragraph>لا توجد نتائج. جرّب كلمة أخرى.</Paragraph>}
        <RecommendationGrid>{list.map(a => <AnimalCard key={a.n} a={a} />)}</RecommendationGrid>
    </Group>;
}

const fmtLat = (v: number) => `${Math.abs(v).toFixed(1)}° ${v >= 0 ? 'شمالًا' : 'جنوبًا'}`;
const fmtLon = (v: number) => `${Math.abs(v).toFixed(1)}° ${v >= 0 ? 'شرقًا' : 'غربًا'}`;
const lines = [
    { lat: 23.44, label: 'مدار السرطان 23.4° شمالًا' },
    { lat: 0, label: 'خط الاستواء 0°' },
    { lat: -23.44, label: 'مدار الجدي 23.4° جنوبًا' },
];

const shortName: Record<string, string> = { CAF: 'أفريقيا الوسطى', COG: 'الكونغو', COD: 'الكونغو الديمقراطية', BFA: 'بوركينا', ESH: 'الصحراء الغربية' };


function CountryCredit({ iso }: { iso: string }) {
    const p = countryPhotos[iso];
    if (!p) return null;
    return <Caption>{p.what}. تصوير: {p.credit} · {p.lic} · <TextLink href={'https://commons.wikimedia.org/wiki/File:' + p.file}>صفحة الصورة</TextLink></Caption>;
}
function CountryGallery() {
    const order = Object.keys(regionInfo);
    return <Group label={`${countries.filter(c => countryPhotos[c.iso]).length} دولة وإقليم`} heading="صور الدول">
        <Paragraph>صورة واحدة لكل دولة، من معلم أو منظر أو مدينة تعرّف بها، وكلها بترخيص حر (CC أو ملكية عامة) مع اسم المصور. اختيار الصورة تمثيلي لا يلخص البلد. وصف كل صورة من كتابتنا. والعدد في عنوان هذا القسم يعدّ الدول التي لها صورة هنا فقط، لا دول القارة ولا صفوف جدول الصيد.</Paragraph>
        <Paragraph>جدول حالة الحظر في صفحة الصيد يغطي الدول الأعضاء في الأمم المتحدة في أفريقيا، وعددها {STATUS_ROW_COUNT} دولة. ولا صف فيه لأرض الصومال ولا للصحراء الغربية: وضعهما محل نزاع، فلم أضع لأحدهما صفًا مستقلًا ولم أضمه إلى صف دولة أخرى. وأقرب ما كتبته عنهما هو قسم الصومال وقسم المغرب في صفحة الصيد، وهما وصف لنصوص الصومال والمغرب، ولم أقرأ لأرض الصومال ولا للصحراء الغربية نصًا خاصًا بهما. فغيابهما من ذلك الجدول ليس حكمًا بأن الصيد فيهما محلّل أو محرّم.</Paragraph>
        {order.map(r => <div key={r} className="fauna-order">
            <Heading sub={countries.filter(c => c.reg === r && countryPhotos[c.iso]).length + " دولة"}>{regionInfo[r].ar}</Heading>
            <div className="cp-grid">{countries.filter(c => c.reg === r && countryPhotos[c.iso]).map(c => <figure className="cp-fig" key={c.iso}>
                <img src={countryPhotos[c.iso].src} alt={c.ar + '، ' + countryPhotos[c.iso].what} loading="lazy" />
                <figcaption><b>{c.ar}</b><span>{countryPhotos[c.iso].what}</span><small>{countryPhotos[c.iso].credit} · {countryPhotos[c.iso].lic} · <TextLink href={'https://commons.wikimedia.org/wiki/File:' + countryPhotos[c.iso].file}>المصدر</TextLink></small></figcaption>
            </figure>)}</div>
        </div>)}
    </Group>;
}

function MapView() {
    const animals = useAnimals() ?? [];
    const [region, setRegion] = React.useState<string>('all');
    const [iso, setIso] = React.useState<string | null>(null);
    const sel = countries.find(c => c.iso === iso);
    const inRegion = (c: { reg: string }) => region === 'all' || c.reg === region;
    const regAnimals = animals.filter(a => region !== 'all' && a.codes.toUpperCase().includes(region));
    const x = (lon: number) => (lon + 20) * 10, y = (lat: number) => (38 - lat) * 10;
    return <Group label={`${countries.length} دولة وجزيرة مدغشقر`} heading="خريطة أفريقيا">
        <Paragraph>اضغط على أي دولة لترى عاصمتها وإحداثياتها وحدودها. اختر منطقة لتظهر الحيوانات التي تعيش فيها. التقسيم الإقليمي هنا حسب تقسيم الأمم المتحدة الجغرافي مع إفراد مدغشقر، والحدود من بيانات Natural Earth.</Paragraph>
        <Paragraph>جدول حالة الحظر في صفحة الصيد يغطي الدول الأعضاء في الأمم المتحدة في أفريقيا، وعددها {STATUS_ROW_COUNT} دولة. ولا صف فيه لأرض الصومال ولا للصحراء الغربية: وضعهما محل نزاع، فلم أضع لأحدهما صفًا مستقلًا ولم أضمه إلى صف دولة أخرى. وأقرب ما كتبته عنهما هو قسم الصومال وقسم المغرب في صفحة الصيد، وهما وصف لنصوص الصومال والمغرب، ولم أقرأ لأرض الصومال ولا للصحراء الغربية نصًا خاصًا بهما. فغيابهما من ذلك الجدول ليس حكمًا بأن الصيد فيهما محلّل أو محرّم.</Paragraph>
        <div className="fauna-filter" role="group" aria-label="المنطقة">
            <button type="button" className="fauna-chip" aria-pressed={region === 'all'} onClick={() => { setRegion('all'); setIso(null); }}>كل القارة</button>
            {Object.entries(regionInfo).map(([k, v]) => <button type="button" key={k} className="fauna-chip" aria-pressed={region === k} onClick={() => { setRegion(k); setIso(null); }}><i className="fauna-swatch" style={{ background: v.color }} />{v.ar}</button>)}
        </div>
        <div className="fauna-map-wrap">
            <svg className="fauna-map" viewBox="0 0 750 740" role="img" aria-label="خريطة أفريقيا بالدول وخطوط العرض" dir="ltr">
                <rect width="750" height="740" fill="#f1e2c4" />
                {[-30, -20, -10, 10, 20, 30].map(l => <line key={l} x1="0" x2="750" y1={y(l)} y2={y(l)} className="fauna-grid" />)}
                {[-10, 10, 20, 30, 40, 50].map(l => <line key={l} y1="0" y2="740" x1={x(l)} x2={x(l)} className="fauna-grid" />)}
                <line y1="0" y2="740" x1={x(0)} x2={x(0)} className="fauna-prime" />
                {lines.map(l => <g key={l.lat}><line x1="0" x2="750" y1={y(l.lat)} y2={y(l.lat)} className="fauna-trop" /><text x="742" y={y(l.lat) - 5} textAnchor="end" className="fauna-maplabel">{l.label}</text></g>)}
                {[-30, -20, -10, 10, 20, 30].map(l => <text key={'t' + l} x="6" y={y(l) - 3} className="fauna-tick">{Math.abs(l)}°{l > 0 ? 'N' : 'S'}</text>)}
                {[-10, 10, 20, 30, 40, 50].map(l => <text key={'g' + l} x={x(l) + 3} y="730" className="fauna-tick">{Math.abs(l)}°{l > 0 ? 'E' : 'W'}</text>)}
                <text x={x(0) + 3} y="12" className="fauna-tick">0° غرينتش</text>
                {countries.map(c => <path key={c.iso} d={c.d} className={'fauna-country' + (iso === c.iso ? ' is-on' : '')} style={{ fill: regionInfo[c.reg].color, opacity: inRegion(c) ? 1 : 0.22 }} onClick={() => setIso(c.iso)} tabIndex={0} role="button" aria-label={c.ar} onKeyDown={e => { if (e.key === 'Enter') setIso(c.iso); }} />)}
                {countries.filter(c => inRegion(c) && (c.b[2] - c.b[0]) * (c.b[3] - c.b[1]) > 40).map(c => <text key={'l' + c.iso} x={c.c[0]} y={c.c[1]} className="fauna-clabel" textAnchor="middle" dir="rtl">{shortName[c.iso] || c.ar}</text>)}
            </svg>
        </div>
        {sel ? <div className="fauna-order">
            <Heading sub={sel.en}>{sel.ar}</Heading>
            {countryPhotos[sel.iso] && <img className="cp-one" src={countryPhotos[sel.iso].src} alt={sel.ar + '، ' + countryPhotos[sel.iso].what} loading="lazy" />}
            <CountryCredit iso={sel.iso} />
            <Facts items={[
                { label: 'المنطقة', value: regionInfo[sel.reg].ar },
                { label: 'العاصمة', value: sel.cap },
                { label: 'خطوط العرض', value: `من ${fmtLat(sel.b[1])} إلى ${fmtLat(sel.b[3])}` },
                { label: 'خطوط الطول', value: `من ${fmtLon(sel.b[0])} إلى ${fmtLon(sel.b[2])}` },
                { label: 'الحيوانات في هذه الدولة', value: 'يُضاف الربط بالدول في الدفعات التالية' },
            ]} />
        </div> : <Callout title="اختر دولة">اضغط على أي دولة في الخريطة لتظهر تفاصيلها هنا.</Callout>}
        {region !== 'all' && <div className="fauna-order">
            <Heading sub={`${regAnimals.length} حيوانًا`}>{wlLabel(region)}</Heading>
            <p className="fauna-names">{regAnimals.map(a => a.ar).join('، ')}</p>
            <Paragraph>الدول: {countries.filter(c => c.reg === region).map(c => c.ar).join('، ')}.</Paragraph>
        </div>}
        <Caption>بيانات الحدود: Natural Earth (ملكية عامة). الإحداثيات تقريبية من حدود الرسم المبسطة، ومدارا السرطان والجدي عند 23.44 درجة.</Caption>
    </Group>;
}


function Refs({ items }: { items: { label: string; href: string }[] }) {
    return <p className="fauna-refs"><strong>المراجع: </strong>{items.map((r, i) => <React.Fragment key={r.href}>{i > 0 && '، '}<TextLink href={r.href}><bdi dir="ltr">{r.label}</bdi></TextLink></React.Fragment>)}</p>;
}
function EntryList({ items }: { items: Entry[] }) {
    return <>{items.map(e => <div className="fauna-order" key={e.en}>
        <Heading sub={e.when ? `${e.en} · ${e.when}` : e.en}>{e.ar}</Heading>
        {portraits[e.en] && <figure className="fauna-portrait"><img src={portraits[e.en].img} alt={`${e.ar}، ${e.en}`} loading="lazy" /><figcaption>{portraits[e.en].note}. صورة: {portraits[e.en].credit}. <TextLink href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(portraits[e.en].file.replace(/ /g, '_'))}>صفحة الملف</TextLink></figcaption></figure>}
        {naturePhotos[e.en] && <figure className="fauna-portrait cp-nat"><img src={naturePhotos[e.en].img} alt={e.ar + (naturePhotos[e.en].note ? '، ' + naturePhotos[e.en].note : '')} loading="lazy" /><figcaption>{naturePhotos[e.en].note ? naturePhotos[e.en].note + '. ' : ''}صورة: {naturePhotos[e.en].credit}. <TextLink href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(naturePhotos[e.en].file)}>صفحة الملف</TextLink></figcaption></figure>}
        <Paragraph>{e.body}</Paragraph>
        <p className="fauna-refs"><TextLink href={e.ref}>المرجع: <bdi dir="ltr">{e.refLabel ?? e.en}</bdi>{e.refLabel ? '' : ' (ويكيبيديا)'}</TextLink></p>
        {e.refs && e.refs.length > 0 && <p className="fauna-refs">{e.refs.map((r, i) => <span key={i}>{i > 0 && ' · '}<TextLink href={r.href}>{r.label}</TextLink></span>)}</p>}
    </div>)}</>;
}
function Peoples() {
    return <Group label="لغات وشعوب" heading="الشعوب واللغات">
        <Paragraph>{peopleIntro}</Paragraph>
        <Refs items={peopleRefs} />
        <Heading sub="Documented portraits">صور موثقة لأشخاص من جماعات مختلفة</Heading>
        <div className="cp-grid">{peoplesPhotos.map(p => <figure className="cp-fig" key={p.file}>
            <img src={p.img} alt={p.note} loading="lazy" />
            <figcaption><span>{p.note}</span><small>صورة: {p.credit} · <TextLink href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file)}>المصدر</TextLink></small></figcaption>
        </figure>)}</div>
        <Caption>كل صورة تخص الشخص أو العمل الموثق في وصفها المنشور، وليست «مظهرًا نمطيًا» يعمم على أي جماعة.</Caption>
        <EntryList items={peoples} />
        <Paragraph>{ethnicNote}</Paragraph>
        {ethnicGroups.map(g => <Group key={g.family} label={g.items.length + ' جماعة'} heading={'عائلة ' + g.family}><EntryList items={g.items} /></Group>)}
        <Callout title="ملاحظة منهجية" tone="warning">هذه أمثلة من مئات الجماعات وليست قائمة كاملة. تصنيف الجماعات العرقية موضع نقاش بين الباحثين، والأرقام تقديرية.</Callout>
        <SectionPhotos k="peoples" />
        <SectionPhotos k="culture" />
    </Group>;
}
function Civs() {
    return <Group label="من النيل إلى زيمبابوي" heading="الحضارات والممالك">
        <Paragraph>أمثلة بارزة مرتبة تقريبًا حسب القدم. التواريخ تقريبية وتختلف بين المراجع.</Paragraph>
        <Heading sub="Sites, documents and artifacts">صور من ست حضارات: مواقع ووثيقة وقطعة أصلية</Heading>
        <div className="cp-grid">{civPhotos.map(p => <figure className="cp-fig" key={p.file}>
            <img src={p.img} alt={p.note} loading="lazy" />
            <figcaption><span>{p.note}</span><small>صورة: {p.credit} · <TextLink href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file)}>المصدر</TextLink></small></figcaption>
        </figure>)}</div>
        <Caption>ست صور مخصصة لست من الحضارات المذكورة: مواقع أثرية مصورة حديثًا، ووثيقة تاريخية (أطلس 1375)، وقطعة برونزية أصلية محفوظة بمتحف. لا تغطي بقية الحضارات في القائمة بعد.</Caption>
        <EntryList items={civs} />
        <SectionPhotos k="origins" />
        <SectionPhotos k="regional" />
    </Group>;
}
function Religions() {
    return <Group label="أديان القارة" heading="الأديان">
        <Paragraph>{relIntro}</Paragraph>
        <Heading sub="Churches, mosques and sacred sites">صور: كنائس ومساجد ومواقع مقدسة</Heading>
        <div className="cp-grid">{relPhotos.map(p => <figure className="cp-fig" key={p.file}>
            <img src={p.img} alt={p.note} loading="lazy" />
            <figcaption><span>{p.note}</span><small>صورة: {p.credit} · <TextLink href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file)}>المصدر</TextLink></small></figcaption>
        </figure>)}</div>
        <Caption>خمس صور لمواقع قائمة يزورها الناس اليوم: كنيستان (إثيوبيا ومصر)، ومسجدان (مالي وتونس)، وموقع مقدس لديانة تقليدية (نيجيريا). ليست تغطية لكل ديانات القارة ومواقعها.</Caption>
        <EntryList items={rels} />
        <SectionPhotos k="religions" />
    </Group>;
}


function Hunting() {
    return <Group label="سفاري الصيد المرخّص" heading="الصيد والسفاري">
        <Callout title="نطاق هذا القسم" tone="warning">{H.huntIntro}</Callout>
        <Paragraph>{H.huntNote}</Paragraph>
        <Heading sub="Safari and equipment photos">صور من السفاري والعتاد</Heading>
        <div className="cp-grid">{huntPhotos.map(p => <figure className="cp-fig" key={p.file}>
            <img src={p.img} alt={p.note} loading="lazy" />
            <figcaption><span>{p.note}</span><small>صورة: {p.credit} · <TextLink href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file)}>المصدر</TextLink></small></figcaption>
        </figure>)}</div>
        <Caption>الصور لمناظر ومركبات ومخيمات وأدوات فقط، بلا صور لحيوانات مصطادة، وكلها بترخيص حر مع اسم المصور.</Caption>
        <HuntMedia />
        <Heading sub="Big Five">الخمسة الكبار</Heading>
        <Paragraph>{H.big5}</Paragraph>
        <Refs items={[H.big5Ref, H.cites]} />
        {H.countries.map(c => <div className="fauna-order" key={c.en}>
            <Heading sub={c.en}>{c.ar}</Heading>
            <ul className="fauna-sp">{c.points.map((p, i) => <li key={i}>{p}</li>)}</ul>
            <Refs items={c.refs} />
        </div>)}
        <HuntLegal />
        <Heading sub="Minimum calibres">الحد الأدنى للأعيرة</Heading>
        <ul className="fauna-sp">{H.calibers.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Callout title="تنبيه على المصدر" tone="warning">{H.caliberNote}</Callout>
        <Refs items={H.caliberRefs} />
        <Heading sub="Firearms and import permits">{H.firearmTitle}</Heading>
        {H.firearmRules.map(r => <div className="fauna-order" key={r.en}>
            <Heading sub={r.en}>{r.ar}</Heading>
            <Paragraph>{r.body}</Paragraph>
            <Refs items={r.refs} />
        </div>)}
        <Callout title="عن المصادر" tone="warning">{H.firearmNote}</Callout>
        <Heading sub="CITES and trophy export">{citesTitle}</Heading>
        <ul className="fauna-sp">{citesPoints.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Refs items={citesRefs} />
        <Heading sub="Famous safari areas">أشهر مناطق السفاري</Heading>
        {H.areas.map(a => <div className="fauna-order" key={a.en}>
            <Heading sub={a.en}>{a.ar}</Heading>
            <Paragraph>{a.body}</Paragraph>
            <p className="fauna-refs"><TextLink href={a.ref}>المرجع (ويكيبيديا)</TextLink></p>
        </div>)}
        <Heading sub="Debate">الجدل حول الصيد</Heading>
        <ul className="fauna-sp">{H.debate.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Refs items={[H.debateRef]} />
        <SectionPhotos k="safari" />
        <SectionPhotos k="huntmeth" />
    </Group>;
}


function Waters() {
    return <Group label="أنهار وبحيرات وبحار" heading="المسطحات المائية">
        <Paragraph>أرقام الأطوال والمساحات من مقدمات المقالات المذكورة، وقد تختلف بين المراجع حسب طريقة القياس.</Paragraph>
        <Heading sub="Rivers">الأنهار</Heading><EntryList items={rivers} />
        <Heading sub="Lakes and the Rift">البحيرات والصدع</Heading><EntryList items={lakes} />
        <Heading sub="Famous waterfalls">أشهر الشلالات</Heading><EntryList items={waterfalls} />
        <Heading sub="Seas and oceans">البحار والمحيطات</Heading><EntryList items={seas} />
        <SectionPhotos k="waters" />
    </Group>;
}
function Habitats() {
    return <Group label="تنوع البيئات" heading="البيئات الأفريقية">
        <Paragraph>{habIntro}</Paragraph>
        <EntryList items={habitats} />
        <SectionPhotos k="habitats" />
    </Group>;
}
function Geography() {
    return <Group label="تضاريس ومناخ وأقاليم وسواحل وجزر" heading="جغرافيا أفريقيا">
        <Paragraph>{geoIntro}</Paragraph>
        <ThematicMaps />
        <Heading sub="Terrain">التضاريس</Heading><EntryList items={terrain} />
        <Heading sub="Climate">المناخ</Heading><EntryList items={climate} />
        <Heading sub="Climate now">حالة المناخ في أفريقيا 2025</Heading><Paragraph>{climateNowIntro}</Paragraph><EntryList items={climateNow} />
        <Heading sub="UNESCO World Heritage">مواقع التراث العالمي في الدول الأفريقية</Heading><Paragraph>{whIntro}</Paragraph>
        <div className="hl-wrap"><table className="hl-table"><thead><tr><th>الدولة</th><th>عدد المواقع</th></tr></thead><tbody>{whRows.map(r => <tr key={r[1]}><td>{r[0]} <bdi dir="ltr">({r[1]})</bdi></td><td>{r[2]}</td></tr>)}</tbody></table></div>
        <p className="fauna-refs"><a href={whListSrc} target="_blank" rel="noreferrer">قائمة التراث العالمي (UNESCO)</a> · <a href={whSrc + 'tz'} target="_blank" rel="noreferrer">مثال: صفحة دولة طرف (تنزانيا)</a></p>
        <Heading sub="Regions">الأقاليم</Heading><EntryList items={geoRegions} />
        <Heading sub="Rivers and lakes">الأنهار والبحيرات</Heading>
        <Paragraph>أطوال الأنهار ومساحات البحيرات والبحار والشلالات بالتفصيل في قسم <a href="#/waters">المسطحات المائية</a>، والخلافات حول مياه الأنهار المشتركة وسد النهضة في قسم <a href="#/rivers">صراعات الأنهار</a>.</Paragraph>
        <Heading sub="Coasts">السواحل</Heading><EntryList items={coasts} />
        <Paragraph>المضايق الكبرى مثل باب المندب وجبل طارق وقناة السويس ودورها في التجارة في قسم <a href="#/transport">الممرات والسكك والمنظمات</a>.</Paragraph>
        <Heading sub="Islands">الجزر</Heading><EntryList items={islands} />
        <Paragraph>صور وحدود كل دولة وجزيرة في قسمَي <a href="#/countries">صور الدول</a> و<a href="#/map">الخريطة</a>.</Paragraph>
        <Callout title="أطلس الدول">لكل دولة بطاقة مستقلة في <a href="#/atlas">أطلس الدول</a>: خريطتها بحدودها وعاصمتها موسومة عليها، والعلم والاستقلال والعملة واللغات والحاكم ونظام الحكم والدخل القومي والحيوان الوطني.</Callout>
        <p className="fauna-refs">{geoRefs.map((r, i) => <span key={i}>{i > 0 && ' · '}<TextLink href={r.href}>{r.label}</TextLink></span>)}</p>
        <SectionPhotos k="geo" />
        <SectionPhotos k="climate" />
    </Group>;
}
function PlantList({ items }: { items: Plant[] }) {
    return <>{items.map(e => <div className="fauna-order" key={e.en}>
        <Heading sub={e.when ? `${e.en} · ${e.when}` : e.en}>{e.ar}</Heading>
        {naturePhotos[e.en] && <figure className="fauna-portrait cp-nat"><img src={naturePhotos[e.en].img} alt={e.ar + (naturePhotos[e.en].note ? '، ' + naturePhotos[e.en].note : '')} loading="lazy" /><figcaption>{naturePhotos[e.en].note ? naturePhotos[e.en].note + '. ' : ''}صورة: {naturePhotos[e.en].credit}.{naturePhotos[e.en].file ? <> <TextLink href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(naturePhotos[e.en].file)}>صفحة الملف</TextLink></> : null}</figcaption></figure>}
        <Paragraph>{e.body}</Paragraph>
        <p className="fauna-refs">{e.refs.map((r, i) => <span key={i}>{i > 0 && ' · '}<TextLink href={r.url}>{r.label}</TextLink></span>)}</p>
    </div>)}</>;
}
function PlantsPage() {
    return <Group label="نباتات ومحاصيل وأراضٍ خصبة" heading="النباتات والزراعة">
        <Paragraph>{plantsIntro}</Paragraph>
        <Callout title="تنبيه على المراجعة" tone="warning">{plantsNote}</Callout>
        <Heading sub="Wild and iconic plants">نباتات وأشجار بارزة</Heading><PlantList items={wildPlants} />
        <Heading sub="Crops">محاصيل أساسية</Heading><PlantList items={crops} />
        <Heading sub="Fertile lands">من أخصب الأراضي</Heading><PlantList items={fertileLands} />
        <Callout title="ملاحظة منهجية" tone="warning">{fertileNote}</Callout>
        <SectionPhotos k="plants" />
    </Group>;
}

function LanguagesPage() {
    return <Group label="ثلث لغات العالم" heading="لغات أفريقيا">
        <Paragraph>{langIntro}</Paragraph>
        <Callout title="تنبيه على الأرقام" tone="warning">{langNote}</Callout>
        <Heading sub="Language families">الأسر اللغوية الكبرى</Heading>
        {langFamilies.map(e => <div className="fauna-order" key={e.ar}>
            <Heading sub={e.en}>{e.ar}</Heading>
            <Paragraph>{e.body}</Paragraph>
            <p className="fauna-refs">{e.refs.map((r, i) => <span key={i}>{i > 0 && ' · '}<TextLink href={r.url}>{r.label}</TextLink></span>)}</p>
        </div>)}
        <Heading sub="Calendars and timekeeping">تقويمات وأنظمة الزمن</Heading>
        <Paragraph>{calendarsIntro}</Paragraph><EntryList items={calendars} />
        <Heading sub="Major languages">لغات كبرى</Heading>
        {langMajor.map(e => <div className="fauna-order" key={e.ar}>
            <Heading sub={e.en}>{e.ar}</Heading>
            <Paragraph>{e.body}</Paragraph>
            <p className="fauna-refs">{e.refs.map((r, i) => <span key={i}>{i > 0 && ' · '}<TextLink href={r.url}>{r.label}</TextLink></span>)}</p>
        </div>)}
        <Heading sub="Official, working and widely spoken languages by country">اللغات الرسمية ولغات العمل والشائعة حسب الدولة</Heading>
        <Callout title="منهجية القراءة" tone="warning">{langOfficialNote}</Callout>
        {langOfficial.map(e => <div className="fauna-order" key={e.ar}>
            <Heading sub={e.en}>{e.ar}</Heading>
            <Paragraph><b>الرسمية: </b>{e.official}</Paragraph>
            {e.working && <Paragraph><b>لغة العمل: </b>{e.working}</Paragraph>}
            {e.widely && <Paragraph><b>الشائعة: </b>{e.widely}</Paragraph>}
            <p className="fauna-refs">{e.refs.map((r, i) => <span key={i}>{i > 0 && ' · '}<TextLink href={r.url}>{r.label}</TextLink></span>)}</p>
        </div>)}
        <Heading sub="Education, endangerment and scripts">التعليم والخطر والكتابة</Heading>
        {langRows.map(s => <Row key={s.title} title={s.title}><Paragraph>{s.body}</Paragraph></Row>)}
        <Refs items={langSources} />
        <LangVoices />
        <SectionPhotos k="lang" />
    </Group>;
}

function EconStatCard({ e }: { e: import('./economy').EconCountry }) {
    return <div className="fauna-order">
        <Heading sub={e.en}>{e.ar}</Heading>
        <Paragraph><b>الزراعة: </b>{e.agr.value}٪ من العاملين ({e.agr.year})</Paragraph>
        <Paragraph><b>الصناعة: </b>{e.ind.value}٪ من العاملين ({e.ind.year})</Paragraph>
        <Paragraph><b>الخدمات: </b>{e.srv.value}٪ من العاملين ({e.srv.year})</Paragraph>
        <Paragraph><b>البطالة: </b>{e.uem.value}٪ من القوى العاملة ({e.uem.year})</Paragraph>
    </div>;
}

function DebtStatCard({ e }: { e: import('./economy').DebtCountry }) {
    return <div className="fauna-order">
        <Heading sub={e.en}>{e.ar}</Heading>
        <Paragraph><b>رصيد الدين الخارجي الكلي: </b>{e.usd.value} مليار دولار ({e.usd.year})</Paragraph>
        <Paragraph><b>نسبته إلى الدخل القومي: </b>{e.gni.value}٪ ({e.gni.year})</Paragraph>
    </div>;
}

function IssuesPage() {
    return <Group label="هوية ولغة ومواطنة، غير الحروب" heading="قضايا قومية وإثنية">
        <Paragraph>{issuesIntro}</Paragraph>
        <Callout title="كيف نقرأ هذه البطاقات" tone="warning">{issuesNote}</Callout>
        {issueCards.map(c => <div className="fauna-order" key={c.title}>
            <Heading sub={c.where + ' · ' + c.when}>{c.title}</Heading>
            <Paragraph>{c.body}</Paragraph>
            <Paragraph><strong>تنبيه على المصدر: </strong>{c.caveat}</Paragraph>
            <Refs items={[c.ref, ...(c.extraRefs || [])]} />
        </div>)}
    </Group>;
}

function SafetyPage() {
    return <Group label="إرشاد منظمة الصحة العالمية والأمم المتحدة والصليب الأحمر" heading="السلامة والإسعاف الميداني">
        <Paragraph>{safetyIntro}</Paragraph>
        <Callout title="تنبيه" tone="warning">{safetyNote}</Callout>
        <Heading sub="Snakebite: the scale">لدغات الثعابين: حجم المشكلة</Heading>
        <ul className="fauna-sp">{snakeScale.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Heading sub="Snakebite: what to do">لدغة الثعبان: ماذا تفعل</Heading>
        <ul className="fauna-sp">{snakeDo.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Heading sub="Snakebite: never do this">لدغة الثعبان: ممنوعات قاتلة</Heading>
        <ul className="fauna-sp">{snakeDont.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Refs items={snakeRefs} />
        <Heading sub="Scorpion stings">لسعات العقارب</Heading>
        <ul className="fauna-sp">{scorpion.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Refs items={scorpionRefs} />
        <Heading sub="Mammal bites and rabies">عضات الحيوانات وداء الكَلَب</Heading>
        <ul className="fauna-sp">{mammalBites.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Refs items={mammalRefs} />
        <Heading sub="Heat illness">الحر: الإنهاك وضربة الحر</Heading>
        {heat.map(h => <div className="fauna-order" key={h.title}>
            <Heading sub={h.title === 'ضربة الحر (طارئ قاتل)' ? 'Heatstroke - emergency' : 'Heat exhaustion'}>{h.title}</Heading>
            <Paragraph><strong>العلامات: </strong>{h.signs}</Paragraph>
            <Paragraph><strong>التصرف: </strong>{h.act}</Paragraph>
        </div>)}
        <Paragraph>{heatNote}</Paragraph>
        <Refs items={heatRefs} />
        <Heading sub="Heat: field detail (CDC Yellow Book 2026)">الحر: تفاصيل ميدانية من الكتاب الأصفر</Heading>
        <ul className="fauna-sp">{heatCdc.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Refs items={heatCdcRefs} />
        <Heading sub="Diarrhoea and dehydration">الإسهال والجفاف</Heading>
        {diarrhoea.map(d => <div className="fauna-order" key={d.title}>
            <Heading sub="">{d.title}</Heading>
            <Paragraph><strong>العلامات: </strong>{d.signs}</Paragraph>
            <Paragraph><strong>التصرف: </strong>{d.act}</Paragraph>
        </div>)}
        <Paragraph>{diarrhoeaNote}</Paragraph>
        <Refs items={diarrhoeaRefs} />
        <Heading sub="Drowning and water rescue">الغرق والإنقاذ من الماء</Heading>
        {drowning.map(d => <div className="fauna-order" key={d.title}>
            <Heading sub="">{d.title}</Heading>
            <Paragraph><strong>العلامات: </strong>{d.signs}</Paragraph>
            <Paragraph><strong>التصرف: </strong>{d.act}</Paragraph>
        </div>)}
        <Paragraph>{drowningNote}</Paragraph>
        <Refs items={drowningRefs} />
        <Heading sub="Road safety">السلامة على الطرق</Heading>
        {roadSafety.map(d => <div className="fauna-order" key={d.title}>
            <Heading sub="">{d.title}</Heading>
            <Paragraph><strong>الخطر: </strong>{d.signs}</Paragraph>
            <Paragraph><strong>التصرف: </strong>{d.act}</Paragraph>
        </div>)}
        <Paragraph>{roadSafetyNote}</Paragraph>
        <Refs items={roadSafetyRefs} />
        <Heading sub="First aid kit">شنطة الإسعاف الميدانية</Heading>
        <ul className="fauna-sp">{kit.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Refs items={kitRefs} />
    </Group>;
}

function CurrenciesPage() {
    return <Group label={`${curGroups.reduce((n, g) => n + g.rows.length, 0)} دولة برموز ISO 4217`} heading="العملات الأفريقية">
        <Paragraph>{curIntro}</Paragraph>
        <Callout title="أسعار الصرف" tone="warning">{curNote}</Callout>
        {curGroups.map(g => <div className="fauna-order" key={g.label}>
            <Heading sub={`${g.rows.length} دولة`}>{g.label}</Heading>
            <ul className="fauna-sp">{g.rows.map(r => <li key={r.iso}>
                <strong>{r.ar}: </strong>{r.cur} (<bdi dir="ltr">{r.code}</bdi>){r.note ? ' — ' + r.note : ''}
            </li>)}</ul>
        </div>)}
        <Heading sub="Fixed exchange rate arrangements">الربط الثابت بالعملات الأجنبية</Heading>
        {pegs.map(p => <div className="fauna-order" key={p.title}>
            <Heading sub="Peg">{p.title}</Heading>
            <Paragraph>{p.body}</Paragraph>
            <Refs items={p.refs} />
        </div>)}
        <Heading sub="Sources">مصادر عامة</Heading>
        <Refs items={curSources} />
    </Group>;
}

function TrekPage() {
    return <Group label="مهارات الماء والاتجاه والمخيم" heading="رحلات المشي والتخييم">
        <Paragraph>{trekIntro}</Paragraph>
        <Callout title="قبل أي مسار" tone="warning">{trekNote}</Callout>
        <Heading sub="Water treatment">الماء: التنقية في البرية</Heading>
        <ul className="fauna-sp">{water.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Refs items={waterRefs} />
        <Heading sub="Navigation without tools">الاتجاه بلا أجهزة</Heading>
        <ul className="fauna-sp">{navigate.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Refs items={navigateRefs} />
        <Heading sub="Camp discipline">نظام المخيم</Heading>
        <ul className="fauna-sp">{camp.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Refs items={campRefs} />
        <Heading sub="Altitude">الارتفاع: التأقلم وداء الجبال</Heading>
        <ul className="fauna-sp">{altitude.map((p, i) => <li key={i}>{p}</li>)}</ul>
        <Refs items={altitudeRefs} />
        <Heading sub="Wild food rule">قاعدة نباتات البرية</Heading>
        <Paragraph>{eatNote}</Paragraph>
        <Heading sub="Famous trails">مسارات شهيرة</Heading>
        {trails.map(t => <div className="fauna-order" key={t.ar}>
            <Heading sub={t.where}>{t.ar}</Heading>
            <Paragraph>{t.body}</Paragraph>
            <p className="fauna-refs"><TextLink href={t.ref}>{t.refLabel || 'المرجع (ويكيبيديا)'}</TextLink></p>
            {t.refs && t.refs.length > 0 && <p className="fauna-refs">{t.refs.map((r, i) => <React.Fragment key={i}>{i > 0 ? ' · ' : ''}<TextLink href={r.href}>{r.label}</TextLink></React.Fragment>)}</p>}
        </div>)}
        <Paragraph>{trailsNote}</Paragraph>
        <Heading sub="Permits and camping rules">{permitsTitle}</Heading>
        {permits.map(r => <div className="fauna-order" key={r.en}>
            <Heading sub={r.en}>{r.ar}</Heading>
            <Paragraph>{r.body}</Paragraph>
            {r.phone && <Paragraph>هاتف مكتب المتنزه: <bdi dir="ltr">{r.phone}</bdi></Paragraph>}
            {r.statusNote && <Callout title="حالة الرسوم" tone="warning">{r.statusNote}{r.statusLink && <> <NavLink to={r.statusLink.to}>{r.statusLink.label}</NavLink></>}</Callout>}
            <Refs items={r.refs} />
        </div>)}
        <Callout title="عن المصادر" tone="warning">{permitsNote}</Callout>
    </Group>;
}

function SeasonsPage() {
    return <Group label="أمطار وصيد شهرًا بشهر" heading="تقويم المواسم">
        <Paragraph>{seasonsIntro}</Paragraph>
        <Callout title="تقريبي لا توقع" tone="warning">{seasonsNote}</Callout>
        <Heading sub="Rainy seasons by region">مواسم الأمطار بالإقليم</Heading>
        {rains.map(r => <div className="fauna-order" key={r.en}>
            <Heading sub={r.en}>{r.ar}</Heading>
            <Paragraph><strong>{r.months}. </strong>{r.body}</Paragraph>
        </div>)}
        <Refs items={rainsRefs} />
        <Heading sub="Month by month">شهر بشهر</Heading>
        <div className="hl-wrap"><table className="hl-table"><thead><tr><th>الشهر</th><th>الشمال المتوسطي</th><th>الساحل وغرب الداخل</th><th>ساحل خليج غينيا</th><th>شرق أفريقيا</th><th>الجنوب</th></tr></thead><tbody>{monthMap.map(r => <tr key={r.m}><td>{r.m}</td><td>{r.n}</td><td>{r.sahel}</td><td>{r.gulf}</td><td>{r.east}</td><td>{r.south}</td></tr>)}</tbody></table></div>
        <Paragraph>{monthMapNote}</Paragraph>
        <Heading sub="Hunting seasons">مواسم الصيد</Heading>
        {huntSeasons.map(h => <div className="fauna-order" key={h.en}>
            <Heading sub={h.en}>{h.ar}</Heading>
            <Paragraph><strong>الموسم: {h.season}. </strong>{h.body}</Paragraph>
            <Refs items={h.refs} />
        </div>)}
        <Paragraph>{huntSeasonsNote}</Paragraph>
    </Group>;
}

function VisasPage() {
    return <Group label="جواز سفر مصري عادي" heading="التأشيرات والأمان">
        <Paragraph>{visaIntro}</Paragraph>
        <Callout title="تنبيه" tone="warning">{visaNote}</Callout>
        {visaCountries.map(c => <div className="fauna-order" key={c.en}>
            <Heading sub={c.en}>{c.ar}</Heading>
            <Heading sub="Entry">الدخول</Heading>
            <ul className="fauna-sp">{c.entry.map((p, i) => <li key={i}>{p}</li>)}</ul>
            <Heading sub="Security">الأمان</Heading>
            <ul className="fauna-sp">{c.security.map((p, i) => <li key={i}>{p}</li>)}</ul>
            <Refs items={c.refs} />
        </div>)}
    </Group>;
}

function CostsPage() {
    const tbl = (rows: { park: string; a: string; b: string }[], h: string[]) => <div className="hl-wrap"><table className="hl-table"><thead><tr><th>المتنزه</th><th>{h[0]}</th><th>{h[1]}</th></tr></thead><tbody>{rows.map(r => <tr key={r.park}><td>{r.park}</td><td>{r.a}</td><td>{r.b}</td></tr>)}</tbody></table></div>;
    return <Group label="رسوم دخول المتنزهات بالدولار للبالغ في اليوم" heading="تكاليف تقريبية">
        <Paragraph>{costIntro}</Paragraph>
        <Callout title="تنبيه" tone="warning">{costNote}</Callout>
        <Heading sub="Kenya (KWS, Oct 2025)">كينيا</Heading>
        <Callout title="حالة جدول كينيا" tone="warning">{kenyaStatus}</Callout>
        {tbl(kenya, ['مواطن أفريقي', 'غير مقيم'])}
        <Paragraph>{kenyaNote}</Paragraph>
        <Heading sub="Kenya: camping fees per adult per night (KWS Oct 2025)">كينيا: رسوم المخيمات للبالغ في الليلة</Heading>
        {tbl(kenyaCamp, ['مواطن أفريقي', 'غير مقيم'])}
        <Paragraph>{kenyaCampNote}</Paragraph>
        <Heading sub="Kenya: activities and experiences (KWS Oct 2025, USD)">كينيا: الأنشطة والتجارب (بالدولار)</Heading>
        {tbl(kenyaAct, ['بالدولار', '—'])}
        <Paragraph>{kenyaActNote}</Paragraph>
        <Heading sub="Zambia (2025)">زامبيا</Heading>
        {tbl(zambia, ['—', 'زائر دولي'])}
        <Paragraph>{zambiaNote}</Paragraph>
        <Heading sub="Uganda (UWA, Jul 2024 to Jun 2026)">أوغندا</Heading>
        {tbl(uganda, ['بقية أفريقيا', 'أجنبي غير مقيم'])}
        <Paragraph>{ugandaNote}</Paragraph>
        <Heading sub="South Africa (SANParks, 1 Nov 2026 to 31 Oct 2027, in rand)">جنوب أفريقيا</Heading>
        {tbl(southAfrica, ['مواطنو سادك (راند)', 'كل الجنسيات الأخرى (راند)'])}
        <Paragraph>{southAfricaNote}</Paragraph>
        <Heading sub="Namibia (GN 115 of 2026, in Namibian dollars)">ناميبيا</Heading>
        {tbl(namibia, ['مواطنو سادك (N$)', 'بقية الأجانب (N$)'])}
        <Paragraph>{namibiaNote}</Paragraph>
        <Heading sub="Tanzania (TANAPA tariff 2023/24, USD, non-East-African)">تنزانيا</Heading>
        {tbl(tanzania, ['موسم الذروة', 'الموسم المنخفض'])}
        <Paragraph>{tanzaniaNote}</Paragraph>
        <Heading sub="Zimbabwe (ZimParks 2026 tariff, USD)">زيمبابوي</Heading>
        {tbl(zimbabwe, ['مواطنو سادك', 'زائر دولي'])}
        <Paragraph>{zimbabweNote}</Paragraph>
        <Heading sub="Rwanda (RDB, mountain gorilla permit, USD)">رواندا</Heading>
        <Paragraph>{rwandaNote}</Paragraph>
        <Heading sub="Nyungwe National Park 2025/26 (USD per adult per night)">رواندا: رسوم دخول نيونغوي</Heading>
        {tbl(rwandaPark, ['مواطن أفريقي (خارج شرق أفريقيا)', 'زائر دولي'])}
        <Paragraph>{rwandaParkNote}</Paragraph>
        <Heading sub="Akagera National Park 2026 (USD per person)">رواندا: حديقة أكاجيرا 2026</Heading>
        {tbl(akagera, ['مواطن أفريقي خارج شرق أفريقيا', 'زائر دولي'])}
        <Paragraph>{akageraNote}</Paragraph>
        <Heading sub="General travel costs: museums, fuel, rail (Kenya)">تكاليف عامة: متاحف ووقود وقطار</Heading>
        {generalCosts.map(c => <div className="fauna-order" key={c.en}>
            <Heading sub={c.when ? `${c.en} · ${c.when}` : c.en}>{c.ar}</Heading>
            <Paragraph>{c.body}</Paragraph>
            <Refs items={[{ label: c.refLabel || c.en, href: c.ref }, ...(c.refs || [])]} />
        </div>)}
        <Callout title="عن هذه الأرقام" tone="warning">{generalCostsNote}</Callout>
        <Refs items={costRefs} />
    </Group>;
}

function ClimatePage() {
    return <Group label="تنوع بالأمطار أكثر منه بالحرارة" heading="المناخ الإقليمي">
        <Paragraph>{climateIntro}</Paragraph>
        <Callout title="كيف نقرأ هذه البطاقات" tone="warning">{climateNote}</Callout>
        {climateCards.map(c => <div className="fauna-order" key={c.title}>
            <Heading sub={c.where + ' · ' + c.when}>{c.title}</Heading>
            <Paragraph>{c.body}</Paragraph>
            <Paragraph><strong>تنبيه على المصدر: </strong>{c.caveat}</Paragraph>
            <Refs items={[c.ref]} />
        </div>)}
    </Group>;
}

function ConsumptionPage() {
    return <Group label="مقياس وسنة وراء كل رقم" heading="المنتجات الأكثر استهلاكًا">
        <Paragraph>{consIntro}</Paragraph>
        <Callout title="منهجية الأرقام" tone="warning">{consNote}</Callout>
        {consCards.map(c => <div className="fauna-order" key={c.title}>
            <Heading sub={c.year}>{c.title}</Heading>
            <Paragraph><strong>المقياس: </strong>{c.metric}</Paragraph>
            <Paragraph>{c.body}</Paragraph>
            <Refs items={[c.ref]} />
        </div>)}
        <Refs items={consSources} />
    </Group>;
}

function EconomyPage() {
    return <Group label="نصف العاملين في الزراعة جنوب الصحراء" heading="الاقتصاد والعمل">
        <Paragraph>{econIntro}</Paragraph>
        <Callout title="منهجية الأرقام" tone="warning">{econNote}</Callout>
        <Heading sub="Sub-Saharan Africa aggregate">بيانات أفريقيا جنوب الصحراء</Heading>
        <EconStatCard e={econSSA} />
        <Heading sub={`Top ${econCountries.length} by population (World Bank, 2024)`}>{`أكبر ${econCountries.length} دولة سكانًا (ترتيب 2024، البنك الدولي)`}</Heading>
        {econCountries.map(e => <EconStatCard key={e.en} e={e} />)}
        <Heading sub="External debt stocks (World Bank IDS, 2025)">ديون الدول: رصيد الدين الخارجي الكلي (2025، البنك الدولي)</Heading>
        <Paragraph>{debtIntro}</Paragraph>
        <Callout title="تنبيه منهجي" tone="warning">{debtNote}</Callout>
        {debtCountries.map(e => <DebtStatCard key={e.en} e={e} />)}
        <Refs items={debtSources} />

        {econRows.map(s => <Row key={s.title} title={s.title}><Paragraph>{s.body}</Paragraph></Row>)}
        <Refs items={econSources} />
        <SectionPhotos k="economy" />
        <SectionPhotos k="resources" />
    </Group>;
}

function EduStatCard({ e }: { e: import('./education').EduCountry }) {
    return <div className="fauna-order">
        <Heading sub={e.en}>{e.ar}</Heading>
        {e.lit && <Paragraph><b>محو أمية البالغين: </b>{e.lit.value}٪ ({e.lit.year})</Paragraph>}
        {e.prm && <Paragraph><b>الالتحاق بالابتدائية: </b>{e.prm.value}٪ إجمالي ({e.prm.year})</Paragraph>}
        {e.sec && <Paragraph><b>الالتحاق بالثانوية: </b>{e.sec.value}٪ إجمالي ({e.sec.year})</Paragraph>}
        {e.ter && <Paragraph><b>الالتحاق بالجامعية: </b>{e.ter.value}٪ إجمالي ({e.ter.year})</Paragraph>}
        {e.xpd && <Paragraph><b>الإنفاق الحكومي على التعليم: </b>{e.xpd.value}٪ من الناتج المحلي ({e.xpd.year})</Paragraph>}
    </div>;
}

function EduCompCard({ e }: { e: import('./education').EduComp }) {
    return <div className="fauna-order">
        <Heading sub={e.en}>{e.ar}</Heading>
        <Paragraph><b>إتمام الابتدائية: </b>{e.prm ? e.prm.value + '٪ (' + e.prm.year + ')' : 'غير متاح'}</Paragraph>
        <Paragraph><b>إتمام المرحلة الدنيا من الثانوي: </b>{e.lo ? e.lo.value + '٪ (' + e.lo.year + ')' : 'غير متاح'}</Paragraph>
        <Paragraph><b>إتمام العليا الثانوية: </b>{e.up ? e.up.value + '٪ (' + e.up.year + ')' : 'غير متاح'}</Paragraph>
        <Paragraph><b>التخرج من أول درجة جامعية: </b>{e.ter ? e.ter.value + '٪ (' + e.ter.year + ')' : 'غير متاح'}</Paragraph>
    </div>;
}

function EducationPage() {
    return <Group label={`${eduSSA.lit.value}٪ من البالغين يجيدون القراءة جنوب الصحراء`} heading="التعليم">
        <Paragraph>{eduIntro}</Paragraph>
        <Callout title="منهجية الأرقام" tone="warning">{eduNote}</Callout>
        <Heading sub="Sub-Saharan Africa aggregate">بيانات أفريقيا جنوب الصحراء</Heading>
        <EduStatCard e={eduSSA} />
        <Heading sub={`Top ${eduCountries.length} by population (World Bank, 2024)`}>{`أكبر ${eduCountries.length} دولة سكانًا (ترتيب 2024، البنك الدولي)`}</Heading>
        {eduCountries.map(e => <EduStatCard key={e.en} e={e} />)}
        <Heading sub="Reading the numbers">قراءة في الأرقام</Heading>
        <Heading sub="Gross completion ratios (UIS via World Bank)">معدلات الإتمام الإجمالية: الابتدائية والثانوية بمرحلتيها والتخرج الجامعي</Heading>
        <Paragraph>{compIntro}</Paragraph>
        <Callout title="تنبيه منهجي" tone="warning">{compNote}</Callout>
        {eduComp.map(e => <EduCompCard key={e.en} e={e} />)}
        <Heading sub="Reading the numbers">قراءة في الأرقام</Heading>        <Heading sub="Reading the numbers">قراءة في الأرقام</Heading>
        {eduRows.map(s => <Row key={s.title} title={s.title}><Paragraph>{s.body}</Paragraph></Row>)}
        <Refs items={eduSources} />
        <SectionPhotos k="education" />
    </Group>;
}

function EgyptPage() {
    return <Group label="قسم خاص" heading="الحضارة المصرية">
        <EgyptAnthem />
        <Paragraph>{egyptIntro}</Paragraph>
        <Heading sub="Maps across the ages, each with its date and scope">خرائط مصر عبر العصور</Heading>
        <EgyptEras />
        <EgyptGovernorates />
        <Heading sub="Rulers from Muhammad Ali to el-Sisi">حكام مصر من محمد علي إلى السيسي</Heading>
        <EgyptRulers />
        <Heading sub="Famous rulers across the ages">أشهر من حكم مصر عبر العصور</Heading>
        <EgyptAncientRulersList />
        <Refs items={egyptRefs} />
        {egyptGroups.map(g => <Group key={g.heading} label={g.items.length + ' موضوعات'} heading={g.heading}>
            {g.items.map(e => <div className="fauna-order" key={e.en}>
                <Heading sub={g.sub}>{e.ar}</Heading>
                {egyptPhotos[e.en] && <figure className="fauna-portrait cp-nat"><img src={egyptPhotos[e.en].img} alt={e.ar} loading="lazy" /><figcaption>{egyptPhotos[e.en].note ? egyptPhotos[e.en].note + '. ' : ''}صورة: {egyptPhotos[e.en].credit}.{egyptPhotos[e.en].file ? <> <TextLink href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(egyptPhotos[e.en].file)}>صفحة الملف</TextLink></> : null}</figcaption></figure>}
                <Paragraph><Mixed text={e.body} /></Paragraph>
            </div>)}
        </Group>)}
        <ReligionsSection />
        <DamiettaSection />
        <SectionPhotos k="egypt" />
    </Group>;
}
function MedicinePage() {
    return <Group label="استخدام تقليدي ودليل علمي وتنبيهات سلامة" heading="الطب التقليدي">
        <Paragraph>{medIntro}</Paragraph>
        <Callout title="ليست نصيحة طبية" tone="warning">{medNote}</Callout>
        <Heading sub="Medicinal plants: tradition vs evidence">{`نباتات طبية بارزة (${meds.length} نبتة)`}</Heading>
        {meds.map(e => <div className="fauna-order" key={e.ar}>
            <Heading sub={e.lat}>{e.ar}</Heading>
            <Paragraph><strong>الاستخدام التقليدي: </strong>{e.trad}</Paragraph>
            <Paragraph><strong>الدليل العلمي: </strong>{e.evid}</Paragraph>
            <Paragraph><strong>تنبيه: </strong>{e.caution}</Paragraph>
            <p className="fauna-refs">{e.refs.map((r, i) => <span key={i}>{i > 0 && ' · '}<TextLink href={r.url}>{r.label}</TextLink></span>)}</p>
        </div>)}
        <Heading sub="Safety and regulation">السلامة والتنظيم</Heading>
        {medSafety.map(s => <Row key={s.title} title={s.title}><Paragraph>{s.body}</Paragraph></Row>)}
        <Refs items={medSources} />
        <SectionPhotos k="diseases" />
        <SectionPhotos k="medicine" />
    </Group>;
}


function DiseasesPage() {
    return <Group label="الأسباب والنواقل والوقاية والعلاج ومضادات السموم" heading="الأمراض والسموم">
        <Callout title="للتثقيف العام فقط" tone="warning">{diseasesIntro}</Callout>
        <Paragraph>{diseasesNote}</Paragraph>
        {diseases.map(d => <div className="fauna-order" key={d.title}>
            <Heading>{d.title}</Heading>
            {d.blocks.map(b => <Paragraph key={b.label}><strong>{b.label}: </strong>{b.text}</Paragraph>)}
            <p className="fauna-refs"><TextLink href={d.source.url}>{d.source.label}</TextLink>{d.source2 && <>؛ <TextLink href={d.source2.url}>{d.source2.label}</TextLink></>}{d.more?.map(m => <span key={m.url}>؛ <TextLink href={m.url}>{m.label}</TextLink></span>)}</p>
        </div>)}
        <SectionPhotos k="diseases" />
    </Group>;
}

function BeliefsPage() {
    return <Group label="شعوب ومناطق وسياق تاريخي، لا تعميم على القارة" heading="المعتقدات التقليدية والعرافة والطقوس">
        <Paragraph>{beliefsIntro}</Paragraph>
        <Callout title="كيف نقرأ هذا القسم" tone="warning">{beliefsNote}</Callout>
        {beliefs.map(b => <div className="fauna-order" key={b.en}>
            <Heading sub={b.en}>{b.title}</Heading>
            <Paragraph><strong>المنطقة: </strong>{b.where}</Paragraph>
            {b.blocks.map(x => <Paragraph key={x.label}><strong>{x.label}: </strong>{x.text}</Paragraph>)}
            <p className="fauna-refs">{b.refs.map((r, i) => <span key={i}>{i > 0 && ' · '}<TextLink href={r.url}>{r.label}</TextLink></span>)}</p>
        </div>)}
    </Group>;
}

const mapImg: Record<string, string> = { map1913, map1914, berlin1884, loc1914 };
function RiverConflicts() {
    return <Group label="المياه المشتركة" heading="صراعات الأنهار بين المنبع والمصب">
        <Paragraph>{riversIntro}</Paragraph>
        <Callout title="تنبيه على التحديث والحياد" tone="warning">{riversNote}</Callout>
        <Refs items={riverLinks} />
        <Heading sub="Grand Ethiopian Renaissance Dam">سد النهضة الإثيوبي والنيل</Heading>
        {gerdFacts.map(f => <Paragraph key={f}>{f}</Paragraph>)}
        {sides.map(s => <div className="fauna-order" key={s.en}>
            <Heading sub={s.en}>{s.who}</Heading>
            {s.points.map(p => <Paragraph key={p}>{p}</Paragraph>)}
            <p className="fauna-refs"><strong>المصادر: </strong>{s.src.map((r, i) => <React.Fragment key={r.href}>{i > 0 && '، '}<TextLink href={r.href}><bdi dir="ltr">{r.label}</bdi></TextLink></React.Fragment>)}</p>
        </div>)}
        <Heading sub="Timeline">أهم المحطات</Heading>
        {timeline.map(t => <Paragraph key={t.when}><strong>{t.when}: </strong>{t.text}</Paragraph>)}
        <Heading sub="Analysis and scenarios">مستقبل العلاقات: تحليلات وسيناريوهات</Heading>
        <Callout title="هذا تحليل وليس تنبؤًا" tone="warning">ما يلي ملخص لسيناريوهات نشرتها مراكز بحثية. هي احتمالات يناقشها خبراء، لا وقائع ولا وعودًا ولا رأيًا لهذا الموقع. كل سيناريو منسوب لمصدره.</Callout>
        {scenarios.map(s => <div className="fauna-order" key={s.t}>
            <Heading>{s.t}</Heading>
            <Paragraph>{s.body}</Paragraph>
            <p className="fauna-refs"><TextLink href={s.src.href}>المصدر: <bdi dir="ltr">{s.src.label}</bdi></TextLink></p>
        </div>)}
        <Heading sub="Other basins">أحواض أخرى: تعاون وتوتر</Heading>
        <EntryList items={basins} />
        <SectionPhotos k="rivers" />
    </Group>;
}
function RouteMap() {
    const x = (lon: number) => (lon + 20) * 10, y = (lat: number) => (38 - lat) * 10;
    const col = (id: string) => routeKeys.find(k => k.id === id)!.color;
    return <div>
        <div className="fauna-map-wrap">
            <svg className="fauna-map" viewBox="0 0 750 740" role="img" aria-label="خريطة تخطيطية لطرق تجارة الرقيق من أفريقيا" dir="ltr">
                <rect width="750" height="740" fill="#0a2a1c" />
                {countries.map(c => <path key={c.iso} d={c.d} style={{ fill: '#3b4a38', stroke: '#fbf0d6', strokeWidth: 0.6, opacity: 0.9 }} />)}
                {routes.map((r, i) => <g key={i}>
                    <polyline points={r.pts.map(p => x(p[0]) + ',' + y(p[1])).join(' ')} fill="none" stroke={col(r.id)} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="10 6" />
                    <circle cx={x(r.pts[0][0])} cy={y(r.pts[0][1])} r="6" fill={col(r.id)} />
                    <circle cx={x(r.pts[r.pts.length - 1][0])} cy={y(r.pts[r.pts.length - 1][1])} r="7" fill={col(r.id)} stroke="#fffaf0" strokeWidth="2" />
                    <text x={x(r.pts[0][0])} y={y(r.pts[0][1]) - 10} textAnchor="middle" className="fauna-clabel" dir="rtl">{r.from}</text>
                    {r.end && <text x={Math.min(Math.max(x(r.pts[r.pts.length - 1][0]), 60), 690)} y={y(r.pts[r.pts.length - 1][1]) + (r.pts[r.pts.length - 1][1] > 0 ? -12 : 18)} textAnchor="middle" className="fauna-clabel" dir="rtl">{r.end}</text>}
                </g>)}
            </svg>
        </div>
        <div className="colmap-legend">{routeKeys.map(k => <span className="colmap-key" key={k.id}><i style={{ background: k.color }} />{k.ar}</span>)}</div>
        <Caption>خريطة تخطيطية: الخطوط تُبيّن الاتجاهات العامة للطرق لا مساراتها الدقيقة، ومواقع المدن تقريبية. حدود الدول الحالية من Natural Earth (ملكية عامة).</Caption>
    </div>;
}
function Slavery() {
    return <Group label="تاريخ الاستعباد والمقاومة والإلغاء" heading="عصر الرق في أفريقيا">
        <Paragraph>{slaveryIntro}</Paragraph>
        <Callout title="تنبيه على الدقة والحياد" tone="warning">{slaveryNote}</Callout>
        <Refs items={slaveryRefs} />
        <Heading sub="Documents, sites and artifacts">صور: وثيقة تاريخية ومواقع وأدوات أصلية</Heading>
        <div className="cp-grid">{slaveryPhotos.map(p => <figure className="cp-fig" key={p.file}>
            <img src={p.img} alt={p.note} loading="lazy" />
            <figcaption><span>{p.note}</span><small>صورة: {p.credit} · <TextLink href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file)}>المصدر</TextLink></small></figcaption>
        </figure>)}</div>
        <Caption>الأولى وثيقة تخطيطية تاريخية، والأخيرة أدوات أصلية محفوظة؛ والثلاث الباقية صور حديثة لمواقع مرتبطة بالتجارة، وليست أي منها صورًا لأشخاص مستعبدين.</Caption>
        <Facts items={slaveryFacts} />
        <Heading sub="Trade routes">خريطة طرق التجارة</Heading>
        <RouteMap />
        <Heading sub="Routes and regions">الاتجاهات الثلاثة وأسواقها</Heading>
        <EntryList items={regionsS} />
        <Heading sub="Timeline">خط زمني بالتواريخ</Heading>
        {timelineS.map(t => <Paragraph key={t.when + t.text}><strong>{t.when}: </strong>{t.text} <TextLink href={t.src.href}><bdi dir="ltr">{t.src.label}</bdi></TextLink></Paragraph>)}
        <Heading sub="Revolts and resistance">الثورات والمقاومة</Heading>
        <EntryList items={resist} />
        <Heading sub="Abolition">الإلغاء</Heading>
        <EntryList items={abolition} />
        <Heading sub="First and last">أول دولة وآخر دولة: يعتمد على التعريف</Heading>
        <Callout title="لماذا لا توجد إجابة واحدة" tone="warning">{firstLastNote}</Callout>
        {firstLast.map(x => <Paragraph key={x.head}><strong>{x.head}: </strong>{x.body} <span className="fl-src">المصادر: <bdi dir="ltr">{x.srcs.map((s, i) => <span key={s.href}>{i > 0 ? ' · ' : ''}<TextLink href={s.href}>{s.label}</TextLink></span>)}</bdi></span></Paragraph>)}
        <SectionPhotos k="slavery" />
    </Group>;
}

function Transport() {
    return <Group label="ممرات وسكك ومنظمات" heading="المضايق والموانئ والسكك والمنظمات">
        <Paragraph>{trIntro}</Paragraph>
        <Callout title="تنبيه على الدقة" tone="warning">{trNote}</Callout>
        <Refs items={trRefs} />
        <Heading sub="Straits and sea lanes">المضايق والممرات البحرية</Heading>
        <EntryList items={straits} />
        <Heading sub="Ports">موانئ</Heading>
        <EntryList items={ports} />
        <Heading sub="Railways">السكك الحديدية</Heading>
        <Callout title="كيف صُنّفت الخطوط" tone="warning">{railNote}</Callout>
        {rails.map(r => <div key={r.e.en}><p className="fauna-label">{r.kind}</p><EntryList items={[r.e]} /></div>)}
        <Heading sub="Airports">مطارات</Heading>
        <Paragraph>{airIntro}</Paragraph>
        {airRows.map(r => <div className="fauna-order" key={r.en}><Heading sub={r.en}>{r.ar}</Heading><Paragraph>{r.body}</Paragraph><Refs items={[r.ref]} /></div>)}
        <Heading sub="Organizations">المنظمات الأفريقية</Heading>
        <EntryList items={orgs} />
        <Heading sub="Driving across borders">السفر بالسيارة عبر الحدود</Heading>
        {road.map(r => <div className="fauna-order" key={r.en}><Heading sub={r.en}>{r.ar}</Heading><Paragraph>{r.body}</Paragraph><Refs items={r.refs} /></div>)}
        <Callout title="عن المصادر" tone="warning">{roadNote}</Callout>
        <SectionPhotos k="transport" />
    </Group>;
}

function Conflicts() {
    return <Group label="حروب وصراعات القارة" heading="بؤر الصراع والحروب">
        <Paragraph>{conflictsIntro}</Paragraph>
        <Callout title="تنبيه على التحديث" tone="warning">{conflictsNote}</Callout>
        <Refs items={conflictRefs} />
        <Heading sub="Documented images">صور موثقة من مواقع مرتبطة بالصراعات</Heading>
        <div className="cp-grid">{conflictPhotos.map(p => <figure className="cp-fig" key={p.file}>
            <img src={p.img} alt={p.note} loading="lazy" />
            <figcaption><span>{p.note}</span><small>صورة: {p.credit} · <TextLink href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file)}>المصدر</TextLink></small></figcaption>
        </figure>)}</div>
        <Caption>خمس صور موثقة: انتفاضة شعبية (التحرير 2011)، وقوات حفظ سلام في كيفو، ونصب الإبادة الرواندية، وجدار الصحراء الغربية، ومعدات حرب الاستقلال الإريترية. ليست تغطية لكل الصراعات في القسم.</Caption>
        <Heading sub="Ongoing conflicts">صراعات جارية حسب المراجع</Heading><EntryList items={ongoing} />
        <Heading sub="Civil wars and insurgencies">حروب أهلية وتمردات انتهت</Heading><EntryList items={civilWars} />
        <Heading sub="Wars between states">حروب بين دول</Heading><EntryList items={interstate} />
        <Heading sub="Revolutions against regimes">الثورات والانتفاضات ضد أنظمة الحكم</Heading>
        <Callout title="نطاق هذه الدفعة" tone="warning">{revoltsNote}</Callout>
        {revolts.map(r => <Paragraph key={r.ar}><strong>{r.when} - {r.ar}</strong> <span className="rv-cat">[{r.cat}]</span>: {r.body} <bdi dir="ltr"><TextLink href={r.src.href}>{r.src.label}</TextLink></bdi></Paragraph>)}
        <SectionPhotos k="conflicts" />
    </Group>;
}
function Explorers() {
    return <Group label="من الملاحين الأوائل إلى علماء اليوم" heading="المستكشفون">
        <Paragraph>أبرز من استكشفوا أفريقيا ودرسوها، مرتبين تقريبًا زمنيًا. ملاحظة: كثير من هؤلاء عملوا في ظل الاستعمار، وسبقهم سكان القارة أنفسهم إلى كل مكان وصلوا إليه.</Paragraph>
        <EntryList items={explorers} />
        <Heading sub="Modern researchers">علماء ميدانيون في العصر الحديث</Heading>
        <EntryList items={modern} />
        <SectionPhotos k="explorers" />
    </Group>;
}
function HuntersHistory() {
    return <Group label="سياق تاريخي" heading="أشهر الصيادين في أفريقيا">
        <Callout title="ملاحظة" tone="warning">{huntersNote}</Callout>
        <EntryList items={hunters} />
        <SectionPhotos k="hunters" />
    </Group>;
}
function Colonial() {
    return <Group label="التدافع على أفريقيا" heading="الخرائط الاستعمارية">
        <Paragraph>{colonialIntro}</Paragraph>
        <ColonialMap />
        <EntryList items={colonial} />
        <Heading sub="Historical maps">خرائط وصور تاريخية</Heading>
        {colonialMaps.map(m => <div className="fauna-order" key={m.slug}>
            <Photos label={m.ar} items={[{ src: mapImg[m.slug], alt: m.alt }]} />
            <Caption>{m.ar}. المصدر: {m.credit}. <TextLink href={m.url || 'https://commons.wikimedia.org/wiki/File:' + m.file}>{m.url ? 'صفحة الخريطة في مكتبة الكونغرس' : 'صفحة الملف'}</TextLink></Caption>
        </div>)}
        <Callout title="كيف رُسمت الحدود" tone="warning">رُسمت معظم الحدود في أوروبا بين القوى المتنافسة وبالاتفاقات بينها، لا بحسب الشعوب واللغات، فقسمت جماعات واحدة بين دول، وجمعت جماعات متباينة في دولة واحدة. هذا التفسير عام ومبني على مقالات التدافع ومؤتمر برلين المذكورة، لا على دراسة لكل حدود على حدة.</Callout>
        <SectionPhotos k="colonial" />
    </Group>;
}


type Hit = { sec: string; to: string; title: string; sub: string; text: string; ref?: string };
const normAr = (t: string) => t.toLowerCase().replace(/\u0640/g, '').replace(/[\u0623\u0625\u0622]/g, '\u0627').replace(/\u0629/g, '\u0647').replace(/\u0649/g, '\u064A').replace(/\u0624/g, '\u0648').replace(/\u0626/g, '\u064A').replace(/[\u064B-\u065F\u0670]/g, '');
const baseIndex: Hit[] = [
    ...peoples.map(e => ({ sec: 'الشعوب', to: '/peoples', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...ethnicGroups.flatMap(g => g.items.map(e => ({ sec: 'الشعوب', to: '/peoples', title: e.ar, sub: e.en, text: e.body, ref: e.ref }))),
    ...civs.map(e => ({ sec: 'الحضارات', to: '/civilizations', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...rels.map(e => ({ sec: 'الأديان', to: '/religions', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...rivers.map(e => ({ sec: 'المسطحات المائية', to: '/waters', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...lakes.map(e => ({ sec: 'المسطحات المائية', to: '/waters', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...seas.map(e => ({ sec: 'المسطحات المائية', to: '/waters', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...habitats.map(e => ({ sec: 'البيئات', to: '/habitats', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...[...terrain, ...climate, ...geoRegions, ...coasts, ...islands].map(e => ({ sec: 'جغرافيا أفريقيا', to: '/geography', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...explorers.map(e => ({ sec: 'المستكشفون', to: '/explorers', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...modern.map(e => ({ sec: 'المستكشفون', to: '/explorers', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...[...ongoing, ...civilWars, ...interstate].map(e => ({ sec: 'الصراعات', to: '/conflicts', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...revolts.map(e => ({ sec: 'الصراعات', to: '/conflicts', title: e.ar, sub: e.en + ' · ' + e.when, text: e.cat + ' ' + e.body, ref: e.src.href })),
    ...waterfalls.map(e => ({ sec: 'المسطحات المائية', to: '/waters', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...[...wildPlants, ...crops, ...fertileLands].map(e => ({ sec: 'النباتات والزراعة', to: '/plants', title: e.ar, sub: e.en, text: e.body, ref: e.refs[e.refs.length - 1].url })),
    ...meds.map(e => ({ sec: 'الطب التقليدي', to: '/medicine', title: e.ar, sub: e.lat, text: e.trad + ' ' + e.evid, ref: e.refs[0].url })),
    ...beliefs.map(b => ({ sec: 'المعتقدات والطقوس', to: '/beliefs', title: b.title, sub: b.en, text: b.blocks.map(x => x.text).join(' '), ref: b.refs[0].url })),
    ...diseases.map(d => ({ sec: 'الأمراض والسموم', to: '/diseases', title: d.title, sub: '', text: d.blocks.map(b => b.text).join(' '), ref: d.source.url })),
    ...[...langFamilies, ...langMajor].map(e => ({ sec: 'اللغات', to: '/languages', title: e.ar, sub: e.en, text: e.body, ref: e.refs[0].url })),
    ...langOfficial.map(e => ({ sec: 'اللغات', to: '/languages', title: e.ar, sub: e.en, text: e.official, ref: e.refs[0].url })),
    ...issueCards.map(c => ({ sec: 'قضايا قومية وإثنية', to: '/issues', title: c.title, sub: c.where, text: c.body + ' ' + c.caveat, ref: c.ref.href })),
    ...climateCards.map(c => ({ sec: 'المناخ الإقليمي', to: '/climate', title: c.title, sub: c.where, text: c.body + ' ' + c.caveat, ref: c.ref.href })),
    ...curGroups.flatMap(g => g.rows.map(r => ({ sec: 'العملات', to: '/currencies', title: r.ar, sub: r.cur, text: r.cur + ' ' + r.code + ' ' + (r.note ?? ''), ref: curSources[1].href }))),
    ...pegs.map(p => ({ sec: 'العملات', to: '/currencies', title: p.title, sub: 'ربط ثابت', text: p.body, ref: p.refs[0].href })),
    ...trails.map(t => ({ sec: 'رحلات المشي والتخييم', to: '/trekking', title: t.ar, sub: t.where, text: t.body, ref: t.ref })),
    ...permits.map(r => ({ sec: 'رحلات المشي والتخييم', to: '/trekking', title: r.ar, sub: r.en, text: r.body, ref: r.refs[0].href })),
    ...rains.map(r => ({ sec: 'تقويم المواسم', to: '/seasons', title: r.ar, sub: r.months, text: r.body, ref: rainsRefs[0].href })),
    ...huntSeasons.map(h => ({ sec: 'تقويم المواسم', to: '/seasons', title: h.ar + ' - موسم الصيد', sub: h.season, text: h.body, ref: h.refs[0].href })),
    ...consCards.map(c => ({ sec: 'المنتجات الأكثر استهلاكًا', to: '/consumption', title: c.title, sub: c.year, text: c.metric + ' ' + c.body, ref: c.ref.href })),
    ...econCountries.map(e => ({ sec: 'الاقتصاد والعمل', to: '/economy', title: e.ar, sub: e.en, text: `زراعة ${e.agr.value}٪ صناعة ${e.ind.value}٪ خدمات ${e.srv.value}٪ بطالة ${e.uem.value}٪`, ref: econSources[0].href })),
    ...eduCountries.map(e => ({ sec: 'التعليم', to: '/education', title: e.ar, sub: e.en, text: `محو أمية ${e.lit ? e.lit.value + '٪' : 'غير متاح'}`, ref: eduSources[0].href })),
    ...[...regionsS, ...resist, ...abolition].map(e => ({ sec: 'عصر الرق', to: '/slavery', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...[...straits, ...ports, ...rails.map(r => r.e), ...orgs].map(e => ({ sec: 'الممرات والمنظمات', to: '/transport', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...road.map(r => ({ sec: 'الممرات والمنظمات', to: '/transport', title: r.ar, sub: r.en, text: r.body, ref: r.refs[0].href })),
    ...basins.map(e => ({ sec: 'صراعات الأنهار', to: '/rivers', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...sides.map(s => ({ sec: 'صراعات الأنهار', to: '/rivers', title: s.who + ' (سد النهضة)', sub: s.en, text: s.points.join(' ') })),
    ...hunters.map(e => ({ sec: 'الصيادون', to: '/hunters', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...colonial.map(e => ({ sec: 'الخرائط الاستعمارية', to: '/colonial', title: e.ar, sub: e.en, text: e.body, ref: e.ref })),
    ...H.countries.map(c => ({ sec: 'الصيد والسفاري', to: '/hunting', title: c.ar, sub: c.en, text: c.points.join(' ') })),
    ...H.areas.map(a => ({ sec: 'الصيد والسفاري', to: '/hunting', title: a.ar, sub: a.en, text: a.body, ref: a.ref })),
    ...H.firearmRules.map(r => ({ sec: 'الصيد والسفاري', to: '/hunting', title: r.ar, sub: r.en, text: r.body, ref: r.refs[0].href })),
    ...countries.map(c => ({ sec: 'الدول', to: '/map', title: c.ar, sub: c.en, text: 'العاصمة: ' + c.cap })),
];
function SearchPage() {
    const loaded = useAnimals();
    const child = useChildMode();
    const index = React.useMemo<Hit[]>(() => [...(loaded ?? []).map(a => ({ sec: 'الحيوانات', to: '/animals', title: a.ar, sub: a.en + ' · ' + a.lat, text: [a.hab, a.reg, a.note, a.diet].join(' ') })), ...baseIndex].filter(h => isRouteAllowed(h.to, child)), [loaded, child]);
    const [q, setQ] = React.useState('');
    const [afr, setAfr] = React.useState(true);
    const nIndex = React.useMemo(() => index.map(h => normAr([h.title, h.sub, h.text].join(' '))), [index]);
    const qq = normAr(q.trim());
    const res = qq ? index.filter((_, i) => nIndex[i].includes(qq)) : [];
    return <Group label={`${index.length} مادة في كل الأقسام`} heading="بحث في الموسوعة كلها">
        <input className="fauna-search" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="ابحث عن أي شيء: حيوان، دولة، نهر، شعب، مستكشف..." aria-label="بحث في كل الموسوعة" />
        <div className="fauna-filter" role="group" aria-label="بحث خارج الموسوعة">
            <label className="fauna-chip" style={{ cursor: 'pointer' }}><input type="checkbox" checked={afr} onChange={e => setAfr(e.target.checked)} /> أضف كلمة Africa للبحث</label>
            {[['بحث جوجل', 'https://www.google.com/search?q='], ['كتب جوجل', 'https://www.google.com/search?tbm=bks&q='], ['أبحاث جوجل سكولار', 'https://scholar.google.com/scholar?q='], ['أخبار جوجل', 'https://www.google.com/search?tbm=nws&q='], ['صور جوجل', 'https://www.google.com/search?tbm=isch&q=']].map(([label, base]) =>
                <a key={label} className="fauna-chip" style={{ textDecoration: 'none', opacity: qq ? 1 : 0.5, pointerEvents: qq ? 'auto' : 'none' }} href={base + encodeURIComponent((afr ? 'Africa ' : '') + q.trim())} target="_blank" rel="noopener noreferrer">{label}</a>)}
        </div>
        <Caption>الأزرار تفتح نتائج جوجل في صفحة جديدة لأي كتاب أو مقال أو بحث عن أفريقيا، وليست جزءًا من محتوى الموسوعة ولا مراجعة من الموسوعة لما يظهر فيها.</Caption>
        {qq && <Paragraph>{res.length} نتيجة</Paragraph>}
        {res.slice(0, 60).map((h, i) => <div className="fauna-order" key={i}>
            <Heading sub={`${h.sec} · ${h.sub}`}>{h.title}</Heading>
            <Paragraph>{h.text.length > 220 ? h.text.slice(0, 220) + '...' : h.text}</Paragraph>
            <p className="fauna-refs"><NavLink to={h.to}>فتح القسم: {h.sec}</NavLink></p>
        </div>)}
        {res.length > 60 && <Paragraph>تظهر أول 60 نتيجة. اكتب كلمة أدق.</Paragraph>}
    </Group>;
}

const REGION_CODES: Record<number, { code: string; extra?: string[]; note?: string }> = {
    1: { code: 'N', note: 'منها الصحراء الغربية، وهي إقليم لا دولة عضو في الأمم المتحدة.' },
    2: { code: 'W' },
    3: { code: 'C' },
    4: { code: 'E' },
    5: { code: 'S' },
    6: { code: 'M', extra: ['COM'], note: 'موريشيوس وسيشل وريونيون ومايوت ليست في بيانات حدود الخريطة بهذا المقياس، فلا تُرسم هنا.' },
};

function RegionMap({ n, label }: { n: number; label: string }) {
    const conf = REGION_CODES[n];
    if (!conf) return null;
    const set = new Set(countries.filter(c => c.reg === conf.code).map(c => c.iso));
    (conf.extra || []).forEach(i => set.add(i));
    const members = countries.filter(c => set.has(c.iso));
    const count = members.length;
    const dots = members.filter(c => (c.b[2] - c.b[0]) * (c.b[3] - c.b[1]) < 2.5);
    return <figure className="reg-map">
        <svg viewBox="-58 2 776 852" className="reg-svg" role="img" aria-label={label}>
            {countries.map(c => <path key={c.iso} d={c.d} className={set.has(c.iso) ? 'reg-on' : 'reg-off'} />)}
            {dots.map(c => <circle key={c.iso} cx={c.c[0]} cy={c.c[1]} r="5.5" className="reg-dot" />)}
        </svg>
        <figcaption>الكيانات الملوّنة بالذهبي في بيانات الخريطة: {count}.{dots.length > 0 ? ' والكيانات الأصغر من أن تُرى بهذا المقياس تُعلَّم بنقطة ذهبية.' : ''} الحدود من Natural Earth (ملكية عامة).{conf.note ? ' ' + conf.note : ''}</figcaption>
    </figure>;
}

function Regions() {
    return <Group label="شمال وغرب ووسط وشرق وجنوب" heading="مناطق توزيع الحيوانات">
        <Paragraph>أمثلة بارزة من كل منطقة، وبعض الأنواع تعيش في أكثر من منطقة.</Paragraph>
        {regions.map(r => <div className="fauna-order" key={r.n}>
            <Heading sub={r.lat}>{r.n}. {r.ar}</Heading>
            <RegionMap n={r.n} label={`خريطة تحديد موقع: ${r.ar}`} />
            <Paragraph><strong>البيئات: </strong>{r.habitat}.</Paragraph>
            <p className="fauna-label">أمثلة</p>
            <ul className="fauna-sp">{r.sp.split('، ').map((t, i) => <li key={i}><Mixed text={t.replace(/\.$/, '')} /></li>)}</ul>
        </div>)}
    </Group>;
}

const sections: { to: string; label: string; end?: boolean }[] = [
    { to: '/', label: 'الملخص', end: true },
    { to: '/search', label: 'بحث' },
    { to: '/animals', label: 'بطاقات تعريف الحيوانات' },
    { to: '/map', label: 'الخريطة' },
    { to: '/countries', label: 'صور الدول' },
    { to: '/egypt', label: 'الحضارة المصرية' },
    { to: '/geography', label: 'جغرافيا أفريقيا' },
    { to: '/atlas', label: 'أطلس الدول' },
    { to: '/atlas-library', label: 'أطلس أفريقيا' },
    { to: '/future', label: 'مستقبل العلاقات' },
    { to: '/china-africa', label: 'الصين وأفريقيا' },
    { to: '/peoples', label: 'الشعوب' },
    { to: '/civilizations', label: 'الحضارات' },
    { to: '/religions', label: 'الأديان' },
    { to: '/waters', label: 'المسطحات المائية' },
    { to: '/habitats', label: 'البيئات' },
    { to: '/hunting', label: 'الصيد والسفاري' },
    { to: '/explorers', label: 'المستكشفون' },
    { to: '/hunters', label: 'الصيادون' },
    { to: '/conflicts', label: 'الصراعات' },
    { to: '/rivers', label: 'صراعات الأنهار' },
    { to: '/slavery', label: 'عصر الرق' },
    { to: '/transport', label: 'الممرات والسكك والمنظمات' },
    { to: '/colonial', label: 'الخرائط الاستعمارية' },
    { to: '/mammals', label: 'الثدييات' },
    { to: '/birds', label: 'الطيور' },
    { to: '/reptiles', label: 'زواحف وبرمائيات' },
    { to: '/fish', label: 'الأسماك' },
    { to: '/invertebrates', label: 'اللافقاريات' },
    { to: '/plants', label: 'النباتات والزراعة' },
    { to: '/medicine', label: 'الطب التقليدي' },
    { to: '/diseases', label: 'الأمراض والسموم' },
    { to: '/beliefs', label: 'المعتقدات والطقوس' },
    { to: '/languages', label: 'اللغات' },
    { to: '/economy', label: 'الاقتصاد والعمل' },
    { to: '/minerals', label: 'المعادن والتحول الأخضر' },
    { to: '/consumption', label: 'المنتجات الأكثر استهلاكًا' },
    { to: '/issues', label: 'قضايا قومية وإثنية' },
    { to: '/climate', label: 'المناخ الإقليمي' },
    { to: '/safety', label: 'السلامة والإسعاف الميداني' },
    { to: '/currencies', label: 'العملات' },
    { to: '/trekking', label: 'رحلات المشي والتخييم' },
    { to: '/seasons', label: 'تقويم المواسم' },
    { to: '/visas', label: 'التأشيرات والأمان' },
    { to: '/costs', label: 'تكاليف تقريبية' },
    { to: '/education', label: 'التعليم' },
    { to: '/regions', label: 'مناطق توزيع الحيوانات' },
];

function BottomNav() {
    const child = useChildMode();
    const [open, setOpen] = React.useState(false);
    const [hidden, setHidden] = React.useState(false);
    const startY = React.useRef<number | null>(null);
    const handleY = React.useRef<number | null>(null);
    /* مثل قائمة الإعدادات: أثناء فتح «المزيد» تتحرك القائمة فقط وتثبت الصفحة خلفها، ويُستعاد موضعها عند الإغلاق */
    React.useEffect(() => {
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
    return <>
        <nav className={'bottom-nav' + (hidden ? ' nav-hidden' : '')} aria-label="شريط الأقسام السريع"
            onTouchStart={e => { startY.current = e.touches[0].clientY; }}
            onTouchMove={e => { if (startY.current != null && e.touches[0].clientY - startY.current > 50) { setHidden(true); setOpen(false); startY.current = null; } }}
            onTouchEnd={() => { startY.current = null; }}>
            <NavLink to="/" end onClick={() => setHomeSel('home')}>الرئيسية</NavLink>
            <NavLink to="/animals">الحيوانات</NavLink>
            <NavLink to="/search">البحث</NavLink>
            <button type="button" aria-expanded={open} onClick={() => setOpen(v => !v)}>المزيد</button>
        </nav>
        {open && <div className="more-sheet" role="dialog" aria-modal="false" aria-label="كل الأقسام">
            <div className="more-head">
                <span>كل الأقسام</span>
                <button type="button" autoFocus onClick={() => setOpen(false)} aria-label="إغلاق القائمة">✕</button>
            </div>
            <div className="more-links">
                {sections.filter(s => isRouteAllowed(s.to, child)).map(s => <div key={s.to + s.label} onClick={() => setOpen(false)}>
                    <NavLink to={s.to} end={s.end}>{s.label}</NavLink>
                </div>)}
            </div>
        </div>}
        {hidden && <button type="button" className="bottom-nav-handle" aria-label="إظهار شريط الأقسام"
            onClick={() => setHidden(false)}
            onTouchStart={e => { handleY.current = e.touches[0].clientY; }}
            onTouchMove={e => { if (handleY.current != null && handleY.current - e.touches[0].clientY > 30) { setHidden(false); handleY.current = null; } }}
            onTouchEnd={() => { handleY.current = null; }} />}
    </>;
}

// Small floating arrow on the right that appears after scrolling down and
// returns to the very top in one press. Sits above the bottom nav, below the
// more-sheet, and never covers them.
function BackToTop() {
    const [show, setShow] = React.useState(false);
    React.useEffect(() => {
        let raf = 0;
        const onScroll = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => setShow(window.scrollY > 600));
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
    }, []);
    const [showDown, setShowDown] = React.useState(false);
    React.useEffect(() => {
        let raf = 0;
        const onScroll = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const de = document.documentElement;
                setShowDown(de.scrollHeight - window.innerHeight - window.scrollY > 400);
            });
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        const t = window.setTimeout(onScroll, 600);
        return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); window.clearTimeout(t); };
    }, []);
    return <>
        <button type="button" className={'to-top' + (show ? ' show' : '')} aria-label="العودة إلى أعلى الصفحة" title="العودة إلى أعلى الصفحة"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 4l-7 8h4v8h6v-8h4z" fill="currentColor"/></svg>
        </button>
        <button type="button" className={'to-bottom' + (showDown ? ' show' : '')} aria-label="النزول إلى آخر الصفحة" title="النزول إلى آخر الصفحة"
            onClick={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' })}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 20l7-8h-4V4H9v8H5z" fill="currentColor"/></svg>
        </button>
    </>;
}

function ProfileChip() {
    /* يظهر فقط بعد فتح القفل في هذه الجلسة، ويختفي عند القفل */
    const read = () => { try { const p = getUnlocked<{ name?: string; nameFirst?: string; photo?: string | null }>(); if (!p || !isUnlocked() || localStorage.getItem('africa-profile-loggedout')) return null; const name = (p.name || p.nameFirst || '').trim(); return (name || p.photo) ? { name, photo: p.photo ?? null } : null; } catch { return null; } };
    const [p, setP] = React.useState(read);
    React.useEffect(() => { const on = () => setP(read()); window.addEventListener('africa-profile-changed', on); return () => window.removeEventListener('africa-profile-changed', on); }, []);
    if (!p) return null;
    return <a className="profile-chip" href="#/settings" aria-label="الملف الشخصي" onClick={e => { e.preventDefault(); const b = document.querySelector<HTMLButtonElement>('.settings-fab'); b?.click(); }}>
        <span className="profile-chip-name">{p.name}</span>
        <span className="profile-chip-avatar">{p.photo ? <img src={p.photo} alt="" /> : '👤'}</span>
    </a>;
}

// Every section link opens its section from the top, like its own page,
// instead of keeping the old scroll position mid-page.
function ScrollToTopOnRoute() {
    const loc = useLocation();
    React.useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [loc.pathname]);
    return null;
}

// Which root-aliasing chip is selected: الرئيسية (default) or الملخص. Never both.
let homeSel: 'home' | 'overview' = 'home';
const homeSelSubs: Array<() => void> = [];
function setHomeSel(v: 'home' | 'overview') { homeSel = v; homeSelSubs.forEach(f => f()); }
function useHomeSel() {
    const [, bump] = React.useReducer((x: number) => x + 1, 0);
    React.useEffect(() => {
        const cb = () => bump();
        homeSelSubs.push(cb);
        return () => { const i = homeSelSubs.indexOf(cb); if (i >= 0) homeSelSubs.splice(i, 1); };
    }, []);
    return homeSel;
}

function HomeSelReset() {
    const loc = useLocation();
    React.useEffect(() => { if (loc.pathname !== '/' && homeSel !== 'home') setHomeSel('home'); }, [loc.pathname]);
    return null;
}

function OverviewLink({ label }: { label: string }) {
    const nav = useNavigate();
    const loc = useLocation();
    const onHome = loc.pathname === '/';
    const sel = useHomeSel();
    const active = onHome && sel === 'overview';
    return <a href="#/" className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined} onClick={e => {
        e.preventDefault();
        setHomeSel('overview');
        if (!onHome) nav('/');
    }}>{label}</a>;
}

function HomeLink() {
    const nav = useNavigate();
    const loc = useLocation();
    const onHome = loc.pathname === '/';
    const sel = useHomeSel();
    const active = onHome && sel === 'home';
    return <a href="#/" className={active ? 'active' : undefined} aria-current={active ? 'page' : undefined} onClick={e => {
        e.preventDefault();
        setHomeSel('home');
        if (!onHome) nav('/');
    }}>الرئيسية</a>;
}

// Home chrome (hero, header, identity strip, section nav) renders ONLY on the
// home route, exactly as before. Section pages get the compact header instead.
function HomeChrome() {
    const loc = useLocation();
    if (loc.pathname !== '/') return null;
    return <>
        <Hero />
        <HeroStrip />
        <Header title="موسوعة أفريقيا" fact="حيوانات وشعوب وجغرافيا وتاريخ" intro="موسوعة عن القارة: تصنيف علمي لحيوانات القارة: ثدييات وطيور وزواحف وبرمائيات وأسماك وحشرات وكل اللافقاريات، مرتب بالرتب والفصائل، مع أبرز الأنواع وتوزيعها على مناطق القارة." />
        <IdentityStrip />
        <nav className="file-nav" aria-label="الأقسام">
            <HomeLink />
            {sections.filter(s => isRouteAllowed(s.to, useChildMode())).map(s => s.to === '/' ? <OverviewLink key={s.to + s.label} label={s.label} /> : <NavLink key={s.to + s.label} to={s.to} end={s.end}>{s.label}</NavLink>)}
        </nav>
        <div id="overview-content" aria-hidden="true" />
    </>;
}

function HomeTail() {
    const loc = useLocation();
    if (loc.pathname !== '/') return null;
    return <BgCredit />;
}

// Compact section header (approved mockup v3): section name inside the site's own
// decorated cartouche, back arrow in a small circle at the upper LEFT pointing
// outward left, sitting below the fixed language menu. Language control and the
// original bottom nav stay untouched and appear on every page.
/* in-app navigation depth: 0 on a fresh load (deep link), grows with each route change.
   The back button uses it to go to the previous page, falling back to home only when
   there is no earlier in-app page. */
let inAppRouteChanges = 0;
function TrackInAppNav() {
    const loc = useLocation();
    const first = React.useRef(true);
    React.useEffect(() => { if (first.current) { first.current = false; return; } inAppRouteChanges++; }, [loc.pathname]);
    return null;
}

function SectionHeader() {
    const loc = useLocation();
    const nav = useNavigate();
    const onHome = loc.pathname === '/';
    const sec = sections.find(s => s.to === loc.pathname);
    /* the topbar cartouche is the page title now: hide the in-content heading only when
       it repeats the section name word for word (e.g. a single-List page).
       The effect stays unconditional: early returns above hooks crash route transitions */
    React.useEffect(() => {
        if (onHome || !sec) return;
        const hs = document.querySelectorAll('.kit-group .kit-cartouche-wrap h2.kit-cartouche');
        for (const h of hs) {
            if (h.textContent && h.textContent.trim() === sec.label) {
                const w = h.closest('.kit-cartouche-wrap');
                if (w) w.classList.add('sec-dup');
                break;
            }
        }
        return () => { document.querySelectorAll('.sec-dup').forEach(e => e.classList.remove('sec-dup')); };
    }, [loc.pathname]);
    if (onHome || !sec) return null;
    return <div className="section-topbar">
        <button type="button" className="section-back" aria-label="رجوع للصفحة السابقة" title="رجوع" onClick={() => { if (inAppRouteChanges > 0 && window.history.length > 1) nav(-1); else nav('/'); }}>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 11H7.8l5.6-5.6L12 4l-8 8 8 8 1.4-1.4L7.8 13H20z" fill="currentColor"/></svg>
        </button>
        <h1 className="kit-cartouche is-md section-cartouche">{sec.label}</h1>
    </div>;
}

export function App() {
    return <FileCard lang="ar" dir="rtl">
        <Watermark />
        <div className="fauna-band" aria-hidden="true" />
        <HomeChrome />
        <SectionHeader />
        <TrackInAppNav />
        <BidiIsolate />
        <HomeSelReset />
        <ScrollToTopOnRoute />
        <AgeGate><Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/animals" element={<Gallery />} />
            <Route path="/map" element={<MapView />} />
            <Route path="/countries" element={<CountryGallery />} />
            <Route path="/geography" element={<Geography />} />
            <Route path="/atlas" element={<AtlasPage />} />
            <Route path="/atlas-library" element={<AtlasLibraryPage />} />
            <Route path="/future" element={<FuturePage />} />
            <Route path="/china-africa" element={<ChinaAfricaPage />} />
            <Route path="/peoples" element={<Peoples />} />
            <Route path="/civilizations" element={<Civs />} />
            <Route path="/religions" element={<Religions />} />
            <Route path="/hunting" element={<Hunting />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/waters" element={<Waters />} />
            <Route path="/explorers" element={<Explorers />} />
            <Route path="/hunters" element={<HuntersHistory />} />
            <Route path="/conflicts" element={<Conflicts />} />
            <Route path="/rivers" element={<RiverConflicts />} />
            <Route path="/slavery" element={<Slavery />} />
            <Route path="/transport" element={<Transport />} />
            <Route path="/colonial" element={<Colonial />} />
            <Route path="/habitats" element={<Habitats />} />
            <Route path="/mammals" element={<List label="الثدييات" intro="صنف الثدييات {Mammalia}. رتب موجودة في أفريقيا وبعض الرتب البحرية على سواحلها." orders={mammals} />} />
            <Route path="/birds" element={<List label="الطيور" intro="صنف الطيور {Aves}. أفريقيا بها نحو خُمس طيور العالم تقريبًا." orders={birds} />} />
            <Route path="/reptiles" element={<>
                <List label="الزواحف" intro="صنف الزواحف {Reptilia}." orders={reptiles} />
                <List label="البرمائيات" intro="صنف البرمائيات {Amphibia}." orders={amphibians} />
            </>} />
            <Route path="/fish" element={<List label="الأسماك" intro="أسماك المياه العذبة والبحر. القارة فيها أحواض وبحيرات من أغنى ما في العالم بالأسماك." orders={fish} />} />
            <Route path="/invertebrates" element={<>
                <List label="الحشرات" intro="صنف الحشرات {Insecta}. أكبر مجموعة حيوانية في القارة، وهذه الرتب الرئيسية فقط مع أمثلة." orders={insects} />
                <List label="العنكبوتيات وباقي اللافقاريات" intro="العقارب والعناكب والقراد، ثم الألفيات والقشريات والرخويات والديدان." orders={others} />
            </>} />
            <Route path="/regions" element={<Regions />} />
            <Route path="/plants" element={<PlantsPage />} />
            <Route path="/egypt" element={<EgyptPage />} />
            <Route path="/medicine" element={<MedicinePage />} />
            <Route path="/diseases" element={<DiseasesPage />} />
            <Route path="/beliefs" element={<BeliefsPage />} />
            <Route path="/languages" element={<LanguagesPage />} />
            <Route path="/economy" element={<EconomyPage />} />
            <Route path="/minerals" element={<MineralsPage />} />
            <Route path="/consumption" element={<ConsumptionPage />} />
            <Route path="/issues" element={<IssuesPage />} />
            <Route path="/climate" element={<ClimatePage />} />
            <Route path="/education" element={<EducationPage />} />
            <Route path="/safety" element={<SafetyPage />} />
            <Route path="/currencies" element={<CurrenciesPage />} />
            <Route path="/trekking" element={<TrekPage />} />
            <Route path="/seasons" element={<SeasonsPage />} />
            <Route path="/visas" element={<VisasPage />} />
            <Route path="/costs" element={<CostsPage />} />
        </Routes></AgeGate>
        <HomeTail />
        <BottomNav />
        <SettingsDock />
        <ProfileChip />
        <BackToTop />
        <div className="fauna-band" aria-hidden="true" />
        <Closing>إصدار {new Date(__BUILD_STAMP__).toLocaleString('ar-EG',{day:'2-digit',month:'long',hour:'2-digit',minute:'2-digit'})} — أنواع كل مجموعة تقديرية وغير حصرية. معلومات بطاقات الحيوانات مأخوذة من ويكيبيديا، عدا البطاقات التي يذكر سطر المصادر فيها أنها قُرئت على IUCN وCITES مباشرة، وصورها من ويكيميديا كومنز بتراخيصها، وحدود الدول من Natural Earth. درجة الخطر تقدير عام وليست تصنيفًا رسميًا، وتعني انخفاض الخطر المعتاد لا أمان التعامل؛ حتى الحيوانات الأقل خطرًا قد تعض دفاعًا عن نفسها أو تنقل أمراضًا، فلا تقترب من الحيوانات البرية ولا تمسكها ولا تطعمها. راجع قوائم الاتحاد الدولي لحماية الطبيعة (IUCN) لحالة كل نوع، ومصادر أكاديمية أخرى ستُضاف في الدفعات التالية.</Closing>
    </FileCard>;
}
