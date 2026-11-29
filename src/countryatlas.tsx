import * as React from 'react';
import { Group, Heading, Paragraph, Facts, Caption, Callout, TextLink } from './kit';
import { countries as mapCountries } from './mapdata';
import { atlasMaps } from './atlasmaps';
import flagEGY from './flags/EGY.svg';
import flagNGA from './flags/NGA.svg';
import flagKEN from './flags/KEN.svg';
import flagCOD from './flags/COD.svg';
import flagZAF from './flags/ZAF.svg';
import flagSYC from './flags/SYC.svg';
import flagMAR from './flags/MAR.svg';
import flagETH from './flags/ETH.svg';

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
    capital: string;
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
    sources: { label: string; href: string }[];
};

const W = 'https://en.wikipedia.org/wiki/';
const WB = 'https://data.worldbank.org/indicator/';
const FLAG = (file: string) => 'https://commons.wikimedia.org/wiki/File:' + file;

const REGION: Record<string, { ar: string; color: string }> = {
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
        politics: 'رئيس الوزراء هو رئيس الحكومة الفعلي، والرئيس منصب رمزي. أُعيد تعيين آبي أحمد رئيسًا للوزراء بعد انتخابات أكتوبر 2026 بحسب وكالة الأنباء الإثيوبية والأناضول.',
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
        iso: 'ZAF', ar: 'جنوب أفريقيا', en: 'South Africa', region: 'S', status: 'member', flag: flagZAF,
        capital: 'بريتوريا (التنفيذية)، كيب تاون (التشريعية)، بلومفونتين (القضائية)', capitalCoord: [28.1881, -25.7461],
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
];

/* ---------- صياغة الأرقام ---------- */
const usd = (v: number) => v >= 1e9
    ? (v / 1e9).toFixed(1).replace('.0', '') + ' مليار دولار'
    : (v / 1e6).toFixed(0) + ' مليون دولار';
const per = (v: number) => Math.round(v).toLocaleString('en-US') + ' دولار';
const money = (m: Money, f: (v: number) => string, label: string) =>
    m ? `${f(m.value)} (${label}، ${m.year})` : 'لا توجد بيانات';

