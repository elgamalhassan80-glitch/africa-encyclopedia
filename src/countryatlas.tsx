import * as React from 'react';
import { Group, Heading, Paragraph, Facts, Caption, Callout, TextLink } from './kit';
import { countries as mapCountries } from './mapdata';
import { atlasMaps } from './atlasmaps';
import { countryProfiles } from './countryprofiles';
import { capitalProfiles } from './capitalprofiles';
import { osmInsets } from './osminsets';
import { countryTaste } from './countrytaste';
import flagEGY from './flags/EGY.svg';
import flagNGA from './flags/NGA.svg';
import flagKEN from './flags/KEN.svg';
import flagCOD from './flags/COD.svg';
import flagZAF from './flags/ZAF.svg';
import flagSYC from './flags/SYC.svg';
import flagMAR from './flags/MAR.svg';
import flagETH from './flags/ETH.svg';
import flagBEN from './flags/BEN.png';
import flagBFA from './flags/BFA.png';
import flagCPV from './flags/CPV.png';
import flagCIV from './flags/CIV.png';
import flagGMB from './flags/GMB.png';
import flagGHA from './flags/GHA.png';
import flagGIN from './flags/GIN.png';
import flagGNB from './flags/GNB.png';
import flagLBR from './flags/LBR.png';
import flagMLI from './flags/MLI.png';
import flagMRT from './flags/MRT.png';
import flagNER from './flags/NER.png';
import flagSEN from './flags/SEN.png';
import flagSLE from './flags/SLE.png';
import flagTGO from './flags/TGO.png';
import flagDZA from './flags/DZA.png';
import flagTUN from './flags/TUN.png';
import flagLBY from './flags/LBY.png';
import flagSDN from './flags/SDN.png';
import flagSSD from './flags/SSD.png';
import flagSOM from './flags/SOM.png';
import flagDJI from './flags/DJI.png';
import flagERI from './flags/ERI.png';
import flagBWA from './flags/BWA.png';
import flagLSO from './flags/LSO.png';
import flagNAM from './flags/NAM.png';
import flagSWZ from './flags/SWZ.png';
import flagZWE from './flags/ZWE.png';
import flagMOZ from './flags/MOZ.png';
import flagCMR from './flags/CMR.png';
import flagCAF from './flags/CAF.png';
import flagTCD from './flags/TCD.png';
import flagCOG from './flags/COG.png';
import flagGAB from './flags/GAB.png';
import flagGNQ from './flags/GNQ.png';
import flagMDG from './flags/MDG.png';
import flagMWI from './flags/MWI.png';
import flagRWA from './flags/RWA.png';
import flagTZA from './flags/TZA.png';
import flagUGA from './flags/UGA.png';
import flagZMB from './flags/ZMB.png';
import flagMUS from './flags/MUS.png';
import flagAGO from './flags/AGO.png';
import flagBDI from './flags/BDI.png';
import flagCOM from './flags/COM.png';
import flagSTP from './flags/STP.png';
import flagSOL from './flags/SOL.png';
import flagESH from './flags/ESH.png';

/* ---------- أنواع البيانات ---------- */
type Status = 'member' | 'disputed' | 'selfdeclared';
type Money = { year: number; value: number } | null;
export type AtlasCountry = {
    iso: string;
    ar: string;
    en: string;
    region: 'N' | 'W' | 'C' | 'E' | 'S' | 'M';
    status: Status;
    statusNote?: string;
    flag?: string;
    flagNote?: string;
    capital: string;
    mapLabel?: string;
    capitalCoord: [number, number];
    independence: { label: string; date: string };
    currency: string;
    languages: string;
    offices: { title: string; name: string }[];
    gov: string;
    gni: Money;
    gniPc: Money;
    gdp: Money;
    mil: Money;
    animal?: { ar: string; kind: 'official' | 'bird' | 'symbol'; note: string; src: { label: string; href: string } };
    known: string;
    politics: string;
    military: string;
    borders?: string;
    incomeNote?: string;
    sources: { label: string; href: string }[];
};

const W = 'https://en.wikipedia.org/wiki/';
const WB = 'https://data.worldbank.org/indicator/';
const FLAG = (file: string) => 'https://commons.wikimedia.org/wiki/File:' + file;

export const REGION: Record<string, { ar: string; color: string }> = {
    N: { ar: 'شمال أفريقيا', color: '#e8b540' },
    W: { ar: 'غرب أفريقيا', color: '#c0603b' },
    C: { ar: 'وسط أفريقيا', color: '#7fd19b' },
    E: { ar: 'شرق أفريقيا', color: '#d98a2b' },
    S: { ar: 'الجنوب الأفريقي', color: '#a8b85a' },
    M: { ar: 'مدغشقر', color: '#c98a94' },
};