/* ---------- خريطة البلد ---------- */
function CountryMap({ c }: { c: AtlasCountry }) {
    const m = atlasMaps[c.iso];
    if (!m) return null;
    const color = REGION[c.region].color;
    const [cx, cy] = m.cap;
    const tw = c.capital.length * 13 + 30;
    const cands: [number, number][] = [[cx + 40, cy - 52], [cx - 40 - tw, cy - 52], [cx + 40, cy + 30], [cx - 40 - tw, cy + 30]];
    const ok = ([x, y]: [number, number]) => x > 6 && x + tw < m.w - 6 && y > 6 && y + 34 < m.h - 6;
    const [lx, ly] = cands.find(ok) || [Math.min(Math.max(cx + 34, 6), m.w - tw - 6), Math.max(Math.min(cy - 44, m.h - 40), 6)];
    const bar = [100, 200, 250, 500, 1000, 2000].filter(k => k / m.kmpp < m.w * 0.3).pop() || 100;
    const barPx = bar / m.kmpp;
    const mx = mapCountries.find(x => x.iso === c.iso);
    const iw = (m.mode === 'islands' ? 128 : 96), ih = (m.mode === 'islands' ? 108 : 92), ix = m.w - iw - 10, iy = m.h - ih - 8;
    const isl = m.mode === 'islands' && m.ext && m.extu ? (() => {
        const [ex0, ey0, ex1, ey1] = m.extu!;
        const ew = Math.max(ex1 - ex0, 1e-6), eh = Math.max(ey1 - ey0, 1e-6);
        const sc = Math.min((iw - 10) / ew, (ih - 10) / eh);
        const tx = ix + 5 + ((iw - 10) - ew * sc) / 2 - ex0 * sc;
        const ty = iy + 5 + ((ih - 10) - eh * sc) / 2 - ey0 * sc;
        const [wx0, wy0, wx1, wy1] = m.mainu || [0, 0, 0, 0];
        return { sc, tx, ty, win: [wx0 * sc + tx, wy0 * sc + ty, (wx1 - wx0) * sc, (wy1 - wy0) * sc] as [number, number, number, number] };
    })() : null;
    return <div className="atlas-mapwrap">
        <svg className="atlas-map" viewBox={`0 0 ${m.w} ${m.h}`} role="img" aria-label={`خريطة ${c.ar} وعاصمتها ${c.capital}`} dir="ltr" style={{ direction: 'ltr' }}>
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
            <text x={lx + tw / 2} y={ly + 24} textAnchor="middle" fontFamily="inherit" fontSize="21" fill="#fbf0d6">{c.capital}</text>
            {isl ? <g>
                <rect x={ix} y={iy} width={iw} height={ih} rx="8" fill="rgba(10,40,26,.9)" stroke="rgba(232,181,64,.45)" />
                <g transform={`translate(${isl.tx},${isl.ty}) scale(${isl.sc})`}>
                    <path d={m.ext} fill={color} fillOpacity=".85" stroke="#fbf0d6" strokeWidth={0.6 / isl.sc} />
                </g>
                <rect x={isl.win[0]} y={isl.win[1]} width={Math.max(isl.win[2], 2)} height={Math.max(isl.win[3], 2)} fill="none" stroke="#e8b540" strokeWidth="1.2" strokeDasharray="3 2" />
                <text x={ix + iw / 2} y={iy + ih - 4} textAnchor="middle" fontFamily="inherit" fontSize="12" fill="rgba(251,240,214,.75)">كامل الأرخبيل</text>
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
    </div>;
}

/* ---------- بطاقة بلد ---------- */
function CountryCard({ c }: { c: AtlasCountry }) {
    return <article className="atlas-card" id={'atlas-' + c.iso}>
        <header className="atlas-head">
            {c.flag ? <img className="atlas-flag" src={c.flag} alt={`علم ${c.ar}`} loading="lazy" /> : <span className="atlas-flag is-none" aria-hidden="true" />}
            <div>
                <h3>{c.ar}</h3>
                <p className="atlas-sub"><bdi dir="ltr">{c.en}</bdi> · {REGION[c.region].ar}</p>
            </div>
        </header>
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
        <p className="atlas-known"><b>أشهر ما تُعرف به: </b>{c.known}</p>
        <p className="atlas-pol"><b>الوضع السياسي: </b>{c.politics}</p>
        <p className="atlas-pol"><b>الوضع العسكري: </b>{c.military}</p>
        {c.borders && <p className="atlas-pol"><b>الحدود: </b>{c.borders}</p>}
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
            الخطوط مرسومة من بيانات geoBoundaries المبسطة. المنطقة المتنازع عليها تُظلَّل بخط متقطع داخل شكل الدولة عندما تتوفر لها بيانات حدودية مستقلة، كما في بطاقة المغرب. وحيث لا تتوفر حدود منفصلة، يُذكر النزاع في نص البطاقة بمصدره. والدول غير المعترف بها أو المتنازع عليها تُعرض منفصلة عن الدول الأعضاء في الأمم المتحدة، دون حسم سيادة.
        </Callout>
        <div className="fauna-filter" role="group" aria-label="المنطقة">
            <button type="button" className="fauna-chip" aria-pressed={reg === 'all'} onClick={() => setReg('all')}>كل الأقاليم<span>{atlasCountries.length}</span></button>
            {Object.entries(REGION).map(([k, v]) => {
                const n = atlasCountries.filter(c => c.region === k).length;
                return n > 0 ? <button type="button" key={k} className="fauna-chip" aria-pressed={reg === k} onClick={() => setReg(k)}>{v.ar}<span>{n}</span></button> : null;
            })}
        </div>
        <div className="atlas-grid">{list.map(c => <CountryCard key={c.iso} c={c} />)}</div>
        <Caption>الدفعة الأولى: {atlasCountries.length} دول كاملة. باقي دول القارة تُضاف بالبيانات نفسها وبنفس التدقيق قبل النشر. آخر تحديث للبيانات: نوفمبر 2026.</Caption>
    </Group>;
}