export const atlasCountries: AtlasCountry[] = [
    {
        iso: 'EGY', ar: 'مصر', en: 'Egypt', region: 'N', status: 'member', flag: flagEGY,
        capital: 'القاهرة', capitalCoord: [31.2358, 30.0444],
        independence: { label: 'إعلان الاستقلال عن بريطانيا', date: '28 فبراير 1922' },
        currency: 'الجنيه المصري (EGP)',
        languages: 'العربية (الرسمية)، والعامية المصرية لغة الحديث اليومي',
        offices: [{ title: 'رئيس الجمهورية', name: 'عبد الفتاح السيسي' }, { title: 'رئيس الوزراء', name: 'مصطفى مدبولي' }],
        gov: 'جمهورية شبه رئاسية مركزية',
        gni: { year: 2025, value: 386415347563 }, gniPc: { year: 2025, value: 3260 },
        gdp: { year: 2025, value: 365254630180 }, mil: { year: 2025, value: 0.61 },
        animal: { ar: 'العقاب السهبي', kind: 'symbol', note: 'يُذكر كطائر وطني في قوائم عامة، ولم أجد إعلانًا حكوميًا مصريًا يعتمده؛ أذكره كرمز لا كطائر رسمي', src: { label: 'قائمة الحيوانات والطيور الوطنية (ويكيبيديا)', href: W + 'List_of_national_animals' } },
        known: 'وادي النيل والدلتا: من أقدم دول القارة تاريخًا، ومنشأ الكتابة والزراعة والدولة المركزية. وتُعرف اليوم بقناة السويس والأهرامات وموقعها بين المتوسط والبحر الأحمر.',
        politics: 'الرئيس هو رأس الدولة وله صلاحيات واسعة، والحكومة يرأسها رئيس الوزراء. عبد الفتاح السيسي رئيسًا منذ 2014، ومصطفى مدبولي رئيسًا للوزراء، وقد اجتمعا في نوفمبر 2026 بحسب رئاسة الجمهورية.',
        military: 'الإنفاق العسكري 0.61% من الناتج المحلي الإجمالي سنة 2025 (البنك الدولي).',
        borders: 'مثلث حلايب تطالب به السودان، ومثلث بير طويل لا تدّعي السيادة عليه أي دولة. لم أجد في بيانات geoBoundaries حدودًا منفصلة لهاتين المنطقتين، فلم أظللهما على الخريطة وذكرتهما في النص فقط.',
        sources: [
            { label: 'Wikipedia: Egypt', href: W + 'Egypt' },
            { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: WB + 'NY.GNP.ATLS.CD' },
            { label: 'رئاسة الجمهورية: لقاء الرئيس ورئيس الوزراء (نوفمبر 2026)', href: 'https://sis.gov.eg/en/presidency/internal-affairs/meetings-with-officials/president-el-sisi-meets-prime-minister-and-minister-of-finance/' },
            { label: 'Commons: Flag of Egypt.svg', href: FLAG('Flag_of_Egypt.svg') },
        ],
    },
    {
        iso: 'MAR', ar: 'المغرب', en: 'Morocco', region: 'N', status: 'member', flag: flagMAR,
        capital: 'الرباط', capitalCoord: [-6.8414, 34.0211],
        independence: { label: 'الاستقلال عن فرنسا', date: '2 مارس 1956' },
        currency: 'الدرهم المغربي (MAD)',
        languages: 'العربية والأمازيغية (رسميتان)، والدارجة المغربية والفرنسية في الاستخدام اليومي',
        offices: [{ title: 'الملك (رأس الدولة)', name: 'محمد السادس' }, { title: 'رئيسة الحكومة', name: 'فاطمة الزهراء المنصوري' }],
        gov: 'ملكية دستورية برلمانية',
        gni: { year: 2025, value: 170058565051 }, gniPc: { year: 2025, value: 4360 },
        gdp: { year: 2025, value: 182374250612 }, mil: { year: 2025, value: 3.54 },
        animal: { ar: 'الأسد البربري', kind: 'symbol', note: 'رمز وطني؛ انقرض في البرية وبقي في حدائق الحيوان، ولا إعلان رسمي يجعله حيوان الدولة', src: { label: 'قائمة الحيوانات الوطنية (ويكيبيديا)', href: W + 'List_of_national_animals' } },
        known: 'مراكش وفاس والرباط، وجبال الأطلس، وميناء طنجة المتوسط. وتُعرف أيضًا بالصحراء الغربية المتنازع عليها وبمطالبتها بسبتة ومليلية.',
        politics: 'الملك محمد السادس على العرش منذ 1999 وهو رأس الدولة والقائد الأعلى للجيش. فاطمة الزهراء المنصوري رئيسة الحكومة منذ 29 سبتمبر 2026، وهي أول امرأة في المنصب بحسب الموقع الرسمي للحكومة ووكالة أسوشيتد برس.',
        military: 'الإنفاق العسكري 3.54% من الناتج المحلي سنة 2025، وهي من أعلى النسب بين دول القارة في مجموعة بيانات البنك الدولي نفسها.',
        borders: 'الجزء الجنوبي المظلل على الخريطة هو الصحراء الغربية: إقليم متنازع عليه، تدير معظمه الرباط وتطالب به جبهة البوليساريو، وله بطاقة مستقلة في هذا الأطلس. وسبتة ومليلية وجزر صغيرة تحت السيادة الإسبانية ويطالب بها المغرب. التظليل تقريبي ولا يحسم السيادة.',
        sources: [
            { label: 'Wikipedia: Morocco', href: W + 'Morocco' },
            { label: 'المملكة المغربية: تعيين رئيسة الحكومة (سبتمبر 2026)', href: 'https://www.cg.gov.ma/en/node/13038' },
            { label: 'AP: أول رئيسة حكومة في المغرب (29 سبتمبر 2026)', href: 'https://apnews.com/article/morocco-prime-minister-mansouri-king-mohammed-8456b759e417876f008d8c49c2a729c3' },
            { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: WB + 'NY.GNP.ATLS.CD' },
        ],
    },
    {
        iso: 'NGA', ar: 'نيجيريا', en: 'Nigeria', region: 'W', status: 'member', flag: flagNGA,
        capital: 'أبوجا', capitalCoord: [7.4833, 9.0667],
        independence: { label: 'الاستقلال عن بريطانيا', date: '1 أكتوبر 1960' },
        currency: 'النايرا (NGN)',
        languages: 'الإنجليزية (الرسمية)، وأكثر من 500 لغة محلية',
        offices: [{ title: 'رئيس الجمهورية', name: 'بولا تينوبو' }, { title: 'نائب الرئيس', name: 'كاشم شيتيما' }],
        gov: 'جمهورية رئاسية فيدرالية من 36 ولاية',
        gni: { year: 2025, value: 323613159411 }, gniPc: { year: 2025, value: 1360 },
        gdp: { year: 2025, value: 290794361542 }, mil: { year: 2025, value: 0.91 },
        known: 'أكبر عدد سكان في القارة (أكثر من 242 مليونًا) وأحد أكبر اقتصاداتها، ومنتج رئيسي للنفط. وفيها أكثر من 250 مجموعة عرقية، أكبرها الهوسا واليوروبا والإيبو.',
        politics: 'الرئيس بولا تينوبو في منصبه منذ 2023، ويخوض حملة لإعادة الانتخاب بحسب بيان الرئاسة في 23 نوفمبر 2026.',
        military: 'الإنفاق العسكري 0.91% من الناتج المحلي سنة 2025. والجيش منشغل بتمرد في الشمال الشرقي، وقد تعهّد الرئيس بإنهائه بحسب تغطية الجزيرة في 25 نوفمبر 2026.',
        sources: [
            { label: 'Wikipedia: Nigeria', href: W + 'Nigeria' },
            { label: 'رئاسة نيجيريا: بيان 23 نوفمبر 2026', href: 'https://statehouse.gov.ng/president-tinubu-assures-of-inclusive-governance-as-ndigbo-leaders-boost-re-election-bid/' },
            { label: 'الجزيرة: تعهد الرئيس بالسلام في الشمال الشرقي (25 نوفمبر 2026)', href: 'https://www.aljazeera.com/news/2026/11/25/nigerias-tinubu-pledges-to-bring-peace-to-insurgency-hit-northeast-region' },
            { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: WB + 'NY.GNP.ATLS.CD' },
        ],
    },
    {
        iso: 'ETH', ar: 'إثيوبيا', en: 'Ethiopia', region: 'E', status: 'member', flag: flagETH,
        capital: 'أديس أبابا', capitalCoord: [38.7525, 9.0358],
        independence: { label: 'استعادة الاستقلال بعد الاحتلال الإيطالي', date: '1941' },
        currency: 'البر (ETB)',
        languages: 'الأمهرية لغة العمل الفيدرالية، وإلى جانبها لغات إقليمية مثل الأورومو والتغرينية والصومالية',
        offices: [{ title: 'رئيس الجمهورية (رمزية)', name: 'تايي أتسكه سيلاسي' }, { title: 'رئيس الوزراء (رئيس الحكومة)', name: 'آبي أحمد' }],
        gov: 'جمهورية برلمانية فيدرالية',
        gni: { year: 2025, value: 150631713447 }, gniPc: { year: 2025, value: 1110 },
        gdp: { year: 2025, value: 126358758448 }, mil: { year: 2025, value: 0.49 },
        animal: { ar: 'الأسد', kind: 'symbol', note: 'أسد يهوذا رمز على شعار الدولة؛ رمز وطني لا حيوان وطني مُعلن', src: { label: 'قائمة الحيوانات الوطنية (ويكيبيديا)', href: W + 'List_of_national_animals' } },
        known: 'منشأ الإنسان الحديث (لوسي ووادي أواش)، ومملكة أكسوم، ومنابع النيل الأزرق، والبنّ. وفي أديس أبابا مقر الاتحاد الأفريقي.',
        politics: 'رئيس الوزراء هو رئيس الحكومة الفعلي، والرئيس منصب رمزي. أعاد البرلمان انتخاب آبي أحمد رئيسًا للوزراء في 5 أكتوبر 2026 بعد انتخابات يونيو 2026 بحسب وكالة الأنباء الإثيوبية والأناضول.',
        military: 'الإنفاق العسكري 0.49% من الناتج المحلي سنة 2025 (البنك الدولي).',
        sources: [
            { label: 'Wikipedia: Ethiopia', href: W + 'Ethiopia' },
            { label: 'ENA: إعادة تعيين آبي أحمد رئيسًا للوزراء', href: 'https://www.ena.et/web/eng/w/eng_9680061' },
            { label: 'الأناضول: البرلمان يعيد انتخاب آبي أحمد (5 أكتوبر 2026)', href: 'https://aa.com.tr/en/africa/ethiopia-s-parliament-reelects-abiy-ahmed-as-prime-minister/4078851' },
            { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: WB + 'NY.GNP.ATLS.CD' },
        ],
    },
    {
        iso: 'KEN', ar: 'كينيا', en: 'Kenya', region: 'E', status: 'member', flag: flagKEN,
        capital: 'نيروبي', capitalCoord: [36.8172, -1.2864],
        independence: { label: 'الاستقلال عن بريطانيا', date: '12 ديسمبر 1963' },
        currency: 'الشلن الكيني (KES)',
        languages: 'السواحيلية والإنجليزية',
        offices: [{ title: 'رئيس الجمهورية', name: 'ويليام روتو' }, { title: 'نائب الرئيس', name: 'كيثوري كينديكي' }],
        gov: 'جمهورية رئاسية مركزية',
        gni: { year: 2025, value: 126581506052 }, gniPc: { year: 2025, value: 2200 },
        gdp: { year: 2025, value: 135941278879 }, mil: { year: 2025, value: 1.07 },
        animal: { ar: 'الأسد', kind: 'symbol', note: 'أسدان على شعار الدولة، ويُذكر كحيوان وطني في مصادر عامة دون إعلان رسمي وجدته', src: { label: 'قائمة الحيوانات الوطنية (ويكيبيديا)', href: W + 'List_of_national_animals' } },
        known: 'السفاري الكلاسيكية ومحمية ماساي مارا، وجبل كينيا، ووادي الصدع العظيم. ونيروبي مقر إقليمي للأمم المتحدة.',
        politics: 'الرئيس ويليام روتو في منصبه منذ 2022، وألقى خطاب حالة الأمة أمام مجلسي البرلمان في نوفمبر 2026 بحسب رئاسة كينيا.',
        military: 'الإنفاق العسكري 1.07% من الناتج المحلي سنة 2025 (البنك الدولي).',
        borders: 'مثلث إيلمي منطقة حدودية لم تُحسم بين كينيا وجنوب السودان، ولا ترسم الخريطة خطًا منفصلًا لها.',
        sources: [
            { label: 'Wikipedia: Kenya', href: W + 'Kenya' },
            { label: 'رئاسة كينيا: خطاب حالة الأمة (نوفمبر 2026)', href: 'https://www.president.go.ke/wp-content/uploads/2026/11/STATE-OF-THE-NATION-ADDRESS-DURING-A-JOINT-SITTING-OF-PARLIAMENT.pdf' },
            { label: 'Wikipedia: Ilemi Triangle', href: W + 'Ilemi_Triangle' },
            { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: WB + 'NY.GNP.ATLS.CD' },
        ],
    },
    {
        iso: 'COD', ar: 'جمهورية الكونغو الديمقراطية', en: 'DR Congo', region: 'C', status: 'member', flag: flagCOD,
        capital: 'كينشاسا', capitalCoord: [15.3119, -4.3219],
        independence: { label: 'الاستقلال عن بلجيكا', date: '30 يونيو 1960' },
        currency: 'الفرنك الكونغولي (CDF)',
        languages: 'الفرنسية (الرسمية)، ولينغالا والسواحيلية وتشيلوبا وكيكونغو لغات وطنية، وأكثر من 200 لغة محلية',
        offices: [{ title: 'رئيس الجمهورية', name: 'فيليكس تشيسيكيدي' }, { title: 'رئيسة الوزراء', name: 'جوديث سومينوا' }],
        gov: 'جمهورية شبه رئاسية مركزية',
        gni: { year: 2025, value: 81325840125 }, gniPc: { year: 2025, value: 720 },
        gdp: { year: 2025, value: 91030531317 }, mil: { year: 2025, value: 1.38 },
        animal: { ar: 'الأوكابي', kind: 'symbol', note: 'يُذكر كحيوان وطني في المصادر العامة، ولم أجد نصًا رسميًا يعتمده', src: { label: 'قائمة الحيوانات الوطنية (ويكيبيديا)', href: W + 'List_of_national_animals' } },
        known: 'ثاني أكبر دولة في القارة مساحة، وحوض الكونغو بغاباته المطيرة، ومناجم النحاس والكوبالت التي تغذي صناعة البطاريات. وفيها أكثر من 200 لغة.',
        politics: 'شبه رئاسية: الرئيس فيليكس تشيسيكيدي منذ 2019، ورئيسة الوزراء جوديث سومينوا منذ 2024 وتترأس مجلس الوزراء في غيابه بحسب بيان الحكومة في 6 نوفمبر 2026.',
        military: 'الإنفاق العسكري 1.38% من الناتج المحلي سنة 2025 (البنك الدولي).',
        sources: [
            { label: 'Wikipedia: Democratic Republic of the Congo', href: W + 'Democratic_Republic_of_the_Congo' },
            { label: 'الحكومة الكونغولية: محضر مجلس الوزراء 6 نوفمبر 2026', href: 'https://www.primature.gouv.cd/storage/2026/11/COMPTE-RENDU-DE-LA-CENT-DEUXIEME-REUNION-ORDINAIRE-DU-CONSEIL-DES-MINISTRES-DU-06-NOVEMBRE-2026-2.pdf' },
            { label: 'Cable.CD: سومينوا تترأس المجلس في غياب تشيسيكيدي (6 نوفمبر 2026)', href: 'https://www.cable.cd/index.php/2026/11/06/actualites/rdc-en-labsence-de-felix-tshisekedi-judith-suminwa-preside-la-102-reunion-du-conseil-des-ministres' },
            { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: WB + 'NY.GNP.ATLS.CD' },
        ],
    },
    {
        iso: 'ZAF', ar: 'جنوب أفريقيا', en: 'South Africa', region: 'S', status: 'member', flag: flagZAF, mapLabel: 'بريتوريا (الإدارية)',
        capital: 'بريتوريا (الإدارية)، كيب تاون (التشريعية)، بلومفونتين (مقر محكمة الاستئناف العليا)', capitalCoord: [28.1881, -25.7461],
        independence: { label: 'اتحاد جنوب أفريقيا', date: '31 مايو 1910' },
        currency: 'الراند (ZAR)',
        languages: '12 لغة رسمية منها الإنجليزية والأفريكانية والزولو والكوسا',
        offices: [{ title: 'رئيس الجمهورية', name: 'سيريل رامافوزا' }, { title: 'نائب الرئيس', name: 'بول ماشاتيلي' }],
        gov: 'جمهورية برلمانية برئيس تنفيذي',
        gni: { year: 2025, value: 406212611809 }, gniPc: { year: 2025, value: 6270 },
        gdp: { year: 2025, value: 427184325997 }, mil: { year: 2025, value: 0.74 },
        animal: { ar: 'السبْرينغبوك (الغزال القافز)', kind: 'official', note: 'الحيوان الوطني بحسب الحكومة الجنوب أفريقية', src: { label: 'gov.za: الحيوان الوطني', href: 'https://www.gov.za/about-government/national-animal' } },
        known: 'أكثر اقتصادات القارة تصنيعًا، ومناجم الذهب والبلاتين، ورأس الرجاء الصالح. وفيها انتهى نظام الفصل العنصري سنة 1994 بأول انتخابات متعددة الأعراق.',
        politics: 'جمهورية برلمانية: الرئيس ينتخبه البرلمان وهو رئيس الحكومة. سيريل رامافوزا رئيسًا منذ 2018، وأُعلنت نتائج الانتخابات المحلية 2026 بحسب الحكومة في 8 نوفمبر 2026.',
        military: 'الإنفاق العسكري 0.74% من الناتج المحلي سنة 2025 (البنك الدولي).',
        sources: [
            { label: 'Wikipedia: South Africa', href: W + 'South Africa' },
            { label: 'الحكومة الجنوب أفريقية: نتائج الانتخابات المحلية 2026', href: 'https://www.gov.za/news/speeches/president-cyril-ramaphosa-announcement-2026-local-government-election-results-08-nov' },
            { label: 'الحكومة الجنوب أفريقية: الحيوان الوطني', href: 'https://www.gov.za/about-government/national-animal' },
            { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: WB + 'NY.GNP.ATLS.CD' },
        ],
    },
    {
        iso: 'SYC', ar: 'سيشل', en: 'Seychelles', region: 'E', status: 'member', flag: flagSYC,
        capital: 'فيكتوريا', capitalCoord: [55.4525, -4.6231],
        independence: { label: 'الاستقلال عن بريطانيا', date: '29 يونيو 1976' },
        currency: 'الروبية السيشيلية (SCR)',
        languages: 'الكريولية السيشيلية والإنجليزية والفرنسية',
        offices: [{ title: 'رئيس الجمهورية', name: 'باتريك هيرميني' }, { title: 'نائب الرئيس', name: 'سباستيان بيلاي' }],
        gov: 'جمهورية رئاسية مركزية',
        gni: { year: 2025, value: 2356405509 }, gniPc: { year: 2025, value: 19200 },
        gdp: { year: 2025, value: 2387022853 }, mil: { year: 2025, value: 1.24 },
        animal: { ar: 'ببغاء سيشل الأسود', kind: 'bird', note: 'طائر وطني بحسب مؤسسة جزر سيشل؛ لم أجد إعلانًا حكوميًا منفصلًا', src: { label: 'Seychelles Islands Foundation', href: 'https://www.sif.sc/sites/default/files/downloads/SIF%20Newsletter%20April%202014.pdf' } },
        known: 'أرخبيل من 115 جزيرة في المحيط الهندي، أصغر دول أفريقيا مساحةً وسكانًا. يعتمد على السياحة وصيد التونة، ويشتهر بجزر غراند أنس وبراسلين.',
        politics: 'جمهورية رئاسية. أدى باتريك هيرميني اليمين رئيسًا سادسًا في 27 أكتوبر 2025 بعد فوزه في انتخابات أكتوبر 2025 بحسب بيت الدولة السيشيلي ورويترز.',
        military: 'الإنفاق العسكري 1.24% من الناتج المحلي سنة 2025 (البنك الدولي).',
        sources: [
            { label: 'Wikipedia: Seychelles', href: W + 'Seychelles' },
            { label: 'State House Seychelles: أداء اليمين (27 أكتوبر 2025)', href: 'https://www.statehouse.gov.sc/news/6600/dr-patrick-herminie-sworn-in-as-sixth-president-of-the-republic-of-seychelles' },
            { label: 'رويترز: هيرميني يفوز بالانتخابات (12 أكتوبر 2025)', href: 'https://www.reuters.com/world/africa/former-speaker-herminie-wins-seychelles-presidential-election-2025-10-12/' },
            { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: WB + 'NY.GNP.ATLS.CD' },
        ],
    },
    {
        iso: 'DZA', ar: 'الجزائر', en: 'Algeria', region: 'N', status: 'member', flag: flagDZA,
        capital: 'الجزائر العاصمة', capitalCoord: [3.0872, 36.7325],
        independence: { label: 'الاستقلال عن فرنسا', date: '5 يوليو 1962' },
        currency: 'الدينار الجزائري (DZD)', languages: 'العربية والأمازيغية (رسميتان)، والدارجة الجزائرية في الاستخدام اليومي',
        offices: [{ title: 'رئيس الجمهورية', name: 'عبد المجيد تبون' }, { title: 'الوزير الأول', name: 'سيفي غريب' }],
        gov: 'جمهورية شبه رئاسية مركزية',
        gni: { year: 2025, value: 277628499044 }, gniPc: { year: 2025, value: 5850 }, gdp: { year: 2025, value: 287031225987 }, mil: { year: 2025, value: 8.83 },
        animal: { ar: 'الفنك', kind: 'symbol', note: 'يُذكر كحيوان وطني في قوائم عامة، ولم أجد إعلانًا حكوميًا جزائريًا يعتمده؛ أذكره كرمز لا كحيوان رسمي.', src: { label: 'قائمة الحيوانات الوطنية', href: 'https://en.wikipedia.org/wiki/List_of_national_animals' } },
        known: 'أكبر دولة أفريقية مساحةً، والصحراء تغطي نحو أربعة أخماسها، ومن أكبر مصدّري الغاز الطبيعي في القارة.',
        politics: 'تبون رئيس منذ 2019 وأُعيد انتخابه في 2024، والحكومة يقودها سيفي غريب منذ سبتمبر 2025 (رويترز، 14 سبتمبر 2025). المؤسسة العسكرية مركز ثقل في القرار، والعلاقة مع فرنسا متوترة حول الذاكرة الاستعمارية وملف الصحراء الغربية.', military: 'الإنفاق العسكري 8.8% من الناتج المحلي سنة 2025 (البنك الدولي)، وهي من أعلى النسب في العالم؛ والجيش من أكبر جيوش القارة عددًا وعتادًا.',
        borders: 'الحدود البرية مع المغرب مغلقة منذ 1994 والخلاف حول الصحراء الغربية قائم؛ وحدود طويلة مع مالي والنيجر وليبيا وتونس وموريتانيا.',
        sources: [{ label: 'رويترز (14 سبتمبر 2025): تعيين سيفي غريب رئيسًا للوزراء', href: 'https://www.reuters.com/world/africa/algerian-president-appoints-new-prime-minister-energy-minister-2025-09-14/' }, { label: 'Wikipedia: Algeria', href: 'https://en.wikipedia.org/wiki/Algeria' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }, { label: 'مجلس الوزراء الجزائري (بيان)', href: 'https://news.radioalgerie.dz/en/node/93827' }, { label: 'CIA World Leaders: Algeria', href: 'https://www.cia.gov/resources/world-leaders/foreign-governments/algeria' }, { label: 'حكومة غريب (يوليو 2026)', href: 'https://en.wikipedia.org/wiki/Ghrieb_government' }],
    },
    {
        iso: 'TUN', ar: 'تونس', en: 'Tunisia', region: 'N', status: 'member', flag: flagTUN,
        capital: 'تونس', capitalCoord: [10.1817, 36.8064],
        independence: { label: 'الاستقلال عن فرنسا', date: '20 مارس 1956' },
        currency: 'الدينار التونسي (TND)', languages: 'العربية (رسمية)، والفرنسية واسعة في الإدارة والتعليم',
        offices: [{ title: 'رئيس الجمهورية', name: 'قيس سعيّد' }, { title: 'رئيسة الحكومة', name: 'سارة الزعفراني الزنزري' }],
        gov: 'جمهورية رئاسية مركزية',
        gni: { year: 2025, value: 53039468646 }, gniPc: { year: 2025, value: 4300 }, gdp: { year: 2025, value: 57502836548 }, mil: { year: 2025, value: 2.49 },
        known: 'دستور 1861 كان أول دستور في العالم العربي؛ واقتصاد يعتمد على السياحة والزيتون والفوسفات ويعاني أزمة مالية منذ 2021.',
        politics: 'سعيّد رئيس منذ 2019، جمّد البرلمان في 2021 ثم حكم بأوامر رئاسية وأقرّ دستور 2022. سارة الزعفراني الزنزري رئيسة الحكومة، واستقبلها سعيّد في 17 نوفمبر 2026 على خلفية ارتفاع الأسعار والنقل والصحة.', military: 'الإنفاق العسكري 2.5% من الناتج المحلي سنة 2025 (البنك الدولي)؛ جيش صغير مهني وتعاون أمني مع أوروبا في ملف الهجرة.',
        sources: [{ label: 'Wikipedia: Tunisia', href: 'https://en.wikipedia.org/wiki/Tunisia' }, { label: 'رئاسة الحكومة التونسية (17 نوفمبر 2026)', href: 'https://www.pm.gov.tn/fr/article/le-president-de-la-republique-kais-saied-recu-lundi-au-palais-de-carthage-la-cheffe-du' }, { label: 'Italpress (17 نوفمبر 2026)', href: 'https://www.italpress.com/tunisia-saied-meets-prime-minister-with-rising-prices-transport-and-healthcare-high-on-the-agenda/' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'LBY', ar: 'ليبيا', en: 'Libya', region: 'N', status: 'member', flag: flagLBY,
        capital: 'طرابلس', capitalCoord: [13.1875, 32.8875],
        independence: { label: 'الاستقلال', date: '24 ديسمبر 1951' },
        currency: 'الدينار الليبي (LYD)', languages: 'العربية (رسمية)، والأمازيغية والتبو في بعض المناطق',
        offices: [{ title: 'رئيس المجلس الرئاسي', name: 'محمد المنفي' }, { title: 'رئيس حكومة الوحدة الوطنية', name: 'عبد الحميد الدبيبة' }],
        gov: 'جمهورية انتقالية مقسمة بين حكومتين',
        gni: { year: 2025, value: 54068321266 }, gniPc: { year: 2025, value: 7250 }, gdp: { year: 2025, value: 48098909614 }, mil: { year: 2023, value: 3.57 },
        known: 'أكبر احتياطي نفطي مثبت في أفريقيا؛ وانقسام سياسي بين طرابلس والشرق منذ 2014.',
        politics: 'لا دستور دائم ولا انتخابات وطنية: حكومة الوحدة الوطنية برئاسة الدبيبة في طرابلس، وحكومة منافسة مدعومة من مجلس النواب في الشرق، والمجلس الرئاسي برئاسة المنفي بينهما. في نوفمبر 2026 حذّر الدبيبة من جرّ ليبيا إلى صراعات خارجية، ووقّعت ليبيا ومصر تسع اتفاقيات في القاهرة.', military: 'الإنفاق العسكري 3.6% من الناتج المحلي سنة 2023، وهي آخر سنة متاحة لهذا المؤشر في مجموعة بيانات البنك الدولي؛ والقوات مقسمة بين تشكيلات رسمية وميليشيات.',
        borders: 'حدود مع مصر وتونس والجزائر والنيجر وتشاد والسودان، وظهر ملف ترسيم الحدود البحرية مع مصر في محادثات نوفمبر 2026.',
        sources: [{ label: 'Wikipedia: Libya', href: 'https://en.wikipedia.org/wiki/Libya' }, { label: 'Almarsad (28 نوفمبر 2026)', href: 'https://en.almarsad.co/amgheeb-suspects-understanding-al-menfi-dbeibah-derail-africa-turkey-summit/' }, { label: 'The National (19 نوفمبر 2026)', href: 'https://www.thenationalnews.com/news/mena/2026/11/19/libyan-prime-minister-arrives-in-cairo-for-talks-amid-maritime-dispute/' }, { label: 'The Libya Observer (24 نوفمبر 2026)', href: 'https://libyaobserver.ly/news/pm-dbeibah-warns-against-dragging-libya-foreign-conflicts' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'SDN', ar: 'السودان', en: 'Sudan', region: 'N', status: 'member', flag: flagSDN,
        capital: 'الخرطوم', capitalCoord: [32.5, 15.6],
        independence: { label: 'الاستقلال عن بريطانيا ومصر', date: '1 يناير 1956' },
        currency: 'الجنيه السوداني (SDG)', languages: 'العربية والإنجليزية (رسميتان)، وأكثر من مئة لغة محلية',
        offices: [{ title: 'رئيس مجلس السيادة الانتقالي', name: 'عبد الفتاح البرهان' }, { title: 'رئيس الوزراء', name: 'كامل إدريس' }],
        gov: 'جمهورية اتحادية تحت حكم عسكري',
        gni: { year: 2025, value: 46322247659 }, gniPc: { year: 2025, value: 900 }, gdp: { year: 2025, value: 60162634574 }, mil: { year: 2021, value: 0.93 },
        known: 'أكبر دولة أفريقية مساحةً قبل انفصال الجنوب في 2011؛ والتقاء النيلين عند الخرطوم، وذهب وأرض زراعية واسعة.',
        politics: 'حرب منذ أبريل 2023 بين الجيش السوداني وقوات الدعم السريع ألحقت دمارًا واسعًا ونزوحًا بملايين. البرهان رئيس مجلس السيادة، وعيّن كامل إدريس رئيسًا للوزراء في 2025، وأكّدت الحكومة في 26 نوفمبر 2026 تفاهمات مع القاهرة لإعادة البناء.', military: 'الإنفاق العسكري 0.9% من الناتج المحلي سنة 2021، آخر سنة متاحة لهذا المؤشر؛ والأرقام الحالية غير موثوقة بسبب الحرب.',
        borders: 'حدود مع مصر وليبيا وتشاد وجمهورية أفريقيا الوسطى وجنوب السودان وإثيوبيا وإريتريا؛ ومثلث حلايب محل خلاف مع مصر.',
        sources: [{ label: 'Wikipedia: Sudan', href: 'https://en.wikipedia.org/wiki/Sudan' }, { label: 'حكومة السودان (26 نوفمبر 2026)', href: 'https://sudan.gov.sd/' }, { label: 'Al Jazeera (19 مايو 2025)', href: 'https://www.aljazeera.com/news/2025/5/19/sudans-army-leader-al-burhan-appoints-former-un-official-as-prime-minister' }, { label: 'الرئاسة المصرية (24 نوفمبر 2026)', href: 'https://sis.gov.eg/en/media-center/news/cairo-khartoum-reaffirm-commitment-to-restoring-stability-reject-threats-to-sudans-unity/' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'SSD', ar: 'جنوب السودان', en: 'South Sudan', region: 'E', status: 'member', flag: flagSSD,
        capital: 'جوبا', capitalCoord: [31.5825, 4.8539],
        independence: { label: 'الاستقلال عن السودان', date: '9 يوليو 2011' },
        currency: 'الجنيه الجنوب سوداني (SSP)', languages: 'الإنجليزية (رسمية)، والعربية الجوبية لغة تواصل واسعة',
        offices: [{ title: 'رئيس الجمهورية', name: 'سلفا كير' }, { title: 'النائب الأول للرئيس', name: 'شاغر' }],
        gov: 'جمهورية رئاسية اتحادية في حكومة انتقالية',
        gni: null, gniPc: null, gdp: null, mil: { year: 2025, value: 3.42 },
        incomeNote: 'آخر بيانات متاحة لهذه السلسلة في البنك الدولي تعود إلى 2015، ولا أرقام بعدها؛ لذلك لا أضع رقمًا.',
        known: 'أحدث دولة معترف بها في العالم (2011)؛ وأول مصدّر للنفط يعتمد على أنبوب الشمال عبر السودان للتصدير.',
        politics: 'كير رئيس منذ الاستقلال. في سبتمبر 2026 حلّ الحكومة الانتقالية وأقال كل نواب الرئيس بمن فيهم ريك ماشار، المحتجز والموجّه إليه تهمة الخيانة، فبقي منصب النائب الأول شاغرًا. كانت أول انتخابات وطنية منذ الاستقلال مقررة في 22 ديسمبر 2026 ثم أجّلتها اللجنة الوطنية للانتخابات إلى 11 فبراير 2027 (أسوشيتد برس، 14 نوفمبر 2026)، وحزب ماشار أعلن عدم المشاركة، والأمم المتحدة تحذّر من عنف ونزوح جديدين.', military: 'الإنفاق العسكري 3.4% من الناتج المحلي سنة 2025 (البنك الدولي)؛ والجيش يواجه جماعات مسلحة وتنشر الأمم المتحدة قوة لحفظ السلام.',
        borders: 'حدود مع السودان وإثيوبيا وكينيا وأوغندا وجمهورية الكونغو الديمقراطية وجمهورية أفريقيا الوسطى؛ ومنطقة أبيي محل خلاف مع السودان.',
        sources: [{ label: 'Wikipedia: South Sudan', href: 'https://en.wikipedia.org/wiki/South_Sudan' }, { label: 'BBC (23 سبتمبر 2026)', href: 'https://www.bbc.com/news/articles/c8750ykkglq1o' }, { label: 'UN News (10 نوفمبر 2026)', href: 'https://news.un.org/en/story/2026/11/1168774' }, { label: 'OHCHR (27 أكتوبر 2026)', href: 'https://www.ohchr.org/en/press-releases/2026/10/south-sudan-un-commission-calls-general-assembly-take-urgent-collective' }, { label: 'البنك الدولي: الإنفاق العسكري', href: 'https://data.worldbank.org/indicator/MS.MIL.XPND.GD.ZS' }],
    },
    {
        iso: 'SOM', ar: 'الصومال', en: 'Somalia', region: 'E', status: 'member', flag: flagSOM,
        capital: 'مقديشو', capitalCoord: [45.3419, 2.0392],
        independence: { label: 'استقلال واتحاد الشطرين', date: '1 يوليو 1960' },
        currency: 'الشلن الصومالي (SOS)', languages: 'الصومالية والعربية (رسميتان)',
        offices: [{ title: 'رئيس الجمهورية', name: 'حسن شيخ محمود' }, { title: 'رئيس الوزراء', name: 'حمزة عبدي بري' }],
        gov: 'جمهورية برلمانية اتحادية بدستور مؤقت',
        gni: { year: 2025, value: 12527631434 }, gniPc: { year: 2025, value: 640 }, gdp: { year: 2025, value: 12995200000 }, mil: { year: 2025, value: 1.54 },
        animal: { ar: 'النمر', kind: 'symbol', note: 'يُذكر كحيوان وطني في قوائم عامة، ولم أجد إعلانًا حكوميًا صوماليًا يعتمده؛ أذكره كرمز لا كحيوان رسمي.', src: { label: 'قائمة الحيوانات الوطنية', href: 'https://en.wikipedia.org/wiki/List_of_national_animals' } },
        known: 'أطول ساحل في البر الأفريقي؛ ومجتمع رعوي وتجاري، وحركة الشباب تشكّل تحديًا أمنيًا منذ 2006.',
        politics: 'المحكمة العليا قضت في 5 نوفمبر 2026 بأن ولاية الرئيس انتهت، ورفضت تطبيق تعديل تمديد الولايات من أربع إلى خمس سنوات على شاغلي المناصب الحاليين، وأمرت بانتخابات خلال 90 يومًا وأمهلت القادة السياسيين 30 يومًا للاتفاق على طريقتها، وقصّرت الحكومة على تسيير الأعمال. جاء الحكم بعد يوم من إقالة الرئيس رئيس المحكمة العليا، ورفضت المحكمة الإقالة معتبرةً إياها مخالفة للدستور (أسوشيتد برس، اطّلعت على نص الحكم).', military: 'الإنفاق العسكري 1.5% من الناتج المحلي سنة 2025 (البنك الدولي)؛ والجيش الوطني مدعوم بقوات إقليمية في عمليات ضد حركة الشباب.',
        borders: 'حدود مع إثيوبيا وكينيا وجيبوتي؛ وأرض الصومال في الشمال الغربي تُدار ككيان منفصل وتُعرض في هذا الأطلس منفصلة.',
        sources: [{ label: 'Wikipedia: Somalia', href: 'https://en.wikipedia.org/wiki/Somalia' }, { label: 'AP (6 نوفمبر 2026)', href: 'https://apnews.com/article/somalia-elections-security-political-judicial-constitutional-0beacddf6ba0ef748fc99be4b45e0051' }, { label: 'JURIST (9 نوفمبر 2026)', href: 'https://www.jurist.org/news/2026/11/somalia-supreme-court-rules-presidents-term-expired-orders-elections-within-90-days/' }, { label: 'BBC (6 نوفمبر 2026)', href: 'https://www.bbc.com/news/articles/c977ppnezep6o' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'DJI', ar: 'جيبوتي', en: 'Djibouti', region: 'E', status: 'member', flag: flagDJI,
        capital: 'جيبوتي', capitalCoord: [43.1481, 11.5944],
        independence: { label: 'الاستقلال عن فرنسا', date: '27 يونيو 1977' },
        currency: 'الفرنك الجيبوتي (DJF)', languages: 'العربية والفرنسية (رسميتان)، والصومالية والعفرية في الاستخدام اليومي',
        offices: [{ title: 'رئيس الجمهورية', name: 'إسماعيل عمر جيله' }, { title: 'رئيس الوزراء', name: 'عبد القادر كامل محمد' }],
        gov: 'جمهورية رئاسية مركزية',
        gni: { year: 2025, value: 4693245133 }, gniPc: { year: 2025, value: 3960 }, gdp: { year: 2025, value: 4624533092 }, mil: null,
        known: 'موقع على مضيق باب المندب؛ وقواعد عسكرية أجنبية وميناء دورالِه للحاويات والتصدير.',
        politics: 'جيله رئيس منذ 1999، وأُعيد انتخابه في أبريل 2026، وأعلن المجلس الدستوري فوزه بنسبة 97.01% في النتائج النهائية، بعد أن كانت النتائج الأولية المنقولة عن الإعلام الرسمي قد أشارت إلى 97.8%؛ والمعارضة شكّكت في نزاهة الاقتراع.', military: 'لا تتوفر بيانات للإنفاق العسكري في مجموعة البنك الدولي لهذا البلد؛ والبلد يستضيف قواعد أجنبية ويؤمّن ميناءه للتصدير الإقليمي.',
        borders: 'حدود مع إريتريا وإثيوبيا والصومال؛ وخلاف حدودي قديم مع إريتريا حول منطقة رأس دوميرة.',
        sources: [{ label: 'Wikipedia: Djibouti', href: 'https://en.wikipedia.org/wiki/Djibouti' }, { label: 'المجلس الدستوري الجيبوتي (أبريل 2026)', href: 'https://www.conseil-constitutionnel.dj/le-conseil-constitutionnel-proclame-les-resultats-definitifs-de-lelection-presidentielle-2026-ismail-omar-guelleh-reelu-avec-9701-des-suffrages-dans-un-scrutin-a-forte-participation/' }, { label: 'Reuters (11 أبريل 2026)', href: 'https://www.reuters.com/world/africa/djibouti-president-wins-election-with-978-vote-state-media-says-2026-04-11/' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'ERI', ar: 'إريتريا', en: 'Eritrea', region: 'E', status: 'member', flag: flagERI,
        capital: 'أسمرة', capitalCoord: [38.9411, 15.3358],
        independence: { label: 'الاستقلال عن إثيوبيا', date: '24 مايو 1993' },
        currency: 'النقفة (ERN)', languages: 'التغرينية والعربية والإنجليزية في العمل الرسمي؛ ولا توجد لغة رسمية معلنة',
        offices: [{ title: 'رئيس الدولة', name: 'إسياس أفورقي' }],
        gov: 'جمهورية رئاسية بنظام الحزب الواحد',
        gni: null, gniPc: null, gdp: null, mil: null,
        animal: { ar: 'الجمل العربي', kind: 'symbol', note: 'يُذكر كحيوان وطني في قوائم عامة، ولم أجد إعلانًا حكوميًا إريتريًا يعتمده؛ أذكره كرمز لا كحيوان رسمي.', src: { label: 'قائمة الحيوانات الوطنية', href: 'https://en.wikipedia.org/wiki/List_of_national_animals' } },
        incomeNote: 'آخر بيانات متاحة لهذه السلسلة في البنك الدولي تعود إلى 2011، ولا أرقام بعدها؛ لذلك لا أضع رقمًا.',
        known: 'استقلت بعد حرب ثلاثين عامًا؛ ومن أكثر الاقتصادات انغلاقًا في العالم، والخدمة الوطنية مفتوحة لأجل غير مسمى.',
        politics: 'أفورقي في السلطة منذ 1993 ولم تُجرَ انتخابات وطنية؛ والبرلمان عيّنه الحزب الواحد. في أكتوبر 2026 حذّرت بريطانيا من قيود على التأشيرات بسبب ملفات حقوق الإنسان والهجرة.', military: 'لا تتوفر بيانات للإنفاق العسكري في مجموعة البنك الدولي؛ والبلد شديد العسكرة وتُفرض الخدمة الوطنية لأجل غير مسمى.',
        borders: 'حدود مع السودان وإثيوبيا وجيبوتي؛ وخلاف حدودي مع جيبوتي حول رأس دوميرة، وحدود مع إثيوبيا لم تُرسَّم بالكامل بعد حرب 1998-2000.',
        sources: [{ label: 'Wikipedia: Eritrea', href: 'https://en.wikipedia.org/wiki/Eritrea' }, { label: 'Shabait (29 أكتوبر 2026)', href: 'https://shabait.com/2026/10/29/sputnik-africa-interview-with-president-isaias/' }, { label: 'The Guardian (15 أكتوبر 2026)', href: 'https://www.theguardian.com/world/2026/oct/15/eritrea-repressive-secretive-uk-asylum-returns' }, { label: 'DFAT: Eritrea heads of government', href: 'https://www.dfat.gov.au/geo/heads-of-government/eritrea' }],
    },
    {
        iso: 'BEN', ar: 'بنين', en: 'Benin', region: 'W', status: 'member', flag: flagBEN,
        capital: 'بورتو نوفو', capitalCoord: [2.605, 6.4972],
        independence: { label: 'الاستقلال عن فرنسا', date: '1 أغسطس 1960' },
        currency: 'فرنك غرب أفريقيا (XOF)', languages: 'الفرنسية (رسمية)، والفون واليوروبا في الاستخدام الواسع',
        offices: [{ title: 'رئيس الجمهورية', name: 'روموالد وادانيي' }, { title: 'نائبة الرئيس', name: 'مريم شابي تالاتا' }],
        gov: 'جمهورية رئاسية مركزية',
        gni: { year: 2025, value: 23705888863 }, gniPc: { year: 2025, value: 1600 }, gdp: { year: 2025, value: 24566420904 }, mil: { year: 2025, value: 0.89 },
        known: 'ميناء كوتونو شريان الاقتصاد، وتاريخ مملكة داهومي وموطن الفودون؛ وتعرّف بانتقالات سلطة سلمية منذ 1990.',
        politics: 'وادانيي، وزير المالية السابق، تولى الرئاسة في 24 مايو 2026 بعد فوز كاسح في الانتخابات، خلفًا لباتريس تالون الذي أنهى ولايتين. يواجه امتداد هجمات الجماعات المسلحة من الساحل إلى شمال البلاد.', military: 'الإنفاق العسكري 0.89% من الناتج المحلي سنة 2025 (البنك الدولي)؛ والجيش منشغل بتأمين الحدود الشمالية ضد امتداد جماعات الساحل.',
        borders: 'حدود مع نيجيريا والنيجر وبوركينا فاسو وتوغو.',
        sources: [{ label: 'Reuters (24 مايو 2026)', href: 'https://www.reuters.com/world/africa/benins-wadagni-takes-office-vows-better-living-standards-security-2026-05-24/' }, { label: 'RFI (25 مايو 2026)', href: 'https://www.rfi.fr/en/africa/20260525-wadagni-wastes-no-time-forming-new-benin-government-after-landslide-win' }, { label: 'حكومة بنين: أعضاء الحكومة', href: 'https://www.gouv.bj/membres/' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'BFA', ar: 'بوركينا فاسو', en: 'Burkina Faso', region: 'W', status: 'member', flag: flagBFA,
        capital: 'واجادوغو', capitalCoord: [-1.5275, 12.3686],
        independence: { label: 'الاستقلال عن فرنسا', date: '5 أغسطس 1960' },
        currency: 'فرنك غرب أفريقيا (XOF)', languages: 'الفرنسية (رسمية)، والموري والديولا والفولفولدي',
        offices: [{ title: 'الرئيس الانتقالي', name: 'إبراهيم تراوري' }],
        gov: 'جمهورية تحت مجلس عسكري انتقالي',
        gni: { year: 2025, value: 23552325383 }, gniPc: { year: 2025, value: 980 }, gdp: { year: 2025, value: 27627297461 }, mil: { year: 2025, value: 3.3 },
        known: 'مهرجان فيسباكو السينمائي في واجادوغو، وذهب؛ ومعارك مع جماعات مسلحة منذ 2015.',
        politics: 'تراوري في السلطة منذ انقلاب سبتمبر 2022، ومجلس الوزراء انعقد في 19 نوفمبر 2026 بحسب رئاسة فاسو. انسحب مع مالي والنيجر من إيكواس إلى تحالف دول الساحل، وقرّب العلاقة مع روسيا.', military: 'الإنفاق العسكري 3.3% من الناتج المحلي سنة 2025 (البنك الدولي)؛ ويعتمد الجيش أيضًا على متطوعين محليين في مواجهة الجماعات المسلحة.',
        borders: 'حدود مع مالي والنيجر وبنين وتوغو وغانا وساحل العاج.',
        sources: [{ label: 'رئاسة فاسو: مجلس الوزراء (19 نوفمبر 2026)', href: 'https://www.presidencedufaso.bf/conseil-des-ministres-du-19-novembre-2026/' }, { label: 'CIA World Leaders: Burkina Faso', href: 'https://www.cia.gov/resources/government/burkina-faso' }, { label: 'Wikipedia: Burkina Faso', href: 'https://en.wikipedia.org/wiki/Burkina_Faso' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'CPV', ar: 'الرأس الأخضر', en: 'Cape Verde', region: 'W', status: 'member', flag: flagCPV,
        capital: 'برايا', capitalCoord: [-23.509, 14.918],
        independence: { label: 'الاستقلال عن البرتغال', date: '5 يوليو 1975' },
        currency: 'إسكودو الرأس الأخضر (CVE)', languages: 'البرتغالية (رسمية)، والكريول الرأس أخضري لغة يومية',
        offices: [{ title: 'رئيس الجمهورية', name: 'خوسيه ماريا نيفيش' }, { title: 'رئيس الوزراء', name: 'فرانشيسكو كارفاليو' }],
        gov: 'جمهورية شبه رئاسية',
        gni: { year: 2025, value: 2945505320 }, gniPc: { year: 2025, value: 5590 }, gdp: { year: 2025, value: 3056630435 }, mil: { year: 2025, value: 0.66 },
        known: 'أرخبيل بركاني قبالة السنغال؛ وسياحة وتحويلات المهاجرين، ومن أكثر ديمقراطيات القارة استقرارًا.',
        politics: 'نيفيش فاز بولاية ثانية في انتخابات نوفمبر 2026 بحسب النتائج الأولية (رويترز، 16 نوفمبر 2026)، والحكومة يقودها فرانشيسكو كارفاليو منذ يونيو 2026.', military: 'الإنفاق العسكري 0.66% من الناتج المحلي سنة 2025 (البنك الدولي)؛ ولا جيش كبير، والتعاون الأمني البحري أولوية.',
        borders: 'دولة جزرية بلا حدود برية؛ أقرب اليابسة السنغال شرقًا.',
        sources: [{ label: 'Reuters (16 نوفمبر 2026)', href: 'https://www.reuters.com/5f374b32b07b/world/cape-verde-president-neves-wins-second-term-provisional-election-results-show-2026-11-16/' }, { label: 'حكومة الرأس الأخضر: رئيس الوزراء', href: 'https://www.governo.cv/primeiro-ministro-e-ministro-das-financas/' }, { label: 'Wikipedia: Cape Verde', href: 'https://en.wikipedia.org/wiki/Cape_Verde' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'CIV', ar: 'ساحل العاج', en: 'Côte d\'Ivoire', region: 'W', status: 'member', flag: flagCIV,
        capital: 'ياموسوكرو', capitalCoord: [-5.2742, 6.8161],
        independence: { label: 'الاستقلال عن فرنسا', date: '7 أغسطس 1960' },
        currency: 'فرنك غرب أفريقيا (XOF)', languages: 'الفرنسية (رسمية)، وأكثر من ستين لغة محلية',
        offices: [{ title: 'رئيس الجمهورية', name: 'الحسن وتارا' }, { title: 'رئيس الوزراء', name: 'روبرت بوغريه مامبي' }],
        gov: 'جمهورية رئاسية مركزية',
        gni: { year: 2025, value: 90950348318 }, gniPc: { year: 2025, value: 2780 }, gdp: { year: 2025, value: 99773555666 }, mil: { year: 2025, value: 0.77 },
        known: 'أكبر منتج للكاكاو في العالم، وأبيدجان مركز اقتصادي لغرب أفريقيا الفرنكوفونية.',
        politics: 'وتارا فاز بولاية رابعة في أكتوبر 2025 وسط جدل حول استبعاد معارضين، وأعاد تعيين روبرت بوغريه مامبي رئيسًا للوزراء في يناير 2026 بحسب موقع رئاسة الوزراء.', military: 'الإنفاق العسكري 0.77% من الناتج المحلي سنة 2025 (البنك الدولي)؛ وأعيد بناء الجيش بعد أزمة 2010-2011.',
        borders: 'حدود مع ليبيريا وغينيا ومالي وبوركينا فاسو وغانا.',
        sources: [{ label: 'رئاسة الوزراء الإيفوارية (يناير 2026)', href: 'https://www.primature.ci/actualite/primature-le-premier-ministre-robert-beugre-mambe-reconduit-a-la-tete-du-gouvernement' }, { label: 'Africanews (21 يناير 2026)', href: 'https://www.africanews.com/2026/01/21/ivory-coast-robert-beugre-mambe-reappointed-as-prime-minister/' }, { label: 'Wikipedia: Ivory Coast', href: 'https://en.wikipedia.org/wiki/Ivory_Coast' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'GMB', ar: 'غامبيا', en: 'Gambia', region: 'W', status: 'member', flag: flagGMB,
        capital: 'بانجول', capitalCoord: [-16.5753, 13.4542],
        independence: { label: 'الاستقلال عن بريطانيا', date: '18 فبراير 1965' },
        currency: 'الدالاسي (GMD)', languages: 'الإنجليزية (رسمية)، والماندينكا والولوف والفولا',
        offices: [{ title: 'رئيس الجمهورية', name: 'آداما بارو' }, { title: 'نائب الرئيس', name: 'محمد جالو' }],
        gov: 'جمهورية رئاسية مركزية',
        gni: { year: 2025, value: 2615159025 }, gniPc: { year: 2025, value: 930 }, gdp: { year: 2025, value: 2593673988 }, mil: { year: 2025, value: 0.57 },
        animal: { ar: 'الضبع المرقط', kind: 'symbol', note: 'يُذكر كحيوان وطني في قوائم عامة، ولم أجد إعلانًا حكوميًا غامبيًا يعتمده؛ أذكره كرمز لا كحيوان رسمي.', src: { label: 'قائمة الحيوانات الوطنية', href: 'https://en.wikipedia.org/wiki/List_of_national_animals' } },
        known: 'أصغر دولة في بر أفريقيا تحيط بها السنغال؛ نهر غامبيا وسياحة شاطئية.',
        politics: 'بارو رئيس منذ 2017 بعد أزمة انتقال السلطة من يحيى جامع. الانتخابات الرئاسية القادمة محددة في 5 ديسمبر 2026 بحسب إحاطة اللجنة الانتخابية المستقلة في 14 نوفمبر 2026.', military: 'الإنفاق العسكري 0.57% من الناتج المحلي سنة 2025 (البنك الدولي)؛ وتوجد قوة إيكواس احتياطية منذ أزمة 2017.',
        borders: 'تحيط بها السنغال من كل الجهات عدا ساحل الأطلسي.',
        sources: [{ label: 'اللجنة الانتخابية المستقلة (14 نوفمبر 2026)', href: 'https://iec.gm/presidential-election-2026-status-of-nomination-of-candidates-media-briefing/' }, { label: 'رئاسة غامبيا: الحكومة', href: 'https://op.gov.gm/cabinet' }, { label: 'Wikipedia: The Gambia', href: 'https://en.wikipedia.org/wiki/The_Gambia' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'GHA', ar: 'غانا', en: 'Ghana', region: 'W', status: 'member', flag: flagGHA,
        capital: 'أكرا', capitalCoord: [-0.2, 5.55],
        independence: { label: 'الاستقلال عن بريطانيا', date: '6 مارس 1957' },
        currency: 'السيدي (GHS)', languages: 'الإنجليزية (رسمية)، والتوي والأكان',
        offices: [{ title: 'رئيس الجمهورية', name: 'جون دراماني ماهاما' }, { title: 'نائبة الرئيس', name: 'جين نانا أوبوكو-أجيمانغ' }],
        gov: 'جمهورية رئاسية مركزية',
        gni: { year: 2025, value: 92262900069 }, gniPc: { year: 2025, value: 2630 }, gdp: { year: 2025, value: 114209905279 }, mil: { year: 2025, value: 0.48 },
        known: 'أول دولة في أفريقيا جنوب الصحراء تنال استقلالها (1957)؛ ذهب وكاكاو ونفط، وتداول سلمي للسلطة.',
        politics: 'ماهاما عاد إلى الرئاسة في يناير 2025 بعد فوزه في انتخابات ديسمبر 2024، وحكومته تعمل منذ 2025 بحسب موقع الرئاسة؛ والأولوية خفض التضخم بعد أزمة الدين.', military: 'الإنفاق العسكري 0.48% من الناتج المحلي سنة 2025 (البنك الدولي)؛ وجيش محترف مشارك في قوات حفظ السلام.',
        borders: 'حدود مع ساحل العاج وبوركينا فاسو وتوغو.',
        sources: [{ label: 'رئاسة غانا', href: 'https://presidency.gov.gh/' }, { label: 'حكومة ماهاما منذ 2025', href: 'https://en.wikipedia.org/wiki/Mahama_government_from_2025' }, { label: 'Wikipedia: Ghana', href: 'https://en.wikipedia.org/wiki/Ghana' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'GIN', ar: 'غينيا', en: 'Guinea', region: 'W', status: 'member', flag: flagGIN,
        capital: 'كوناكري', capitalCoord: [-13.7122, 9.5092],
        independence: { label: 'الاستقلال عن فرنسا', date: '2 أكتوبر 1958' },
        currency: 'الفرنك الغيني (GNF)', languages: 'الفرنسية (رسمية)، والسوسو والبولار والمالينكي',
        offices: [{ title: 'رئيس الجمهورية', name: 'مامادي دومبويا' }, { title: 'رئيس الوزراء', name: 'باه أوري' }],
        gov: 'جمهورية رئاسية مركزية',
        gni: { year: 2025, value: 26169739416 }, gniPc: { year: 2025, value: 1730 }, gdp: { year: 2025, value: 28346024753 }, mil: { year: 2025, value: 2.03 },
        known: 'أكبر احتياطي بوكسيت في العالم، ومناجم حديد سيماندو العملاقة التي بدأت التصدير.',
        politics: 'دومبويا قائد انقلاب 2021، أُقسم رئيسًا منتخبًا في يناير 2026 بعد فوزه في الانتخابات (أسوشيتد برس/بي بي سي)، وائتلافه فاز بأغلبية برلمانية في يونيو 2026 (رويترز).', military: 'الإنفاق العسكري 2% من الناتج المحلي سنة 2025 (البنك الدولي)؛ والجيش يقوده ضباط الانقلاب السابقون.',
        borders: 'حدود مع غينيا بيساو والسنغال ومالي وساحل العاج وليبيريا وسيراليون.',
        sources: [{ label: 'AP (17 يناير 2026)', href: 'https://apnews.com/article/guinea-inauguration-doumbouya-4f26f38528646e5c3913bb8461f17a00' }, { label: 'Reuters (5 يونيو 2026)', href: 'https://www.reuters.com/world/africa/guinea-presidents-coalition-wins-legislative-majority-results-show-2026-06-05/' }, { label: 'BBC (17 يناير 2026)', href: 'https://www.bbc.com/news/articles/cpv70mek448o' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'GNB', ar: 'غينيا بيساو', en: 'Guinea-Bissau', region: 'W', status: 'member', flag: flagGNB,
        capital: 'بيساو', capitalCoord: [-15.5833, 11.86],
        independence: { label: 'إعلان الاستقلال', date: '24 سبتمبر 1973' },
        currency: 'فرنك غرب أفريقيا (XOF)', languages: 'البرتغالية (رسمية)، والكريول الغيني لغة يومية',
        offices: [{ title: 'الرئيس الانتقالي', name: 'الجنرال هورتا نتام' }, { title: 'رئيس الوزراء', name: 'إليديو فييرا تي' }],
        gov: 'جمهورية تحت مجلس عسكري انتقالي',
        gni: { year: 2025, value: 2445367433 }, gniPc: { year: 2025, value: 1090 }, gdp: { year: 2025, value: 2527930273 }, mil: { year: 2025, value: 0.89 },
        known: 'جزر بيجاغوس المحمية، والكاجو؛ وتاريخ انقلابات متكرر.',
        politics: 'الجيش أطاح بالرئيس أمباالو في نوفمبر 2025 بعد ثلاثة أيام من انتخابات متنازع عليها. الرئيس الانتقالي الجنرال هورتا نتام أرجأ الانتخابات من 6 ديسمبر 2026 إلى 26 نوفمبر 2028 (بي بي سي/أسوشيتد برس، 26-27 نوفمبر 2026).', military: 'الإنفاق العسكري 0.89% من الناتج المحلي سنة 2025 (البنك الدولي)؛ والجيش هو اللاعب السياسي الأول تاريخيًا.',
        borders: 'حدود مع السنغال وغينيا، وجزر بيجاغوس في الأطلسي.',
        sources: [{ label: 'BBC (27 نوفمبر 2026)', href: 'https://www.bbc.com/news/articles/cm879e5yxjq5o' }, { label: 'AP (26 نوفمبر 2026)', href: 'https://apnews.com/article/bissau-elections-guineabissau-2d79de9288a79740c0bce093c004a14c' }, { label: 'Reuters (26 نوفمبر 2026)', href: 'https://www.reuters.com/5f374b32b07b/world/africa/guinea-bissau-delays-elections-extending-military-led-transition-year-after-coup-2026-11-26/' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'LBR', ar: 'ليبيريا', en: 'Liberia', region: 'W', status: 'member', flag: flagLBR,
        capital: 'مونروفيا', capitalCoord: [-10.8014, 6.3133],
        independence: { label: 'إعلان الاستقلال', date: '26 يوليو 1847' },
        currency: 'الدولار الليبيري (LRD)؛ والدولار الأمريكي متداول', languages: 'الإنجليزية (رسمية)',
        offices: [{ title: 'رئيس الجمهورية', name: 'جوزيف بواكاي' }, { title: 'نائب الرئيس', name: 'جيرمايا كونغ' }],
        gov: 'جمهورية رئاسية مركزية',
        gni: { year: 2025, value: 4756570606 }, gniPc: { year: 2025, value: 830 }, gdp: { year: 2025, value: 5245938900 }, mil: { year: 2025, value: 0.85 },
        known: 'أقدم جمهورية في أفريقيا (1847) أسسها عبيد أمريكيون محررون؛ ومطاط، ومن أكبر سجلات الأعلام البحرية.',
        politics: 'بواكاي رئيس منذ يناير 2024؛ وأجرى تعيينات وتعديلات حكومية في نوفمبر 2026 بحسب القصر الرئاسي، وطالب الوزراء علنًا برفع الأداء.', military: 'الإنفاق العسكري 0.85% من الناتج المحلي سنة 2025 (البنك الدولي)؛ وأعيد بناء الجيش بعد الحرب الأهلية بدعم دولي.',
        borders: 'حدود مع سيراليون وغينيا وساحل العاج.',
        sources: [{ label: 'القصر الرئاسي الليبيري (11 نوفمبر 2026)', href: 'https://www.emansion.gov.lr/media/press-release/president-boakai-makes-new-appointments-across-government' }, { label: 'Wikipedia: Liberia', href: 'https://en.wikipedia.org/wiki/Liberia' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'MLI', ar: 'مالي', en: 'Mali', region: 'W', status: 'member', flag: flagMLI,
        capital: 'باماكو', capitalCoord: [-8.0028, 12.6392],
        independence: { label: 'الاستقلال عن فرنسا', date: '20 يونيو 1960' },
        currency: 'فرنك غرب أفريقيا (XOF)', languages: 'الفرنسية لغة العمل، وثلاث عشرة لغة وطنية منها البامبارا',
        offices: [{ title: 'الرئيس الانتقالي', name: 'أسيمي غويتا' }, { title: 'رئيس الوزراء (مؤقتًا)', name: 'عبد الله مايغا' }],
        gov: 'جمهورية تحت مجلس عسكري انتقالي',
        gni: { year: 2025, value: 28294760029 }, gniPc: { year: 2025, value: 1120 }, gdp: { year: 2025, value: 30069148581 }, mil: { year: 2025, value: 3.87 },
        known: 'تمبكتو التاريخية، وذهب (من أكبر منتجي القارة)، وحرب ضد جماعات مسلحة منذ 2012.',
        politics: 'غويتا في السلطة منذ انقلابَي 2020 و2021، وعضو في تحالف دول الساحل مع بوركينا فاسو والنيجر بعد الانسحاب من إيكواس؛ وحضر قمة روسيا-أفريقيا في نوفمبر 2026 (ماليجيت).', military: 'الإنفاق العسكري 3.9% من الناتج المحلي سنة 2025 (البنك الدولي)؛ والجيش يقاتل جماعات مسلحة في الشمال والوسط بدعم شركاء جدد.',
        borders: 'حدود مع الجزائر والنيجر وبوركينا فاسو وساحل العاج وغينيا والسنغال وموريتانيا.',
        sources: [{ label: 'Malijet (1 نوفمبر 2026)', href: 'https://malijet.com/a_la_une_du_mali/312620-mali-assimi-goita-de-retour-a-bamako-apres-le-sommet-russi.html' }, { label: 'Maliweb (24 نوفمبر 2026)', href: 'https://www.maliweb.net/en/mali/mali-morocco-cooperation-abdoulaye-maiga-and-the-moroccan-ambassador-3121873.html' }, { label: 'CIA World Leaders: Mali', href: 'https://www.cia.gov/resources/government/mali/' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'MRT', ar: 'موريتانيا', en: 'Mauritania', region: 'W', status: 'member', flag: flagMRT,
        capital: 'نواكشوط', capitalCoord: [-15.9725, 18.0853],
        independence: { label: 'الاستقلال عن فرنسا', date: '28 نوفمبر 1960' },
        currency: 'الأوقية (MRU)', languages: 'العربية (رسمية)، والفرنسية في الإدارة، والبولارية والسوننكية والولوفية',
        offices: [{ title: 'رئيس الجمهورية', name: 'محمد ولد الغزواني' }, { title: 'رئيس الوزراء', name: 'المختار ولد أجاي' }],
        gov: 'جمهورية إسلامية شبه رئاسية',
        gni: { year: 2025, value: 11765197592 }, gniPc: { year: 2025, value: 2210 }, gdp: { year: 2025, value: 11679910946 }, mil: { year: 2025, value: 2.75 },
        known: 'حديد وأسماك وغاز مشروع السلحفاة الكبير؛ وجسر بين المغرب العربي وأفريقيا جنوب الصحراء.',
        politics: 'الغزواني رئيس منذ 2019 وأُعيد انتخابه في 2024؛ عيّن المختار ولد أجاي رئيسًا للوزراء وشكّل حكومة جديدة في أكتوبر 2026 بحسب وكالة الأنباء الموريتانية.', military: 'الإنفاق العسكري 2.7% من الناتج المحلي سنة 2025 (البنك الدولي)؛ والجيش يؤمّن حدود الصحراء مع مالي والجزائر.',
        borders: 'حدود مع الجزائر ومالي والسنغال، والصحراء الغربية في الشمال (متنازع عليها).',
        sources: [{ label: 'وكالة الأنباء الموريتانية (11 أكتوبر 2026)', href: 'https://ami.mr/en/archives/33893' }, { label: 'إذاعة موريتانيا (10 أكتوبر 2026)', href: 'https://radiomauritanie.mr/ar/node/6433' }, { label: 'Wikipedia: Mauritania', href: 'https://en.wikipedia.org/wiki/Mauritania' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'NER', ar: 'النيجر', en: 'Niger', region: 'W', status: 'member', flag: flagNER,
        capital: 'نيامي', capitalCoord: [2.1089, 13.5136],
        independence: { label: 'الاستقلال عن فرنسا', date: '3 أغسطس 1960' },
        currency: 'فرنك غرب أفريقيا (XOF)', languages: 'الفرنسية (رسمية)، والهوسا والزرمة',
        offices: [{ title: 'رئيس المجلس الوطني لحماية الوطن', name: 'عبد الرحمن تياني' }, { title: 'رئيس الوزراء', name: 'علي محمد الأمين زين' }],
        gov: 'جمهورية تحت مجلس عسكري انتقالي',
        gni: { year: 2025, value: 20861896385 }, gniPc: { year: 2025, value: 750 }, gdp: { year: 2025, value: 21646191388 }, mil: { year: 2025, value: 2.14 },
        known: 'يورانيوم، ومن أفقر دول العالم؛ ومنطقة الساحل تشهد هجمات مسلحة متصاعدة.',
        politics: 'تياني قائد انقلاب يوليو 2023، وميثاق انتقالي في مارس 2025؛ رئيس الوزراء لامين زين بقي في منصبه في التعديل التقني لسبتمبر 2026 بحسب القائمة الرسمية للحكومة.', military: 'الإنفاق العسكري 2.1% من الناتج المحلي سنة 2025 (البنك الدولي)؛ والجيش يقاتل جماعات مسلحة على الحدود مع مالي ونيجيريا.',
        borders: 'حدود مع ليبيا وتشاد ونيجيريا وبنين وبوركينا فاسو ومالي والجزائر.',
        sources: [{ label: 'القائمة الرسمية للحكومة (سبتمبر 2026)', href: 'https://niger.dk/wp-content/uploads/2026/11/Liste-Menmbres-Gouvernement-sep2026.pdf' }, { label: 'وكالة الأنباء النيجرية (24 نوفمبر 2026)', href: 'https://anp.ne/niamey-une-delegation-algerienne-au-cabinet-du-premier-ministre/' }, { label: 'Wikipedia: Niger', href: 'https://en.wikipedia.org/wiki/Niger' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'SEN', ar: 'السنغال', en: 'Senegal', region: 'W', status: 'member', flag: flagSEN,
        capital: 'داكار', capitalCoord: [-17.4467, 14.6928],
        independence: { label: 'الاستقلال عن فرنسا', date: '20 يونيو 1960' },
        currency: 'فرنك غرب أفريقيا (XOF)', languages: 'الفرنسية (رسمية)، والولوف لغة تواصل واسعة',
        offices: [{ title: 'رئيس الجمهورية', name: 'باسيرو ديوماي فاي' }, { title: 'رئيس الوزراء', name: 'أحمدو الأمينو لو' }],
        gov: 'جمهورية شبه رئاسية',
        gni: { year: 2025, value: 33645368128 }, gniPc: { year: 2025, value: 1780 }, gdp: { year: 2025, value: 37006536238 }, mil: { year: 2025, value: 1.56 },
        known: 'ديمقراطية لم تشهد انقلابًا منذ الاستقلال؛ وموسيقى ومصارعة تقليدية، وإنتاج غاز ونفط حديث.',
        politics: 'فاي رئيس منذ أبريل 2024؛ في مايو 2026 أقال عثمان سونكو وعيّن الاقتصادي أحمدو الأمينو لو رئيسًا للوزراء (رويترز/أسوشيتد برس)، وانتقل سونكو إلى رئاسة البرلمان.', military: 'الإنفاق العسكري 1.6% من الناتج المحلي سنة 2025 (البنك الدولي)؛ وجيش محترف مشارك في حفظ السلام الإقليمي.',
        borders: 'تحيط بغامبيا تقريبًا؛ وحدود مع موريتانيا ومالي وغينيا وغينيا بيساو.',
        sources: [{ label: 'Reuters (25 مايو 2026)', href: 'https://www.reuters.com/world/africa/senegal-president-names-economist-lo-prime-minister-2026-05-25/' }, { label: 'AP (25 مايو 2026)', href: 'https://apnews.com/article/senegal-ousmane-sonko-pastef-dismissal-prime-minister-diomaye-faye-204e46da6f924126f7bd5755fb95b008' }, { label: 'Wikipedia: Prime Minister of Senegal', href: 'https://en.wikipedia.org/wiki/Prime_Minister_of_Senegal' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'SLE', ar: 'سيراليون', en: 'Sierra Leone', region: 'W', status: 'member', flag: flagSLE,
        capital: 'فريتاون', capitalCoord: [-13.2356, 8.4872],
        independence: { label: 'الاستقلال عن بريطانيا', date: '27 أبريل 1961' },
        currency: 'الليون (SLE)', languages: 'الإنجليزية (رسمية)، والكريو لغة تواصل واسعة',
        offices: [{ title: 'رئيس الجمهورية', name: 'جوليوس مادا بيو' }, { title: 'نائب الرئيس', name: 'محمد جولده جالو' }],
        gov: 'جمهورية رئاسية مركزية',
        gni: { year: 2025, value: 7337527324 }, gniPc: { year: 2025, value: 830 }, gdp: { year: 2025, value: 7464157904 }, mil: { year: 2025, value: 0.37 },
        known: 'فريتاون أسست للعبيد المحررين؛ وماس، وذكرى حرب التسعينيات الأهلية.',
        politics: 'بيو رئيس منذ 2018 وأُعيد انتخابه في 2023؛ استبعد الترشح لولاية ثالثة في أكتوبر 2026، وتحدث عن أمن الذكاء الاصطناعي في نوفمبر 2026 بحسب رئاسة الجمهورية.', military: 'الإنفاق العسكري 0.37% من الناتج المحلي سنة 2025 (البنك الدولي)؛ وأعيد بناء الجيش بعد الحرب الأهلية.',
        borders: 'حدود مع غينيا وليبيريا وساحل الأطلسي.',
        sources: [{ label: 'رئاسة سيراليون (10 نوفمبر 2026)', href: 'https://statehouse.gov.sl/sierra-leones-president-julius-maada-bio-calls-for-stronger-global-cooperation-on-frontier-ai-security-demands-greater-african-voice-in-global-governance/' }, { label: 'Powers of Africa (30 أكتوبر 2026)', href: 'https://powersofafrica.com/article/4349/sierra-leone-julius-maada-bio-rules-out-third-term' }, { label: 'Wikipedia: Sierra Leone', href: 'https://en.wikipedia.org/wiki/Sierra_Leone' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'TGO', ar: 'توغو', en: 'Togo', region: 'W', status: 'member', flag: flagTGO,
        capital: 'لومي', capitalCoord: [1.2153, 6.1308],
        independence: { label: 'الاستقلال عن فرنسا', date: '27 أبريل 1960' },
        currency: 'فرنك غرب أفريقيا (XOF)', languages: 'الفرنسية (رسمية)، والإيوي والكابييه',
        offices: [{ title: 'رئيس الجمهورية', name: 'جان-لوسيان سافي دو توفي' }, { title: 'رئيس مجلس الوزراء', name: 'فور غناسينغبي' }],
        gov: 'جمهورية برلمانية مركزية',
        gni: { year: 2025, value: 11641154760 }, gniPc: { year: 2025, value: 1350 }, gdp: { year: 2025, value: 11889949067 }, mil: { year: 2025, value: 1.87 },
        animal: { ar: 'الأسد', kind: 'symbol', note: 'يُذكر كحيوان وطني في قوائم عامة، ولم أجد إعلانًا حكوميًا توغوليًا يعتمده؛ أذكره كرمز لا كحيوان رسمي.', src: { label: 'قائمة الحيوانات الوطنية', href: 'https://en.wikipedia.org/wiki/List_of_national_animals' } },
        known: 'الأسرة الحاكمة نفسها منذ 1967؛ وفوسفات، وميناء لومي محور الحاويات في المنطقة.',
        politics: 'بعد دستور 2024 أصبحت توغو جمهورية برلمانية: سافي دو توفي رئيسًا للجمهورية، وفور غناسينغبي رئيسًا لمجلس الوزراء منذ مايو 2025 بصلاحيات تنفيذية واسعة.', military: 'الإنفاق العسكري 1.9% من الناتج المحلي سنة 2025 (البنك الدولي)؛ ويأمن الجيش الحدود الشمالية ضد امتداد جماعات الساحل.',
        borders: 'حدود مع غانا وبوركينا فاسو وبنين.',
        sources: [{ label: 'Wikipedia: Prime Minister of Togo', href: 'https://en.wikipedia.org/wiki/Prime_Minister_of_Togo' }, { label: 'The Africa Report (18 يناير 2026)', href: 'https://www.theafricareport.com/405596/how-togos-faure-gnassingbe-has-reshaped-his-inner-circle/' }, { label: 'Wikipedia: Togo', href: 'https://en.wikipedia.org/wiki/Togo' }, { label: 'البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)', href: 'https://data.worldbank.org/indicator/NY.GNP.ATLS.CD' }],
    },
    {
        iso: 'BWA', ar: "بوتسوانا", en: "Botswana", region: 'S', status: 'member', flag: flagBWA,
        capital: "غابورون", capitalCoord: [25.9122, -24.6581],
        independence: { label: "الاستقلال عن بريطانيا", date: "30 سبتمبر 1966" },
        currency: "بولا (BWP)", languages: "الإنجليزية (رسمية)، والسيتسوانا",
        offices: [{ title: "رئيس الجمهورية", name: "دوما بوكو" }, { title: "نائب الرئيس", name: "ندابا غاولاثي" }],
        gov: "جمهورية برلمانية برئيس تنفيذي",
        gni: { year: 2025, value: 18929674037.73 }, gniPc: { year: 2025, value: 7390 }, gdp: { year: 2025, value: 19928479839.45 }, mil: { year: 2025, value: 3.11 },
        animal: { ar: "الحمار الوحشي", kind: 'symbol', note: "يرد الحمار الوحشي في شعار الدولة ويرتبط بالبلاد؛ أذكره رمزًا لا حيوانًا معلنًا رسميًا.", src: { label: 'Wikipedia', href: "https://en.wikipedia.org/wiki/Coat_of_arms_of_Botswana" } },
        known: "الماس والاقتصاد الأكثر استقرارًا في الجنوب؛ دلتا أوكافانغو وصحراء كالاهاري.",
        politics: "فاز دوما بوكو (الجبهة الديمقراطية الموحدة) في انتخابات أكتوبر 2024 وأنهى 58 عامًا من حكم الحزب الديمقراطي، وأدّى اليمين في نوفمبر 2024؛ وللمعارضة حضور أقوى في البرلمان.", military: "الإنفاق العسكري 3.1% من الناتج المحلي سنة 2025 (البنك الدولي)؛ وقوة الدفاع البوتسوانية صغيرة ومهنية.",
        borders: "حدود مع جنوب أفريقيا وناميبيا وزامبيا وزيمبابوي.",
        sources: [{ label: "AfDB: زيارة الرئيس بوكو (19 نوفمبر 2026)", href: "https://www.afdb.org/en/news-and-events/press-releases/botswana-president-duma-boko-pays-official-visit-98746" }, { label: "Wikipedia: Duma Boko", href: "https://en.wikipedia.org/wiki/Duma_Boko" }, { label: "Wikipedia: Botswana", href: "https://en.wikipedia.org/wiki/Botswana" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'LSO', ar: "ليسوتو", en: "Lesotho", region: 'S', status: 'member', flag: flagLSO,
        capital: "ماسيرو", capitalCoord: [27.48, -29.31],
        independence: { label: "الاستقلال عن بريطانيا", date: "4 أكتوبر 1966" },
        currency: "لوتي (LSL) والراند الجنوب أفريقي", languages: "السيسوتو والإنجليزية (رسميتان)",
        offices: [{ title: "الملك", name: "ليتسي الثالث" }, { title: "رئيس الوزراء", name: "سام ماتيكاني" }],
        gov: "ملكية دستورية برلمانية",
        gni: { year: 2025, value: 3030329513.36 }, gniPc: { year: 2025, value: 1280 }, gdp: { year: 2025, value: 2573572920.05 }, mil: { year: 2025, value: 1.63 },
        known: "دولة محاطة بجنوب أفريقيا بالكامل؛ أعلى أدنى نقطة في العالم (2,140 م) ومياه نهر أورانج المصدرة.",
        politics: "رئيس الوزراء سام ماتيكاني منذ أكتوبر 2022 على رأس ائتلاف حزبي، والملك ليتسي الثالث رأس الدولة. يعتمد الاقتصاد على تحويلات العاملين في جنوب أفريقيا وبيع المياه والمنسوجات.", military: "الإنفاق العسكري 1.6% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "محاطة بجنوب أفريقيا من كل الجهات.",
        sources: [{ label: "Lesotho Tribune (1 نوفمبر 2026)", href: "https://lesothotribune.co.ls/matekane-four-years-in-one-year-out/" }, { label: "Government of Lesotho: Cabinet", href: "https://www.gov.ls/cabinet/" }, { label: "Wikipedia: Lesotho", href: "https://en.wikipedia.org/wiki/Lesotho" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'NAM', ar: "ناميبيا", en: "Namibia", region: 'S', status: 'member', flag: flagNAM,
        capital: "ويندهوك", capitalCoord: [17.0836, -22.57],
        independence: { label: "الاستقلال عن جنوب أفريقيا", date: "21 مارس 1990" },
        currency: "دولار ناميبي (NAD)", languages: "الإنجليزية (رسمية)، والأوشيوامبو والأفريكانية ولغات أخرى",
        offices: [{ title: "رئيسة الجمهورية", name: "نتومبو ناندي-ندايتواه" }, { title: "نائبة الرئيسة", name: "لوسيا فيتبوي" }, { title: "رئيس الوزراء", name: "إيليجا نغوراري" }],
        gov: "جمهورية شبه رئاسية",
        gni: { year: 2025, value: 13432459327.06 }, gniPc: { year: 2025, value: 4340 }, gdp: { year: 2025, value: 15080340653.53 }, mil: { year: 2025, value: 2.77 },
        animal: { ar: "المها (الأوريكس)", kind: 'symbol', note: "يرد المها حيوانًا وطنيًا في مصادر عامة ورمزًا في شعار الدولة؛ أذكره رمزًا.", src: { label: 'Wikipedia', href: "https://en.wikipedia.org/wiki/Coat_of_arms_of_Namibia" } },
        known: "صحراء ناميب وسوسوسفلي؛ اليورانيوم والألماس والهيدروجين الأخضر.",
        politics: "فازت نتومبو ناندي-ندايتواه (سوابو) بانتخابات نوفمبر 2024 وأدت اليمين في 21 مارس 2025 أول امرأة ترأس البلاد.", military: "الإنفاق العسكري 2.8% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "حدود مع أنغولا وزامبيا وبوتسوانا وجنوب أفريقيا، وساحل على الأطلسي.",
        sources: [{ label: "New Era (23 نوفمبر 2026)", href: "https://neweralive.na/nandi-ndaitwah-warns-of-global-economic-fallout/" }, { label: "Office of the President: Namibia", href: "https://op.gov.na/president" }, { label: "Wikipedia: Netumbo Nandi-Ndaitwah", href: "https://en.wikipedia.org/wiki/Netumbo_Nandi-Ndaitwah" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'SWZ', ar: "إسواتيني", en: "Eswatini", region: 'S', status: 'member', flag: flagSWZ,
        mapLabel: "مبابان", capital: "مبابان (الإدارية)، ولوبامبا (الملكية والتشريعية)", capitalCoord: [31.1333, -26.3167],
        independence: { label: "الاستقلال عن بريطانيا", date: "6 سبتمبر 1968" },
        currency: "ليلانغيني (SZL)", languages: "السوازي والإنجليزية (رسميتان)",
        offices: [{ title: "الملك", name: "مسواتي الثالث" }, { title: "رئيس الوزراء", name: "راسل دلاميني" }],
        gov: "ملكية مطلقة (نظام تينخوندلا)",
        gni: { year: 2025, value: 4689070309.44 }, gniPc: { year: 2025, value: 3730 }, gdp: { year: 2025, value: 5160679612.82 }, mil: { year: 2025, value: 1.6 },
        known: "آخر ملكية مطلقة في أفريقيا؛ السكر والمنسوجات؛ مبابان الإدارية ولوبامبا التشريعية.",
        politics: "الملك مسواتي الثالث يحكم بنظام تينخوندلا: يعيّن رئيس الوزراء وجزءًا من البرلمان، وتُجرى الانتخابات دون أحزاب. رئيس الوزراء راسل دلاميني منذ نوفمبر 2023.", military: "الإنفاق العسكري 1.6% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "حدود مع جنوب أفريقيا وموزمبيق.",
        sources: [{ label: "Eswatini Observer (27 نوفمبر 2026)", href: "https://www.eswatiniobserver.com/eswatini-pm-ministries-job-creation-priority/" }, { label: "Parliament of Eswatini: Prime Minister", href: "https://parliament.gov.sz/about/pm/" }, { label: "Wikipedia: Eswatini", href: "https://en.wikipedia.org/wiki/Eswatini" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'ZWE', ar: "زيمبابوي", en: "Zimbabwe", region: 'E', status: 'member', flag: flagZWE,
        capital: "هراري", capitalCoord: [31.0522, -17.8292],
        independence: { label: "الاستقلال عن بريطانيا", date: "18 أبريل 1980" },
        currency: "زيغ (ZWG)", languages: "16 لغة رسمية منها الإنجليزية والشونا والنديبيلية",
        offices: [{ title: "رئيس الجمهورية", name: "إيمرسون منانغاغوا" }, { title: "النائب الأول", name: "كونستانتينو تشيوينغا" }, { title: "النائب الثاني", name: "كيمبو موهادي" }],
        gov: "جمهورية رئاسية",
        gni: { year: 2025, value: 45031135041.61 }, gniPc: { year: 2025, value: 2660 }, gdp: { year: 2025, value: 51215643905.59 }, mil: { year: 2025, value: 0.56 },
        animal: { ar: "طائر زيمبابوي", kind: 'symbol', note: "طائر زيمبابوي المنحوت رمز وطني على العلم والعملة، وليس حيوانًا معلنًا.", src: { label: 'Wikipedia', href: "https://en.wikipedia.org/wiki/Zimbabwe_Bird" } },
        known: "شلالات فيكتوريا؛ تاريخ التضخم الجامح؛ مناجم الذهب والليثيوم.",
        politics: "منانغاغوا في السلطة منذ 2017. وقّع في يوليو 2026 التعديل الدستوري رقم 3 الذي ألغى الانتخاب المباشر للرئيس وأجّل انتخابات 2028 سنتين ومدّد فترته إلى 2030 (AP، 7 يوليو 2026)؛ وأرجأت المحكمة الدستورية في 25 نوفمبر 2026 جلسات طعنَين على القانون (The Maravi Post، 25 نوفمبر 2026).", military: "الإنفاق العسكري 0.6% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "حدود مع زامبيا وجنوب أفريقيا وناميبيا وبوتسوانا وموزمبيق.",
        sources: [{ label: "AP (7 يوليو 2026): قانون تأجيل الانتخابات وتمديد الفترة", href: "https://apnews.com/article/zimbabwe-constitutional-changes-delay-elections-extend-president-term-5be7e9711d7b7c81a0d7dc8e0196fdfe" }, { label: "The Maravi Post (25 نوفمبر 2026)", href: "https://www.maravipost.com/constitutional-court-postpones-two-challenges-on-mnangagwa-term-extension/" }, { label: "Wikipedia: Zimbabwe", href: "https://en.wikipedia.org/wiki/Zimbabwe" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'MOZ', ar: "موزمبيق", en: "Mozambique", region: 'E', status: 'member', flag: flagMOZ,
        capital: "مابوتو", capitalCoord: [32.5733, -25.9689],
        independence: { label: "الاستقلال عن البرتغال", date: "25 يونيو 1975" },
        currency: "متكال (MZN)", languages: "البرتغالية (رسمية)",
        offices: [{ title: "رئيس الجمهورية", name: "دانيال شابو" }, { title: "رئيسة الوزراء", name: "ماريا بنفيندا ليفي" }],
        gov: "جمهورية شبه رئاسية",
        gni: { year: 2025, value: 20432988742.25 }, gniPc: { year: 2025, value: 570 }, gdp: { year: 2025, value: 22337997046.19 }, mil: { year: 2025, value: 1.87 },
        known: "الغاز في حوض روفوما وسد كاهورا باسا؛ جزيرة موزمبيق وساحل المرجان.",
        politics: "شابو رئيس منذ 15 يناير 2025 بعد انتخابات أكتوبر 2024 المتنازع عليها واحتجاجات واسعة، والحكومة تواجه تمردًا إسلاميًا في كابو ديلغادو. رئيسة الوزراء ماريا بنفيندا ليفي.", military: "الإنفاق العسكري 1.9% من الناتج المحلي سنة 2025 (البنك الدولي)؛ وتمرد مسلح في الشمال.",
        borders: "حدود مع تنزانيا وملاوي وزامبيا وزيمبابوي وجنوب أفريقيا وإسواتيني.",
        sources: [{ label: "O Destaque: 1.026 processos disciplinares no balanço anticorrupção", href: "https://odestaque.co.mz/15-milhoes-oito-imoveis-e-10-viaturas-apreendidos-balanco-contra-a-corrupcao-segundo-levi/" }, { label: "Wikipedia: Maria Benvinda Levy", href: "https://en.wikipedia.org/wiki/Maria_Benvinda_Levy" }, { label: "Wikipedia: Mozambique", href: "https://en.wikipedia.org/wiki/Mozambique" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'CMR', ar: "الكاميرون", en: "Cameroon", region: 'C', status: 'member', flag: flagCMR,
        capital: "ياوندي", capitalCoord: [11.5167, 3.8667],
        independence: { label: "الاستقلال عن فرنسا", date: "1 يناير 1960" },
        currency: "فرنك أفريقيا الوسطى (XAF)", languages: "الفرنسية والإنجليزية (رسميتان)",
        offices: [{ title: "رئيس الجمهورية", name: "بول بيا" }, { title: "رئيس الوزراء", name: "جوزيف نغوتي" }],
        gov: "جمهورية رئاسية",
        gni: { year: 2025, value: 55430407744.86 }, gniPc: { year: 2025, value: 1860 }, gdp: { year: 2025, value: 58933453923.76 }, mil: { year: 2025, value: 1.06 },
        known: "النفط والكاكاو والبن؛ منتخب الأسود غير المروّضة؛ تنوع لغوي فرنسي-إنجليزي.",
        politics: "بول بيا في السلطة منذ 1982 وأعيد انتخابه في 12 أكتوبر 2025 بنسبة 53.66% كما أعلن المجلس الدستوري في 27 أكتوبر 2025 (AP)؛ وتستمر أزمة الناطقين بالإنجليزية في الشمال الغربي والجنوب الغربي.", military: "الإنفاق العسكري 1.1% من الناتج المحلي سنة 2025 (البنك الدولي)؛ وعمليات ضد بوكو حرام في أقصى الشمال.",
        borders: "حدود مع نيجيريا وتشاد وأفريقيا الوسطى والكونغو والغابون وغينيا الاستوائية.",
        sources: [{ label: "AP (27 أكتوبر 2025): فوز بيا بولاية جديدة", href: "https://apnews.com/article/cameroon-protests-election-tchiroma-biya-885d5a2cd41164e37e760777946a60e7" }, { label: "Presidency of Cameroon", href: "https://www.prc.cm/" }, { label: "Wikipedia: Cameroon", href: "https://en.wikipedia.org/wiki/Cameroon" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'CAF', ar: "أفريقيا الوسطى", en: "Central African Republic", region: 'C', status: 'member', flag: flagCAF,
        capital: "بانغي", capitalCoord: [18.5628, 4.3733],
        independence: { label: "الاستقلال عن فرنسا", date: "13 أغسطس 1960" },
        currency: "فرنك أفريقيا الوسطى (XAF)", languages: "الفرنسية والسانغو (رسميتان)",
        offices: [{ title: "رئيس الجمهورية", name: "فوستين-أركانج تواديرا" }, { title: "رئيس الوزراء", name: "فيليكس مولوا" }],
        gov: "جمهورية رئاسية",
        gni: { year: 2025, value: 3101871223.71 }, gniPc: { year: 2025, value: 560 }, gdp: { year: 2025, value: 3066109226.40 }, mil: { year: 2025, value: 2.33 },
        known: "الألماس والذهب واليورانيوم؛ أزمة أمنية طويلة ومجموعات مسلحة.",
        politics: "أيدت المحكمة الدستورية في 19 يناير 2026 فوز تواديرا بولاية جديدة في انتخابات ديسمبر 2025 المتنازع عليها (Reuters وAP)؛ وتنتشر قوات روسية ورواندية إلى جانب الجيش، وتسيطر مجموعات مسلحة على أجزاء من البلاد.", military: "الإنفاق العسكري 2.3% من الناتج المحلي سنة 2025 (البنك الدولي)؛ وصراع مستمر مع تحالف المجموعات المسلحة.",
        borders: "حدود مع تشاد والسودان وجنوب السودان والكونغو الديمقراطية والكونغو والكاميرون.",
        sources: [{ label: "Reuters (19 يناير 2026): تأييد فوز تواديرا", href: "https://www.reuters.com/world/africa/central-african-republic-court-validates-touaderas-re-election-2026-01-19/" }, { label: "AP (19 يناير 2026)", href: "https://apnews.com/article/central-african-republic-election-results-touadera-dologuele-66860f354854b90b1194f509746f190c" }, { label: "Wikipedia: Central African Republic", href: "https://en.wikipedia.org/wiki/Central_African_Republic" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'TCD', ar: "تشاد", en: "Chad", region: 'C', status: 'member', flag: flagTCD,
        capital: "نجامينا", capitalCoord: [15.0447, 12.1053],
        independence: { label: "الاستقلال عن فرنسا", date: "11 أغسطس 1960" },
        currency: "فرنك أفريقيا الوسطى (XAF)", languages: "الفرنسية والعربية (رسميتان)",
        offices: [{ title: "رئيس الجمهورية", name: "محمد إدريس ديبي" }, { title: "رئيس الوزراء", name: "ألاماي هالينا" }],
        gov: "جمهورية رئاسية",
        gni: { year: 2025, value: 20371137552.17 }, gniPc: { year: 2025, value: 970 }, gdp: { year: 2025, value: 21472835225.43 }, mil: { year: 2025, value: 3.19 },
        known: "النفط منذ 2003؛ بحيرة تشاد؛ جبال تيبستي وهضبة إنيدي.",
        politics: "محمد إدريس ديبي رئيس منذ مايو 2024 بعد فترة انتقالية قادها إثر مقتل والده؛ وشكّل حكومة جديدة في أبريل 2026 (Ecofin، 2 أبريل 2026).", military: "الإنفاق العسكري 3.2% من الناتج المحلي سنة 2025 (البنك الدولي)؛ مواجهات مع بوكو حرام وتنظيم الدولة في حوض بحيرة تشاد، وتوترات على الحدود السودانية.",
        borders: "حدود مع ليبيا والسودان وأفريقيا الوسطى والكاميرون ونيجيريا والنيجر.",
        sources: [{ label: "Ecofin (2 أبريل 2026): حكومة جديدة", href: "https://www.ecofinagency.com/news/0204-54370-chad-s-deby-appoints-new-government-mixing-continuity-and-new-faces" }, { label: "Primature du Tchad", href: "https://primature.gouv.td/biographie-du-pm/" }, { label: "Wikipedia: Chad", href: "https://en.wikipedia.org/wiki/Chad" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'COG', ar: "الكونغو", en: "Republic of the Congo", region: 'C', status: 'member', flag: flagCOG,
        capital: "برازافيل", capitalCoord: [15.2667, -4.2667],
        independence: { label: "الاستقلال عن فرنسا", date: "15 أغسطس 1960" },
        currency: "فرنك أفريقيا الوسطى (XAF)", languages: "الفرنسية (رسمية)، والكيتوبا واللينغالا",
        offices: [{ title: "رئيس الجمهورية", name: "ديني ساسو نغيسو" }, { title: "رئيس الوزراء", name: "أناتول كولينيه ماكوسو" }],
        gov: "جمهورية شبه رئاسية",
        gni: { year: 2025, value: 14794185971.62 }, gniPc: { year: 2025, value: 2280 }, gdp: { year: 2025, value: 16306633778.76 }, mil: { year: 2025, value: 1.31 },
        known: "النفط والخشب؛ حوض الكونغو ومستنقعات سانغها.",
        politics: "فاز ساسو نغيسو بولايته الخامسة بنسبة 94.90%، وأعلنت المحكمة الدستورية النتائج النهائية في 28 مارس 2026 ورفضت طعن أحد المرشحين (AP، 28 مارس 2026)؛ وأعيد تعيين ماكوسو رئيسًا للوزراء في 24 أبريل 2026.", military: "الإنفاق العسكري 1.3% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "حدود مع الغابون والكاميرون وأفريقيا الوسطى والكونغو الديمقراطية وأنغولا (كابيندا).",
        sources: [{ label: "AP (28 مارس 2026): تأييد المحكمة الدستورية للنتائج", href: "https://apnews.com/article/congo-election-president-constitutional-court-nguesso-c432bcb46fab80bdc8852f29f6b8bc6e" }, { label: "Gouvernement.cg (24 أبريل 2026)", href: "https://gouvernement.cg/executif-anatole-collinet-makosso-reconduit-au-poste-de-premier-ministre-chef-du-gouvernement/" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'GAB', ar: "الغابون", en: "Gabon", region: 'C', status: 'member', flag: flagGAB,
        capital: "ليبرفيل", capitalCoord: [9.4403, 0.4078],
        independence: { label: "الاستقلال عن فرنسا", date: "17 أغسطس 1960" },
        currency: "فرنك أفريقيا الوسطى (XAF)", languages: "الفرنسية (رسمية)",
        offices: [{ title: "رئيس الجمهورية ورئيس الحكومة", name: "بريس أوليغي نغيما" }, { title: "نائب رئيس الجمهورية", name: "ألكسندر بارو شامبرييه" }, { title: "نائب رئيس الحكومة", name: "هيرمان إيمونغو" }],
        gov: "جمهورية رئاسية (رئيس الدولة هو رئيس الحكومة)",
        gni: { year: 2025, value: 20986746746.69 }, gniPc: { year: 2025, value: 8090 }, gdp: { year: 2025, value: 21427119323.28 }, mil: { year: 2025, value: 1.66 },
        known: "النفط والمنغنيز والغابات؛ محميات الحياة البرية في لوبي.",
        politics: "بعد انقلاب أغسطس 2023، فاز بريس أوليغي نغيما في انتخابات 12 أبريل 2025 بنسبة 94.85% وأدى اليمين في 4 مايو 2025 لولاية من سبع سنوات، وهو رئيس الدولة ورئيس الحكومة معًا (الرئاسة الغابونية). وفي 1 يناير 2026 شُكّلت حكومة من 31 وزيرًا وعُيّن هيرمان إيمونغو نائبًا لرئيس الحكومة، وهو منصب مكافئ لمنصب رئيس الوزراء (RFI، 2 يناير 2026).", military: "الإنفاق العسكري 1.7% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "حدود مع غينيا الاستوائية والكاميرون والكونغو، وساحل على الأطلسي.",
        sources: [{ label: "Presidence.ga (4 مايو 2025): أداء اليمين", href: "https://presidence.ga/2025/05/04/le-president-brice-clotaire-oligui-nguema-prete-serment/" }, { label: "RFI (27 نوفمبر 2026)", href: "https://www.rfi.fr/fr/afrique/20261127-gabon-le-paysage-politique-se-recompose-autour-du-parti-du-pr%C3%A9sident-oligui-nguema" }, { label: "Wikipedia: Prime Minister of Gabon", href: "https://en.wikipedia.org/wiki/Prime_Minister_of_Gabon" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'GNQ', ar: "غينيا الاستوائية", en: "Equatorial Guinea", region: 'C', status: 'member', flag: flagGNQ,
        capital: "مدينة السلام", capitalCoord: [10.8225, 1.5889],
        independence: { label: "الاستقلال عن إسبانيا", date: "12 أكتوبر 1968" },
        currency: "فرنك أفريقيا الوسطى (XAF)", languages: "الإسبانية والفرنسية والبرتغالية (رسمية)",
        offices: [{ title: "رئيس الجمهورية", name: "تيودورو أوبيانغ نغيما مباسوغو" }, { title: "نائب الرئيس", name: "تيودورو نغيما أوبيانغ مانغي" }, { title: "رئيس الوزراء (مكلف بالتنسيق الإداري)", name: "مانويل أوسا نسويه نسوا" }],
        gov: "جمهورية رئاسية",
        gni: { year: 2025, value: 11420330262.70 }, gniPc: { year: 2025, value: 5890 }, gdp: { year: 2025, value: 12823210425.92 }, mil: { year: 2025, value: 0.9 },
        known: "النفط والغاز؛ جزيرة بيوكو؛ عاصمة جديدة «مدينة السلام» على البر الرئيسي.",
        politics: "أوبيانغ في السلطة منذ 1979. أعلن في يناير 2026 بمرسوم قانوني أن «مدينة السلام» (أويالا سابقًا) عاصمة البلاد (الحكومة، 2 يناير 2026)؛ وأعيد تعيين مانويل أوسا نسويه نسوا رئيسًا للوزراء بالمرسوم 59/2026 في 19 يونيو 2026 (مكلفًا بالتنسيق الإداري).", military: "الإنفاق العسكري 0.9% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "حدود مع الكاميرون والغابون، وجزر في خليج غينيا.",
        sources: [{ label: "حكومة غينيا الاستوائية (2 يناير 2026): مدينة السلام عاصمة", href: "https://www.guineaecuatorialpress.com/noticias/el_presidente_de_la_republica_proclama_la_ciudad_de_la_paz_como_capital_de_la_republica_de_guinea_ecuatorial_con_la_firma_de_un_decreto_ley" }, { label: "حكومة غينيا الاستوائية (19 يونيو 2026): إعادة تعيين رئيس الوزراء", href: "https://www.guineaecuatorialpress.com/noticias/manuel_osa_nsue_nsua_ha_sido_nombrado_nuevamente_primer_ministro_por_el_jefe_de_estado" }, { label: "Wikipedia: Equatorial Guinea", href: "https://en.wikipedia.org/wiki/Equatorial_Guinea" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'MDG', ar: "مدغشقر", en: "Madagascar", region: 'E', status: 'member', flag: flagMDG,
        capital: "أنتاناناريفو", capitalCoord: [47.525, -18.91],
        independence: { label: "الاستقلال عن فرنسا", date: "26 يونيو 1960" },
        currency: "أرياري (MGA)", languages: "الملغاشية والفرنسية (رسميتان)",
        offices: [{ title: "رئيس إعادة تأسيس الجمهورية", name: "ميشيل راندريانيرينا" }, { title: "رئيس الوزراء", name: "ماميتيانا راجاوناريسون" }],
        gov: "جمهورية شبه رئاسية تحت قيادة عسكرية انتقالية",
        gni: { year: 2025, value: 18200845480.27 }, gniPc: { year: 2025, value: 560 }, gdp: { year: 2025, value: 19620352035.79 }, mil: { year: 2025, value: 0.62 },
        known: "الفانيليا والقرنفل والتعدين؛ تنوع بيولوجي فريد لا يوجد إلا فيها.",
        politics: "أطاحت احتجاجات الشباب (جيل زد) بالرئيس راجولينا في أكتوبر 2025، وأدّى العقيد ميشيل راندريانيرينا اليمين رئيسًا في 17 أكتوبر 2025 (Reuters)، ويقود سلطة انتقالية نحو انتخابات؛ ولقبه الرسمي «رئيس إعادة تأسيس الجمهورية» (الأمم المتحدة، 24 سبتمبر 2026). وأقال رئيس الوزراء والحكومة في 9 مارس 2026 (Reuters)، ثم عيّن راجاوناريسون رئيسًا للوزراء في 15 مارس 2026. وانتخب البرلمان ماركو تساراديا رئيسًا له في 25 نوفمبر 2026 بـ129 صوتًا من 130 بعد إقصاء سيتيني راندرياناسولونياكو، قبل انتخابات متوقعة العام المقبل (Bloomberg، 26 نوفمبر 2026).", military: "الإنفاق العسكري 0.6% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "جزيرة في المحيط الهندي، بلا حدود برية.",
        sources: [{ label: "Reuters (17 أكتوبر 2025): أداء اليمين رئيسًا", href: "https://www.reuters.com/world/africa/madagascar-military-ruler-randrianirina-sworn-president-reuters-witness-2025-10-17/" }, { label: "Reuters (9 مارس 2026): إقالة رئيس الوزراء والحكومة", href: "https://www.reuters.com/world/africa/madagascars-president-randrianirina-dismisses-prime-minister-cabinet-2026-03-09/" }, { label: "الأمم المتحدة (24 سبتمبر 2026): اللقب الرسمي", href: "https://gadebate.un.org/en/81/madagascar" }, { label: "Reuters (15 مارس 2026): تعيين رئيس الوزراء", href: "https://www.reuters.com/world/africa/madagascar-president-names-mamitiana-rajaonarison-prime-minister-2026-03-15/" }, { label: "Bloomberg (26 نوفمبر 2026)", href: "https://www.bloomberg.com/news/articles/2026-11-26/madagascar-names-new-speaker-as-parties-realign-before-election" }, { label: "Amnesty International (2 نوفمبر 2026): عام على الانقلاب", href: "https://www.amnesty.org/en/latest/campaigns/2026/11/a-year-after-the-military-coup-authoritarian-practices-dash-gen-z-aspirations-for-a-new-madagascar/" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'MWI', ar: "ملاوي", en: "Malawi", region: 'E', status: 'member', flag: flagMWI,
        capital: "ليلونغوي", capitalCoord: [33.7681, -13.9864],
        independence: { label: "الاستقلال عن بريطانيا", date: "6 يوليو 1964" },
        currency: "كواشا ملاوي (MWK)", languages: "الشيشيوا والإنجليزية (رسميتان)",
        offices: [{ title: "رئيس الجمهورية", name: "بيتر موثاريكا" }, { title: "نائبة الرئيس", name: "جين أنساه" }],
        gov: "جمهورية رئاسية",
        gni: { year: 2025, value: 13395537252.06 }, gniPc: { year: 2025, value: 600 }, gdp: { year: 2025, value: 14918276698.30 }, mil: { year: 2025, value: 1.15 },
        known: "بحيرة ملاوي والتبغ والشاي؛ كثافة سكانية عالية.",
        politics: "عاد بيتر موثاريكا إلى الرئاسة في 4 أكتوبر 2025 بعد فوزه على الرئيس السابق تشاكويرا، وأدى اليمين وعمره 85 عامًا (Reuters وAP).", military: "الإنفاق العسكري 1.1% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "حدود مع تنزانيا وموزمبيق وزامبيا.",
        sources: [{ label: "Reuters (4 أكتوبر 2025): أداء اليمين", href: "https://www.reuters.com/world/africa/malawis-mutharika-sworn-second-term-president-2025-10-04/" }, { label: "Mail & Guardian (5 أكتوبر 2025): جين أنساه نائبة للرئيس", href: "https://mg.co.za/news/africa/2025-10-05-malawi-s-mutharika-sworn-in-after-rare-comeback-vows-to-end-honeymoon-of-looting/" }, { label: "حكومة ملاوي: نائبة الرئيس جين أنساه", href: "https://www.malawi.gov.mw/" }, { label: "AP (4 أكتوبر 2025)", href: "https://apnews.com/article/malawi-peter-mutharika-president-inauguration-23ca3ea49c9fce6f3564af5e2a86bb16" }, { label: "Wikipedia: Malawi", href: "https://en.wikipedia.org/wiki/Malawi" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'RWA', ar: "رواندا", en: "Rwanda", region: 'E', status: 'member', flag: flagRWA,
        capital: "كيغالي", capitalCoord: [30.115, -1.9525],
        independence: { label: "الاستقلال عن بلجيكا", date: "1 يوليو 1962" },
        currency: "فرنك رواندي (RWF)", languages: "الكينيارواندا والفرنسية والإنجليزية والسواحيلية",
        offices: [{ title: "رئيس الجمهورية", name: "بول كاغامي" }, { title: "رئيس الوزراء", name: "جاستن نسينغيومفا" }],
        gov: "جمهورية شبه رئاسية",
        gni: { year: 2025, value: 16684518087.59 }, gniPc: { year: 2025, value: 1150 }, gdp: { year: 2025, value: 16372132990.23 }, mil: { year: 2025, value: 1.29 },
        known: "بلاد التلال الألف؛ خدمات وتكنولوجيا؛ إعادة إعمار بعد الإبادة الجماعية 1994.",
        politics: "كاغامي في السلطة منذ 2000 وأعيد انتخابه في 2024؛ وعيّن جاستن نسينغيومفا، محافظ البنك المركزي السابق، رئيسًا للوزراء في 24 يوليو 2025 خلفًا لإدوارد نغيرينتي (Reuters).", military: "الإنفاق العسكري 1.3% من الناتج المحلي سنة 2025 (البنك الدولي)؛ ووجود عسكري رواندي في شرق الكونغو الديمقراطية محل خلاف دولي.",
        borders: "حدود مع أوغندا وتنزانيا وبوروندي والكونغو الديمقراطية.",
        sources: [{ label: "Reuters (24 يوليو 2025): رئيس الوزراء الجديد", href: "https://www.reuters.com/world/africa/rwandas-kagame-appoints-central-banker-new-prime-minister-2025-07-24/" }, { label: "Primature.gov.rw", href: "https://www.primature.gov.rw/news-detail/pm-nsengiyumva-officially-sworn-in-as-prime-minister" }, { label: "Wikipedia: Rwanda", href: "https://en.wikipedia.org/wiki/Rwanda" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'TZA', ar: "تنزانيا", en: "Tanzania", region: 'E', status: 'member', flag: flagTZA,
        capital: "دودوما", capitalCoord: [35.7419, -6.1731],
        independence: { label: "استقلال تنجانيقا عن بريطانيا", date: "9 ديسمبر 1961" },
        currency: "شيلينغ تنزاني (TZS)", languages: "السواحيلية والإنجليزية",
        offices: [{ title: "رئيسة الجمهورية", name: "سامية سولوهو حسن" }, { title: "نائب الرئيس", name: "ديوغراتيوس ندجيمبي" }, { title: "رئيس الوزراء", name: "مويغولو نتشمبا" }],
        gov: "جمهورية رئاسية",
        gni: { year: 2025, value: 87001412675.63 }, gniPc: { year: 2025, value: 1270 }, gdp: { year: 2025, value: 90143496090.44 }, mil: { year: 2025, value: 1.16 },
        known: "سيرينغيتي وكليمنجارو وزنجبار؛ التعدين والسياحة.",
        politics: "أعيد انتخاب سامية سولوهو حسن في 1 نوفمبر 2025 بنسبة نحو 98% كما أعلنت المفوضية، وسط احتجاجات على استبعاد منافسيها (Reuters).", military: "الإنفاق العسكري 1.2% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "حدود مع كينيا وأوغندا ورواندا وبوروندي والكونغو الديمقراطية وزامبيا وملاوي وموزمبيق.",
        sources: [{ label: "Reuters (1 نوفمبر 2025): إعلان الفوز", href: "https://www.reuters.com/business/media-telecom/tanzania-president-hassan-wins-re-election-with-98-vote-commission-says-2025-11-01/" }, { label: "الجريدة الرسمية (14 نوفمبر 2025): تعيين مويغولو نتشمبا رئيسًا للوزراء", href: "https://www.pmo.go.tz/uploads/documents/sw-1763794255-Gazeti%2021%20Novemba%2C%202025.pdf" }, { label: "الجريدة الرسمية (11 سبتمبر 2026): تعيين ديوغراتيوس ندجيمبي نائبًا للرئيس", href: "https://www.utumishi.go.tz/uploads/documents/sw-1789997665-GAZETI%20LA%20TAREHE%2011%20SEPTEMBA,%202026.pdf" }, { label: "Wikipedia: Tanzania", href: "https://en.wikipedia.org/wiki/Tanzania" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'UGA', ar: "أوغندا", en: "Uganda", region: 'E', status: 'member', flag: flagUGA,
        capital: "كامبالا", capitalCoord: [32.5811, 0.3136],
        independence: { label: "الاستقلال عن بريطانيا", date: "9 أكتوبر 1962" },
        currency: "شيلينغ أوغندي (UGX)", languages: "الإنجليزية والسواحيلية (رسميتان)",
        offices: [{ title: "رئيس الجمهورية", name: "يوري موسيفيني" }, { title: "نائبة الرئيس", name: "جيسيكا ألوبو" }, { title: "رئيسة الوزراء", name: "روبيناه نابانجا" }],
        gov: "جمهورية رئاسية",
        gni: { year: 2025, value: 57752365612.58 }, gniPc: { year: 2025, value: 1120 }, gdp: { year: 2025, value: 61985829288.15 }, mil: { year: 2025, value: 1.96 },
        known: "بحيرة فيكتوريا والبن؛ بداية إنتاج النفط من حقل تيلينغا.",
        politics: "فاز يوري موسيفيني بولايته السابعة بنسبة 71.65% في انتخابات 17 يناير 2026 التي رافقتها ادعاءات تزوير وانقطاع إنترنت لعدة أيام، ورفض بوبي واين (24.72%) النتائج ودعا إلى احتجاجات سلمية (AP، 17 يناير 2026).", military: "الإنفاق العسكري 2.0% من الناتج المحلي سنة 2025 (البنك الدولي)؛ وقوات أوغندية في الصومال ضمن بعثة الاتحاد الأفريقي.",
        borders: "حدود مع كينيا وتنزانيا ورواندا والكونغو الديمقراطية وجنوب السودان.",
        sources: [{ label: "AP (17 يناير 2026): الولاية السابعة", href: "https://apnews.com/article/uganda-election-bobi-wine-arrested-yoweri-museveni-7ba4e6d8ecf1eace2cb9c46453594346" }, { label: "Wikipedia: Uganda", href: "https://en.wikipedia.org/wiki/Uganda" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'ZMB', ar: "زامبيا", en: "Zambia", region: 'E', status: 'member', flag: flagZMB,
        capital: "لوساكا", capitalCoord: [28.2833, -15.4167],
        independence: { label: "الاستقلال عن بريطانيا", date: "24 أكتوبر 1964" },
        currency: "كواشا زامبي (ZMW)", languages: "الإنجليزية (رسمية)",
        offices: [{ title: "رئيس الجمهورية", name: "هاكيندي هيشيليما" }, { title: "نائبة الرئيس", name: "موتالي نالومانغو" }],
        gov: "جمهورية رئاسية",
        gni: { year: 2025, value: 26194383694.66 }, gniPc: { year: 2025, value: 1200 }, gdp: { year: 2025, value: 28879806220.13 }, mil: { year: 2025, value: 1.26 },
        known: "النحاس؛ شلالات فيكتوريا على الحدود مع زيمبابوي.",
        politics: "أُعلن فوز هاكيندي هيشيليما في 18 أغسطس 2026 بنحو 60% مقابل نحو 38% لمنافسه براين موندوبيلي، بعد انتخابات توقف فيها فرز الأصوات مؤقتًا بسبب أعمال عنف واحتُجز 11 من مسؤولي المعارضة في مداهمة ليلية (AP، 18 أغسطس 2026)، وأدى اليمين لولاية ثانية في 1 سبتمبر 2026 (AP).", military: "الإنفاق العسكري 1.3% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "حدود مع الكونغو الديمقراطية وتنزانيا وملاوي وموزمبيق وزيمبابوي وبوتسوانا وناميبيا وأنغولا.",
        sources: [{ label: "AP (18 أغسطس 2026): إعلان الفوز", href: "https://apnews.com/article/zambia-election-hichilema-victory-562c0ee56653c8dc835af7556c913aab" }, { label: "AP (1 سبتمبر 2026): أداء اليمين لولاية ثانية", href: "https://apnews.com/article/zambia-president-hichilema-sworn-second-term-election-46980a97a67477f92f15a0c48ff3547b" }, { label: "Wikipedia: Zambia", href: "https://en.wikipedia.org/wiki/Zambia" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'MUS', ar: "موريشيوس", en: "Mauritius", region: 'E', status: 'member', flag: flagMUS,
        capital: "بورت لويس", capitalCoord: [57.5042, -20.1644],
        independence: { label: "الاستقلال عن بريطانيا", date: "12 مارس 1968" },
        currency: "روبية موريشيوسية (MUR)", languages: "الإنجليزية (رسمية) والكريول الموريشيوسي والفرنسية",
        offices: [{ title: "رئيس الجمهورية", name: "دارامبير غوكول" }, { title: "رئيس الوزراء", name: "نافين رامغولام" }],
        gov: "جمهورية برلمانية",
        gni: { year: 2025, value: 17464550912.80 }, gniPc: { year: 2025, value: 14040 }, gdp: { year: 2025, value: 16157804491.76 }, mil: { year: 2025, value: 0.15 },
        known: "قصب السكر والسياحة والخدمات المالية؛ رودريغيز وأغاليغا ضمن الجمهورية.",
        politics: "تطالب موريشيوس بريطانيا باستكمال نقل سيادة أرخبيل تشاغوس، وأعلن رئيس الوزراء في قمة الكومنولث (CHOGM) في نوفمبر 2026 أنه دفع الملف قدمًا (حكومة موريشيوس، 5 نوفمبر 2026).", military: "الإنفاق العسكري 0.15% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "جزر في المحيط الهندي، بلا حدود برية.",
        sources: [{ label: "حكومة موريشيوس: بيان رئيس الوزراء عن تشاغوس (5 نوفمبر 2026)", href: "https://gisnews.govmu.org/GalleryFile/GetCommuniqueDocument?communiquesFileName=PMO+Communiqu%C3%A9+5.11.2026%281%29.pdf&newsId=2892" }, { label: "رئاسة الجمهورية: الرئيس دارامبير غوكول", href: "https://president.govmu.org/president/mission-vision/" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'AGO', ar: "أنغولا", en: "Angola", region: 'C', status: 'member', flag: flagAGO,
        capital: "لواندا", capitalCoord: [13.2439, -8.8272],
        independence: { label: "الاستقلال عن البرتغال", date: "11 نوفمبر 1975" },
        currency: "كوانزا أنغولي (AOA)", languages: "البرتغالية (رسمية)",
        offices: [{ title: "رئيس الجمهورية", name: "جواو لوورينسو" }, { title: "نائبة الرئيس", name: "إسبيرانزا دا كوستا" }],
        gov: "جمهورية رئاسية",
        gni: { year: 2025, value: 111626608228.74 }, gniPc: { year: 2025, value: 2860 }, gdp: { year: 2025, value: 122174889423.63 }, mil: { year: 2025, value: 1.4 },
        known: "النفط والماس؛ ممر لوبيتو وميناء لواندا.",
        politics: "أيدت اللجنة المركزية للحركة الشعبية لتحرير أنغولا ترشيح جواو لوورينسو لرئاسة الحزب قبل مؤتمره التاسع في ديسمبر 2026، وهو رئيس البلاد منذ 2017 (TRT Afrika، 8 نوفمبر 2026).", military: "الإنفاق العسكري 1.4% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "حدود مع ناميبيا وزامبيا والكونغو الديمقراطية وجمهورية الكونغو؛ وساحل على المحيط الأطلسي.",
        sources: [{ label: "TRT Afrika (8 نوفمبر 2026): تأييد ترشيح لوورينسو", href: "https://www.trtafrika.com/english/article/74124eefdb63" }, { label: "نائبة الرئيس الأنغولية (10 نوفمبر 2026)", href: "https://vicepresidente.gov.ao/web/noticias/vpr-ja-no-moxico-para-orientar-o-acto-central-do-11-de-novembro" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'BDI', ar: "بوروندي", en: "Burundi", region: 'E', status: 'member', flag: flagBDI,
        mapLabel: "غيتيغا", capital: "غيتيغا (العاصمة السياسية)، وبوجومبورا (العاصمة الاقتصادية)", capitalCoord: [29.925, -3.4283],
        independence: { label: "الاستقلال عن بلجيكا", date: "1 يوليو 1962" },
        currency: "فرنك بوروندي (BIF)", languages: "الكيروندية والفرنسية والإنجليزية والسواحيلية",
        offices: [{ title: "رئيس الجمهورية", name: "إيفاريست نداييشيميي" }, { title: "رئيس الوزراء", name: "نيستور نتاهونتوي" }],
        gov: "جمهورية رئاسية",
        gni: { year: 2025, value: 3456259228.57 }, gniPc: { year: 2025, value: 240 }, gdp: { year: 2025, value: 3364713864.08 }, mil: { year: 2025, value: 3.24 },
        known: "بحيرة طنجانيقا والقهوة والشاي؛ كثافة سكانية عالية.",
        politics: "أعلنت اللجنة الانتخابية المستقلة في 27 نوفمبر 2026 قبول سبع ترشحات للانتخابات المقررة في مايو (يوم الاقتراع وسنته غير مؤكدين في مصادرنا) بينها الرئيس نداييشيميي، واستبعدت أبرز قادة المعارضة أغاثون رواسا، والطعون أمام المحكمة الدستورية حتى 6 ديسمبر 2026 (RPA، 27 نوفمبر 2026).", military: "الإنفاق العسكري 3.2% من الناتج المحلي سنة 2025 (البنك الدولي).",
        borders: "حدود مع رواندا وتنزانيا والكونغو الديمقراطية؛ وبحيرة طنجانيقا غربًا.",
        sources: [{ label: "RPA (27 نوفمبر 2026): ترشحات 2027", href: "https://www.rpa.bi/index.php/actualites/politique" }, { label: "رئاسة بوروندي: أعضاء الحكومة", href: "https://presidence.gov.bi/gouvernement/" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'COM', ar: "جزر القمر", en: "Comoros", region: 'E', status: 'member', flag: flagCOM,
        capital: "موروني", capitalCoord: [43.256, -11.699],
        independence: { label: "الاستقلال عن فرنسا", date: "6 يوليو 1975" },
        currency: "فرنك قمري (KMF)", languages: "القمرية والعربية والفرنسية",
        offices: [{ title: "رئيس الجمهورية", name: "غزالي عثماني" }],
        gov: "جمهورية اتحادية رئاسية",
        gni: { year: 2025, value: 1721937642.60 }, gniPc: { year: 2025, value: 1950 }, gdp: { year: 2025, value: 1814920856.27 }, mil: { year: 2025, value: 0 },
        known: "الفانيليا والقرنفل؛ مطالبة مستمرة بجزيرة مايوت.",
        politics: "بعد لقاء بعثة أممية في موتسامودو في 8 أكتوبر 2026، أعلنت أحزاب المعارضة (أوبدك وأورانج وناريباريكيشي وكومريد وجفر وجوا) في 20 أكتوبر أنها تنتظر لقاء الرئيس غزالي عثماني لبحث شروط انتخابات 2029 (الوطن، 21 أكتوبر 2026).", military: "لا توجد بيانات إنفاق عسكري منشورة لهذا البلد في النافذة المطلوبة (البنك الدولي).",
        borders: "جزر في المحيط الهندي بين موزمبيق ومدغشقر، بلا حدود برية.",
        sources: [{ label: "الوطن (21 أكتوبر 2026): معارضة وانتخابات 2029", href: "https://alwatwan.net/politique/elections-de-2029-des-groupes-de-lopposition-sexpriment-apr%C3%A8s-une-rencontre-avec-une-mission-onusienne.html" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'STP', ar: "ساو تومي وبرينسيبي", en: "Sao Tome and Principe", region: 'C', status: 'member', flag: flagSTP,
        capital: "ساو تومي", capitalCoord: [6.7283, 0.3375],
        independence: { label: "الاستقلال عن البرتغال", date: "12 يوليو 1975" },
        currency: "دوبرا (STN)", languages: "البرتغالية (رسمية)",
        offices: [{ title: "رئيس الجمهورية", name: "كارلوس فيلا نوفا" }, { title: "رئيس الوزراء", name: "أمريكو راموس" }],
        gov: "جمهورية شبه رئاسية",
        gni: { year: 2025, value: 912648016.31 }, gniPc: { year: 2025, value: 3800 }, gdp: { year: 2025, value: 981293586.91 }, mil: { year: 2025, value: 0 },
        known: "الكاكاو والبن؛ جزيرتان في خليج غينيا.",
        politics: "أعلنت المحكمة الدستورية في 28 يوليو 2026 فوز كارلوس فيلا نوفا بولاية ثانية بـ31,613 صوتًا (55.88%)، وفي 12 نوفمبر 2026 عيّن الرئيس أمريكو راموس من الحزب الديمقراطي المستقل رئيسًا للوزراء بعد انتخابات 27 سبتمبر التي فازت بها حركة تحرير ساو تومي بـ24 مقعدًا من 55 دون ضمانات استقرار برلماني (RSTP، 12 نوفمبر 2026).", military: "لا توجد بيانات إنفاق عسكري منشورة لهذا البلد في النافذة المطلوبة (البنك الدولي).",
        borders: "جزيرتان في خليج غينيا، بلا حدود برية.",
        sources: [{ label: "RSTP (28 يوليو 2026): إعلان المحكمة الدستورية", href: "https://rstp.st/2026/07/28/eleicoes26-tc-declara-carlos-vila-nova-presidente-da-republica-de-sao-tome-e-principe/" }, { label: "RSTP (12 نوفمبر 2026): تعيين رئيس الوزراء", href: "https://rstp.st/2026/11/12/americo-ramos-nomeado-pm-de-sao-tome-e-principe/" }, { label: "البنك الدولي: الدخل القومي الإجمالي (طريقة أطلس)", href: "https://data.worldbank.org/indicator/NY.GNP.ATLS.CD" }],
    },
    {
        iso: 'SOL', ar: "أرض الصومال", en: "Somaliland", region: 'E', status: 'selfdeclared', flag: flagSOL,
        statusNote: "إقليم أعلن استقلاله عن الصومال في 18 مايو 1991 ولم تعترف به أي دولة؛ وخريطته تُظهر حدوده المُعلنة لا نطاق سيطرته الفعلية.",
        capital: "هرجيسا", capitalCoord: [44.0667, 9.5611],
        independence: { label: "إعلان الاستقلال عن الصومال", date: "18 مايو 1991" },
        currency: "شيلينغ أرض الصومال (SLS)", languages: "الصومالية والعربية (رسميتان)",
        offices: [{ title: "رئيس الجمهورية", name: "عبد الرحمن محمد عبد الله (إيرو)" }],
        gov: "جمهورية رئاسية",
        gni: null, gniPc: null, gdp: null, mil: null,
        incomeNote: "لا تصدر بيانات البنك الدولي سلسلة دخل قومي أو ناتج محلي لهذا الإقليم غير المعترف به، والأرقام المتداولة عنه تقديرية من مصادر أخرى.",
        known: "ميناء بربرة وممره إلى إثيوبيا؛ انتخابات متعاقبة منذ 2003.",
        politics: "الخريطة تتبع حدود أرض الصومال كما ترسمها قاعدة OpenStreetMap، وهي حدودها المُعلنة لا نطاق سيطرتها الفعلية: خرجت لاسعانود من سيطرتها في أغسطس 2023، وأُعلنت ولاية شمال شرق الصومال في يوليو 2025 لتضم سول وسناج وبوهودلي، واقتصر نفوذها على شرق سول دون حضور فعلي في سناج، بينما بقيت قوريلوغود وعينابو وأوغ تحت إدارة هرجيسا (EUAA، يونيو 2026).",
        military: "لا توجد بيانات إنفاق عسكري في البنك الدولي؛ ومواجهات متكررة مع قوات ولاية شمال شرق الصومال في سول (EUAA، يونيو 2026).",
        borders: "تحدها إثيوبيا غربًا وجيبوتي شمالًا غربًا وخليج عدن شمالًا والصومال شرقًا وجنوبًا.",
        sources: [{ label: "OpenStreetMap: حدود أرض الصومال", href: "https://www.openstreetmap.org/relation/3586169" }, { label: "EUAA (يونيو 2026): سول وسناج وولاية شمال شرق الصومال", href: "https://www.euaa.europa.eu/somalia-security-situation/27-sool-sanaag-cayn-and-north-eastern-state-nes" }, { label: "وزارة خارجية أرض الصومال: الرئاسة", href: "https://mfagovsomaliland.org/president" }],
    },

    {
        iso: 'ESH', ar: "الصحراء الغربية", en: "Western Sahara", region: 'N', status: 'disputed', flag: flagESH, flagNote: "العلم: علم الجمهورية الصحراوية (الصحراء الغربية).",
        statusNote: "إقليم متنازع عليه: المغرب يدير معظمه غرب الجدار الرملي، والجمهورية الصحراوية تدير المنطقة شرقه؛ وخريطته تُظهر مجموع الإقليم كما ترسمه قاعدة OpenStreetMap، لا خطوط السيطرة.",
        mapLabel: "العيون", capital: "العيون — العاصمة المعلنة للجمهورية الصحراوية، وتديرها المغرب فعليًا", capitalCoord: [-13.1989, 27.15],
        independence: { label: "إعلان الجمهورية الصحراوية", date: "27 فبراير 1976" },
        currency: "درهم مغربي (MAD) في المنطقة التي يديرها المغرب", languages: "العربية (رسمية) والإسبانية والفرنسية",
        offices: [{ title: "رئيس الجمهورية الصحراوية", name: "إبراهيم غالي" }],
        gov: "إقليم متنازع عليه؛ إدارة مغربية في الغرب وسلطة الجمهورية الصحراوية في الشرق",
        gni: null, gniPc: null, gdp: null, mil: null,
        incomeNote: "لا تصدر بيانات البنك الدولي سلسلة دخل قومي أو ناتج محلي لهذا الإقليم المتنازع عليه.",
        known: "الفوسفات ومخزون السمك قبالة الساحل؛ نزاع على السيادة منذ 1975.",
        politics: "لم يجد مجلس الأمن ولاية المينورسو في أكتوبر 2026، فتوقفت عمليات البعثة في 1 نوفمبر 2026 بعد 35 عامًا ودخلت مرحلة التصفية (الأمم المتحدة، 1 نوفمبر 2026)؛ ويسيطر المغرب على معظم الإقليم غرب الجدار بينما تدير الجمهورية الصحراوية المنطقة الشرقية.",
        military: "لا توجد بيانات إنفاق عسكري للبنك الدولي؛ واستأنف الطرفان الأعمال العدائية في 2020 بحسب الأمم المتحدة.",
        borders: "المغرب شمالًا، والجزائر في مقطع قصير في أقصى الشمال الشرقي، وموريتانيا شرقًا وجنوبًا، والمحيط الأطلسي غربًا.",
        sources: [{ label: "أرشيف CIA World Factbook: حدود الإقليم (الجزائر 41 كم، موريتانيا 1,564 كم، المغرب 444 كم)", href: "https://thefactbook.org/western-sahara/land-boundaries" }, { label: "OpenStreetMap: حدود الإقليم (relation 2559126)", href: "https://www.openstreetmap.org/relation/2559126" }, { label: "الأمم المتحدة (1 نوفمبر 2026): انتهاء ولاية المينورسو", href: "https://www.un.org/sg/en/content/sg/statements/2026-11-01/statement-attributable-the-spokesperson-for-the-secretary-general-the-end-of-the-mandate-of-the-united-nations-mission-for-the-referendum-western-sahara-%28minurso%29" }, { label: "بعثة المينورسو: بدء الانسحاب", href: "https://minurso.unmissions.org/en/news/first-group-of-un-military-observers-departs-laayoune-as-minurso-begins-drawdown" }, { label: "وكالة الأنباء الصحراوية (23 أكتوبر 2026): الرئيس إبراهيم غالي", href: "https://www.spsrasd.info/en/2026/10/23/18483.html" }],
    },

];

/* ---------- صياغة الأرقام ---------- */
const usd = (v: number) => v >= 1e9
    ? (v / 1e9).toFixed(1).replace('.0', '') + ' مليار دولار'
    : (v / 1e6).toFixed(0) + ' مليون دولار';
const per = (v: number) => Math.round(v).toLocaleString('en-US') + ' دولار';
const money = (m: Money, f: (v: number) => string, label: string) =>
    m ? `${f(m.value)} (${label}، ${m.year})` : 'لا توجد بيانات متاحة لهذا المؤشر في النافذة المطلوبة';

/* ---------- خريطة البلد ---------- */
function CountryMap({ c }: { c: AtlasCountry }) {
    const m = atlasMaps[c.iso];
    if (!m) return null;
    const color = REGION[c.region].color;
    const [cx, cy] = m.cap;
    const capLabel = c.mapLabel || c.capital;
    const tw = capLabel.length * 13 + 30;
    const cands: [number, number][] = [[cx + 40, cy - 52], [cx - 40 - tw, cy - 52], [cx + 40, cy + 30], [cx - 40 - tw, cy + 30]];
    const ok = ([x, y]: [number, number]) => x > 6 && x + tw < m.w - 6 && y > 6 && y + 34 < m.h - 6;
    const [lx, ly] = cands.find(ok) || [Math.min(Math.max(cx + 34, 6), m.w - tw - 6), Math.max(Math.min(cy - 44, m.h - 40), 6)];
    const bar = [100, 200, 250, 500, 1000, 2000].filter(k => k / m.kmpp < m.w * 0.3).pop() || 100;
    const barPx = bar / m.kmpp;
    const mx = mapCountries.find(x => x.iso === c.iso);
    const iw = (m.mode === 'islands' ? 216 : 96), ih = (m.mode === 'islands' ? 150 : 92), ix = m.w - iw - 10, iy = m.h - ih - 8;
    const osm = osmInsets[c.iso];
    const isl = m.mode === 'islands' && ((m.ext && m.extu) || osm) ? (() => {
        const [ex0, ey0, ex1, ey1] = osm ? [0, 0, osm.w, osm.h] : m.extu!;
        const ew = Math.max(ex1 - ex0, 1e-6), eh = Math.max(ey1 - ey0, 1e-6);
        const LC = 92; // عمود التسمية على اليسار
        const sc = Math.min((iw - 10 - LC) / ew, (ih - 28) / eh);
        const tx = ix + LC + 5 + ((iw - 10 - LC) - ew * sc) / 2 - ex0 * sc;
        const ty = iy + 5 + ((ih - 28) - eh * sc) / 2 - ey0 * sc;
        const [wx0, wy0, wx1, wy1] = m.mainu || [0, 0, 0, 0];
        return { sc, tx, ty, win: [wx0 * sc + tx, wy0 * sc + ty, (wx1 - wx0) * sc, (wy1 - wy0) * sc] as [number, number, number, number] };
    })() : null;
    return <div className="atlas-mapwrap">
        <svg className="atlas-map" viewBox={`0 0 ${m.w} ${m.h}`} role="img" aria-label={`خريطة ${c.ar} وعاصمتها ${capLabel}`} dir="ltr" style={{ direction: 'ltr' }}>
            <rect width={m.w} height={m.h} fill="#08251a" />
            <g stroke="rgba(232,181,64,.10)" strokeWidth=".8">
                {Array.from({ length: Math.floor(m.h / 50) }, (_, i) => <line key={'h' + i} x1="0" y1={(i + 1) * 50} x2={m.w} y2={(i + 1) * 50} />)}
                {Array.from({ length: Math.floor(m.w / 50) }, (_, i) => <line key={'v' + i} x1={(i + 1) * 50} y1="0" x2={(i + 1) * 50} y2={m.h} />)}
            </g>
            <g fill="#123f2a" stroke="rgba(232,181,64,.34)" strokeWidth="1">{(m.nb || []).map((d, i) => <path key={i} d={d} />)}</g>
            <defs><pattern id={'hatch-' + c.iso} width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="9" height="9" fill={color} fillOpacity=".45" />
                <line x1="0" y1="0" x2="0" y2="9" stroke="#08251a" strokeWidth="2.6" />
            </pattern></defs>
            <path d={m.d} fill={color} fillOpacity=".88" stroke="#fbf0d6" strokeWidth="1.5" strokeLinejoin="round" />
            {m.disp && <path d={m.disp} fill={'url(#hatch-' + c.iso + ')'} stroke="#fbf0d6" strokeWidth="1.4" strokeDasharray="6 4" />}
            <g fill="rgba(251,240,214,.6)" fontFamily="inherit" fontSize="19" textAnchor="middle">{m.labels.map(([ar, x, y], i) => <text key={i} x={x} y={y}>{ar}</text>)}</g>
            <line x1={cx} y1={cy} x2={lx > cx ? lx : lx + tw} y2={ly + 17} stroke="#fbf0d6" strokeWidth="1" strokeDasharray="3 3" opacity=".8" />
            <circle cx={cx} cy={cy} r="5.5" fill="#c8312b" stroke="#fbf0d6" strokeWidth="2" />
            <rect x={lx} y={ly} width={tw} height="34" rx="17" fill="#08251a" stroke="#e8b540" strokeWidth="1.4" />
            <text x={lx + tw / 2} y={ly + 24} textAnchor="middle" fontFamily="inherit" fontSize="21" fill="#fbf0d6">{capLabel}</text>
            {isl ? <g>
                <rect x={ix} y={iy} width={iw} height={ih} rx="8" fill="rgba(10,40,26,.9)" stroke="rgba(232,181,64,.45)" />
                <g transform={`translate(${isl.tx},${isl.ty}) scale(${isl.sc})`}>
                    <path d={osm ? osm.d : m.ext} fill={color} fillOpacity=".85" stroke="#fbf0d6" strokeWidth={0.6 / isl.sc} strokeLinejoin="round" />
                </g>
                {(() => {
                    const mx2 = isl.tx + (osm ? osm.cap[0] : cx) * isl.sc, my2 = isl.ty + (osm ? osm.cap[1] : cy) * isl.sc;
                    const lw = Math.max(capLabel.length * 10 + 16, 60), lh = 26, lx2 = ix + 6, ly2 = iy + 10;
                    return <g>
                        <line x1={lx2 + lw} y1={ly2 + lh / 2} x2={mx2} y2={my2} stroke="#fbf0d6" strokeWidth="1" strokeDasharray="3 2" opacity=".85" />
                        <circle cx={mx2} cy={my2} r="4.2" fill="#c8312b" stroke="#fbf0d6" strokeWidth="1.5" />
                        <rect x={lx2} y={ly2} width={lw} height={lh} rx="13" fill="#08251a" stroke="#e8b540" strokeWidth="1.2" />
                        <text x={lx2 + lw / 2} y={ly2 + 18} textAnchor="middle" fontFamily="inherit" fontSize="16" fill="#fbf0d6">{capLabel}</text>
                    </g>;
                })()}
                {m.mainu ? <rect x={isl.win[0]} y={isl.win[1]} width={Math.max(isl.win[2], 2)} height={Math.max(isl.win[3], 2)} fill="none" stroke="#e8b540" strokeWidth="1.2" strokeDasharray="3 2" /> : null}
                <text x={ix + iw / 2} y={iy + ih - 4} textAnchor="middle" fontFamily="inherit" fontSize="14" fill="rgba(251,240,214,.8)">{osm ? osm.scope : (m.insetLabel || 'كامل الأرخبيل')}</text>
            </g> : mx && <g>
                <rect x={ix} y={iy} width={iw} height={ih} rx="8" fill="rgba(10,40,26,.85)" stroke="rgba(232,181,64,.35)" />
                <g transform={`translate(${ix + 4},${iy + 2}) scale(${(iw - 8) / 750},${(ih - 4) / 740})`}>
                    {mapCountries.filter(k => k.d).map(k => <path key={k.iso} d={k.d} fill={k.iso === c.iso ? '#e8b540' : '#1a5a3b'} stroke="rgba(232,181,64,.25)" strokeWidth="1.2" />)}
                </g>
            </g>}
            <g fontFamily="inherit" fontSize="17" fill="rgba(251,240,214,.8)">
                <text x={m.w - 44} y="26" textAnchor="middle">شمال ↑</text>
                <line x1="18" y1="34" x2={18 + barPx} y2="34" stroke="#fbf0d6" strokeWidth="3" />
                <text x={18 + barPx / 2} y="26" textAnchor="middle">{bar} كم</text>
            </g>
        </svg>
        {osm && <p className="atlas-src" style={{ margin: '4px 8px 6px' }}>إطار الجزيرة: {osm.scope}. حدود الساحل: © <TextLink href="https://www.openstreetmap.org/copyright">مساهمو OpenStreetMap</TextLink> (رخصة ODbL 1.0، جُلبت من Overpass في 29 نوفمبر 2026) ومبسّطة. الخريطة الكبيرة من Natural Earth.</p>}
    </div>;
}

/* ---------- بطاقة بلد ---------- */
function SrcLine({ items, pre }: { items: { label: string; href: string }[]; pre: string }) {
    return <p className="atlas-src">{pre} {items.map((s, i) => <React.Fragment key={s.href + i}>{i > 0 && ' · '}<TextLink href={s.href}>{s.label}</TextLink></React.Fragment>)}</p>;
}
function ProfileBlock({ iso }: { iso: string }) {
    const p = countryProfiles[iso];
    const cp0 = capitalProfiles[iso];
    const cp = cp0 && p?.capitalSources ? { ...cp0, sources: [...p.capitalSources, ...cp0.sources.filter(x => !p.capitalSources!.some(y => y.href === x.href))] } : cp0;
    if (!p) return null;
    return <div className="atlas-prof">
        {p.capitalNote && <><p className="atlas-pol"><b>ملاحظة عن العاصمة: </b>{p.capitalNote}</p>{p.capitalSources && <SrcLine pre="مصادر العاصمة:" items={p.capitalSources} />}</>}
        {cp && <><h4 className="atlas-prof-h">تاريخ العاصمة: {cp.name}</h4>
            {cp.role && <p className="atlas-pol"><b>الدور: </b>{cp.role}</p>}
            <p className="atlas-pol">{cp.text}</p>
            <SrcLine pre="مصادر العاصمة:" items={cp.sources} /></>}
        <h4 className="atlas-prof-h">نبذة تاريخية</h4>
        <p className="atlas-pol">{p.history.text}</p>
        <SrcLine pre="مصادر التاريخ:" items={p.history.sources} />
        <h4 className="atlas-prof-h">المشكلات الحالية <span className="atlas-asof">(تاريخ أحدث مصدر في القائمة: {p.problems.asOf}، ولكل بند تاريخه ومصدره)</span></h4>
        <ul className="atlas-prof-list">{p.problems.items.map((t, i) => <li key={i}>{t}</li>)}</ul>
        <SrcLine pre="مصادر المشكلات:" items={p.problems.sources} />
    </div>;
}

function TasteBlock({ iso }: { iso: string }) {
    const t = countryTaste[iso];
    if (!t) return null;
    return <div className="atlas-prof">
        <h4 className="atlas-prof-h">من المطبخ</h4>
        <ul className="atlas-prof-list">{t.dishes.map((d, i) => <li key={i}><b>{d.ar}</b> (<bdi dir="ltr">{d.en}</bdi>): {d.note}.</li>)}</ul>
        <SrcLine pre="مصادر المطبخ:" items={t.dishSources} />
        {t.landmarks.length > 0 && <>
        <h4 className="atlas-prof-h">معالم مسجلة في التراث العالمي <span className="atlas-asof">(بالاسم وسنة التسجيل، كما في صفحات مركز التراث العالمي وويكيبيديا في 30 نوفمبر 2026)</span></h4>
        <ul className="atlas-prof-list">{t.landmarks.map((l, i) => <li key={i}>{l.ar} ({l.year})</li>)}</ul>
        <SrcLine pre="مصادر المعالم:" items={t.landmarkSources} />
        </>}
        {t.landmarks.length === 0 && t.landmarkSources.length > 0 && <>
        <h4 className="atlas-prof-h">معالم مسجلة في التراث العالمي</h4>
        <p className="atlas-pol">لا مواقع مسجلة لهذه الدولة في قائمة التراث العالمي حتى مراجعتنا لصفحتها لدى مركز التراث العالمي في 30 نوفمبر 2026؛ وقد يكون لها مواقع على القائمة المؤقتة ترشحها لاحقًا.</p>
        <SrcLine pre="مصادر المعالم:" items={t.landmarkSources} />
        </>}
        {t.visitorLandmarks && t.visitorLandmarks.length > 0 && <>
        <h4 className="atlas-prof-h">معالم زائرة <span className="atlas-asof">(ليست مواقع تراث عالمي)</span></h4>
        <ul className="atlas-prof-list">{t.visitorLandmarks.map((v, i) => <li key={i}><b>{v.ar}</b>: {v.note}.</li>)}</ul>
        {t.visitorLandmarks.map((v, i) => <SrcLine key={i} pre="مصادر المعلم:" items={v.sources} />)}
        </>}
    </div>;
}

function CountryCard({ c }: { c: AtlasCountry }) {
    return <article className="atlas-card" id={'atlas-' + c.iso}>
        <header className="atlas-head">
            {c.flag ? <img className="atlas-flag" src={c.flag} alt={`علم ${c.ar}`} loading="lazy" /> : <span className="atlas-flag is-none" aria-hidden="true" />}
            <div>
                <h3>{c.ar}</h3>
                <p className="atlas-sub"><bdi dir="ltr">{c.en}</bdi> · {REGION[c.region].ar}</p>
            </div>
        </header>
        {c.flagNote && <p className="atlas-src">{c.flagNote}</p>}
        <CountryMap c={c} />
        <Facts items={[
            { label: 'العاصمة', value: c.capital },
            { label: c.independence.label, value: c.independence.date },
            { label: 'العملة', value: c.currency },
            { label: 'اللغات', value: c.languages },
            ...c.offices.map(o => ({ label: o.title, value: o.name })),
            { label: 'نظام الحكم', value: c.gov },
            { label: 'الدخل القومي الإجمالي (طريقة أطلس)', value: money(c.gni, usd, 'قيمة جارية') },
            { label: 'الدخل القومي للفرد (طريقة أطلس)', value: money(c.gniPc, per, 'قيمة جارية') },
            { label: 'الناتج المحلي الإجمالي', value: money(c.gdp, usd, 'قيمة جارية') },
            ...(c.animal ? [{ label: 'الحيوان أو الطائر الوطني', value: <>{c.animal.ar} — {c.animal.note} <TextLink href={c.animal.src.href}>{c.animal.src.label}</TextLink></> }] : []),
        ]} />
        {c.incomeNote && <p className="atlas-src">{c.incomeNote}</p>}
        <p className="atlas-known"><b>أشهر ما تُعرف به: </b>{c.known}</p>
        <p className="atlas-pol"><b>الوضع السياسي: </b>{c.politics}</p>
        <p className="atlas-pol"><b>الوضع العسكري: </b>{c.military}</p>
        {c.borders && <p className="atlas-pol"><b>الحدود: </b>{c.borders}</p>}
        <ProfileBlock iso={c.iso} />
        <TasteBlock iso={c.iso} />
        <p className="atlas-src">المصادر: {c.sources.map((s, i) => <React.Fragment key={s.href}>{i > 0 && ' · '}<TextLink href={s.href}>{s.label}</TextLink></React.Fragment>)}</p>
    </article>;
}

/* ---------- الصفحة ---------- */
export function AtlasPage() {
    const [reg, setReg] = React.useState<string>('all');
    const list = atlasCountries.filter(c => reg === 'all' || c.region === reg);
    return <Group label="أطلس الدول" heading="أطلس دول أفريقيا">
        <Paragraph>لكل دولة في هذا الأطلس خريطتها الخاصة بحدودها، وعاصمتها موسومة على الخريطة، مع العلم والاستقلال والعملة واللغات والحاكم ونظام الحكم والدخل القومي والحيوان الوطني، وسطرين عن الوضع السياسي والعسكري. الأرقام الاقتصادية من البنك الدولي بمؤشر واحد لكل الدول، وكل رقم مقترن بسنتِه. الدخل القومي الإجمالي والدخل القومي للفرد بطريقة أطلس (المؤشرَان NY.GNP.ATLS.CD و NY.GNP.PCAP.CD)، والناتج المحلي الإجمالي مؤشر منفصل (NY.GDP.MKTP.CD)، والإنفاق العسكري نسبة من الناتج المحلي (MS.MIL.XPND.GD.ZS).</Paragraph>
        <Callout title="حدود الخريطة">
            الخطوط مرسومة من بيانات geoBoundaries المبسطة (رخصة CC BY 4.0). مخططا الصحراء الغربية وأرض الصومال مرسومان وفق علاقتي OpenStreetMap المذكورتين في بطاقتيهما (© مساهمو OpenStreetMap، رخصة ODbL). خريطة القارة في قسم الخريطة من Natural Earth (ملكية عامة). على بطاقة الدولة علامة واحدة للعاصمة، وأدوارها المتعددة (إدارية أو تشريعية أو ملكية أو اقتصادية) مذكورة في نص البطاقة وليست كل مدينة منها معلّمة. المنطقة المتنازع عليها تُظلَّل بخط متقطع داخل شكل الدولة عندما تتوفر لها بيانات حدودية مستقلة، كما في بطاقة المغرب. وحيث لا تتوفر حدود منفصلة، يُذكر النزاع في نص البطاقة بمصدره. وحدود الإقليمين المتنازع عليهما (الصحراء الغربية وأرض الصومال) تُظهر الامتداد المُعلن لا خط السيطرة الفعلية، ويُشرح الفرق في نص كل بطاقة. والدول غير المعترف بها أو المتنازع عليها تُعرض منفصلة عن الدول الأعضاء في الأمم المتحدة، دون حسم سيادة.
        </Callout>
        <div className="fauna-filter" role="group" aria-label="المنطقة">
            <button type="button" className="fauna-chip" aria-pressed={reg === 'all'} onClick={() => setReg('all')}>كل الأقاليم<span>{atlasCountries.length}</span></button>
            {Object.entries(REGION).map(([k, v]) => {
                const n = atlasCountries.filter(c => c.region === k).length;
                return n > 0 ? <button type="button" key={k} className="fauna-chip" aria-pressed={reg === k} onClick={() => setReg(k)}>{v.ar}<span>{n}</span></button> : null;
            })}
        </div>
        <div className="atlas-grid">{list.map(c => <CountryCard key={c.iso} c={c} />)}</div>
        <Caption>54 دولة عضوًا في الأمم المتحدة، ومعها بطاقتان منفصلتان للأقاليم المتنازع عليها أو المعلنة ذاتيًا (الصحراء الغربية وأرض الصومال) — 56 بطاقة في الأطلس، ولا تُحتسب هاتان البطاقتان ضمن الخمسين والأربع. آخر تحديث للبيانات: نوفمبر 2026.</Caption>
    </Group>;
}
