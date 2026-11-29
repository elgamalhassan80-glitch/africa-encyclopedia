// Ruler gallery module for the Egypt section (no maps, no eras).
// Copy to src/egypt_rulers.tsx, put the ruler jpgs in src/photos/, import in App.tsx.
import React from 'react';
import { Callout } from '@instinct/files';
import rul01 from './photos/egypt-ruler-01.jpg';
import rul02 from './photos/egypt-ruler-02.jpg';
import rul03 from './photos/egypt-ruler-03.jpg';
import rul04 from './photos/egypt-ruler-04.jpg';
import rul05 from './photos/egypt-ruler-05.jpg';
import rul06 from './photos/egypt-ruler-06.jpg';
import rul07 from './photos/egypt-ruler-07.jpg';
import rul08 from './photos/egypt-ruler-08.jpg';
import rul09 from './photos/egypt-ruler-09.jpg';
import rul10 from './photos/egypt-ruler-10.jpg';
import rul11 from './photos/egypt-ruler-11.jpg';
import rul12 from './photos/egypt-ruler-12.jpg';
import rul13 from './photos/egypt-ruler-13.jpg';
import rul14 from './photos/egypt-ruler-14.jpg';
import rul15 from './photos/egypt-ruler-15.jpg';
import rul17 from './photos/egypt-ruler-17.jpg';
import rul18 from './photos/egypt-ruler-18.jpg';
import rul19 from './photos/egypt-ruler-19.jpg';
import rul20 from './photos/egypt-ruler-20.jpg';

type Ruler = {
    ar: string; en: string; role: string; reign: string; note: string; img?: string; credit?: string; page?: string; era: 'الأسرة العلوية' | 'الجمهورية';
};

export const egyptRulers: Ruler[] = [
    { ar: 'محمد علي باشا', en: 'Muhammad Ali Pasha', role: 'والٍ', reign: '17 مايو 1805 – 20 يوليو 1848', era: 'الأسرة العلوية', img: rul01, credit: 'أوغست كودر · ملك عام', note: 'مؤسس مصر الحديثة: جيش نظامي ومدارس ومصانع وبعثات، وتوسع في السودان والحجاز وبلاد الشام.' },
    { ar: 'إبراهيم باشا', en: 'Ibrahim Pasha', role: 'والٍ', reign: '20 يوليو 1848 – 10 نوفمبر 1848', era: 'الأسرة العلوية', img: rul02, credit: 'جول ألفريد فينسنت ريجو · ملك عام', note: 'قائد جيوش أبيه وابن محمد علي، حكم شهورًا قليلة في مرض أبيه ثم توفي قبله.' },
    { ar: 'عباس حلمي الأول', en: 'Abbas I', role: 'والٍ', reign: '10 نوفمبر 1848 – 13 يوليو 1854', era: 'الأسرة العلوية', img: rul03, credit: 'مؤلف غير معروف · ملك عام', note: 'حفيد محمد علي، غلب على عهده التوفير وتقليص نفقات الجيش والمدارس، وبدأ خط السكة الحديد.' },
    { ar: 'محمد سعيد باشا', en: 'Sa\'id Pasha', role: 'والٍ', reign: '13 يوليو 1854 – 17 يناير 1863', era: 'الأسرة العلوية', img: rul04, credit: 'نادار · ملك عام', note: 'منح امتياز قناة السويس لديليسبس سنة 1854، وألغى الرق رسميًا في مصر سنة 1857.' },
    { ar: 'إسماعيل باشا', en: 'Isma\'il Pasha', role: 'والٍ ثم خديوي', reign: '19 يناير 1863 – 26 يونيو 1879', era: 'الأسرة العلوية', img: rul05, credit: 'مؤلف غير معروف · ملك عام (مكتبة الكونغرس)', note: 'حصل على لقب خديوي سنة 1867 وافتتح قناة السويس سنة 1869، ووسّع القاهرة على الطراز الأوروبي، لكن الديون أدت إلى عزله.' },
    { ar: 'محمد توفيق باشا', en: 'Tewfik Pasha', role: 'خديوي', reign: '26 يونيو 1879 – 7 يناير 1892', era: 'الأسرة العلوية', img: rul06, credit: 'مؤلف غير معروف · ملك عام (المجموعة الملكية)', note: 'حكم في ذروة الأزمة المالية والثورة العرابية، ودخلت مصر في عهده الاحتلال البريطاني سنة 1882.' },
    { ar: 'عباس حلمي الثاني', en: 'Abbas II', role: 'خديوي', reign: '8 يناير 1892 – 19 ديسمبر 1914', era: 'الأسرة العلوية', img: rul07, credit: 'مؤلف غير معروف · ملك عام', note: 'حاول مقاومة النفوذ البريطاني بالتقارب مع الحركة الوطنية، وعُزل مع إعلان الحماية البريطانية سنة 1914.' },
    { ar: 'حسين كامل', en: 'Hussein Kamel', role: 'سلطان', reign: '19 ديسمبر 1914 – 9 أكتوبر 1917', era: 'الأسرة العلوية', img: rul08, credit: 'تشارلز شوسو-فلافيان · ملك عام (جورج إيستمان هاوس)', note: 'أول سلطان لمصر في عهد الحماية البريطانية، وأعلنت في عهده الحماية رسميًا سنة 1914.' },
    { ar: 'فؤاد الأول', en: 'Fuad I', role: 'سلطان ثم ملك', reign: '9 أكتوبر 1917 – 28 أبريل 1936', era: 'الأسرة العلوية', img: rul09, credit: 'فيليب دي لازلو · ملك عام', note: 'صار ملكًا سنة 1922 بعد تصريح الاستقلال، وأُصدر في عهده دستور 1923 وأسست الجامعة الأهلية (القاهرة).' },
    { ar: 'فاروق الأول', en: 'Farouk I', role: 'ملك', reign: '28 أبريل 1936 – 26 يوليو 1952', era: 'الأسرة العلوية', img: rul10, credit: 'رياض شحاتة · ملك عام', note: 'ملك في سن السادسة عشرة، وشهدت نهاية عهده حرب 1948 والاضطراب السياسي ثم ثورة 1952 وتنازله.' },
    { ar: 'أحمد فؤاد الثاني', en: 'Fuad II', role: 'ملك اسمي', reign: '26 يوليو 1952 – 18 يونيو 1953', era: 'الأسرة العلوية', img: rul11, credit: 'صورة رسمية · ملك عام', note: 'ملك طفل لم يتجاوز أشهرًا، وحكم مجلس وصاية نيابة عنه حتى إعلان الجمهورية في 18 يونيو 1953.' },
    { ar: 'محمد نجيب', en: 'Muhammad Naguib', role: 'رئيس', reign: '18 يونيو 1953 – 14 نوفمبر 1954', era: 'الجمهورية', img: rul12, credit: 'الرئاسة المصرية · ملك عام', note: 'أول رئيس لجمهورية مصر بعد إلغاء الملكية، وأحد قادة حركة الضباط الأحرار.' },
    { ar: 'جمال عبد الناصر', en: 'Gamal Abdel Nasser', role: 'رئيس', reign: '23 يونيو 1956 – 28 سبتمبر 1970 (رئيسًا لمجلس قيادة الثورة من 1954)', era: 'الجمهورية', img: rul13, credit: 'مصور غير معروف · ملك عام', note: 'أمّم قناة السويس سنة 1956 وبنى السد العالي، وكان من مؤسسي حركة عدم الانحياز، وتوفي في المنصب سنة 1970.' },
    { ar: 'أنور السادات', en: 'Anwar Sadat', role: 'رئيس', reign: '15 أكتوبر 1970 – 6 أكتوبر 1981 (قائمًا بأعمال الرئيس من 28 سبتمبر 1970)', era: 'الجمهورية', img: rul14, credit: 'صورة رسمية · ملك عام', note: 'قاد حرب أكتوبر 1973 ثم مسار السلام مع إسرائيل (كامب ديفيد 1978، المعاهدة 1979)، واغتيل سنة 1981.' },
    { ar: 'صوفي أبو طالب', en: 'Sufi Abu Taleb', role: 'رئيس مؤقت', reign: '6 – 14 أكتوبر 1981', era: 'الجمهورية', note: 'رئيس مجلس الشعب تولّى الرئاسة مؤقتًا ثمانية أيام بين اغتيال السادات وانتخاب مبارك، بحسب ترتيب الدستور.' },
    { ar: 'حسني مبارك', en: 'Hosni Mubarak', role: 'رئيس', reign: '14 أكتوبر 1981 – 11 فبراير 2011', era: 'الجمهورية', img: rul15, credit: 'الرئاسة المصرية (صورة رسمية 1985) · ملك عام', note: 'أطول من حكم مصر في العصر الجمهوري (نحو 30 سنة)، وتنحّى في 11 فبراير 2011 بعد ثورة 25 يناير.' },
    { ar: 'محمد حسين طنطاوي', en: 'Mohamed Hussein Tantawi', role: 'رئيس الدولة فعليًا', reign: '11 فبراير 2011 – 30 يونيو 2012', era: 'الجمهورية', img: rul17, credit: 'هيلين ستيكل · ملك عام', note: 'رئيس المجلس الأعلى للقوات المسلحة الذي أدار شؤون الدولة بعد تنحي مبارك حتى انتخاب رئيس جديد.' },
    { ar: 'محمد مرسي', en: 'Mohamed Morsi', role: 'رئيس', reign: '30 يونيو 2012 – 3 يوليو 2013', era: 'الجمهورية', img: rul18, credit: 'ويلسون دياس · CC BY 3.0 BR', note: 'أول رئيس مدني منتخب بعد 2011، وعُزل في 3 يوليو 2013 بعد احتجاجات واسعة.' },
    { ar: 'عدلي منصور', en: 'Adly Mansour', role: 'رئيس مؤقت', reign: '4 يوليو 2013 – 8 يونيو 2014', era: 'الجمهورية', img: rul19, credit: 'فادي رياض · CC BY-SA 4.0', note: 'رئيس المحكمة الدستورية العليا، تولّى الرئاسة مؤقتًا وأُجريت في عهده انتخابات 2014.' },
    { ar: 'عبد الفتاح السيسي', en: 'Abdel Fattah el-Sisi', role: 'رئيس', reign: '8 يونيو 2014 – الآن', era: 'الجمهورية', img: rul20, credit: 'وزارة الاتصالات وتكنولوجيا المعلومات المصرية · CC BY 4.0', note: 'انتُخب سنة 2014 وأُعيد انتخابه في 2018 و2023، وفي عهده افتُتح المتحف المصري الكبير.' },
];

export const egyptAncientRulers: { ar: string; en: string; when: string; note: string }[] = [
    { ar: 'مينا (نارمر)', en: 'Narmer', when: 'نحو 3100 ق.م', note: 'يُنسب إليه توحيد الوجهين القبلي والبحري، ولوحة نارمر من أهم وثائق ذلك العصر.' },
    { ar: 'زوسر', en: 'Djoser', when: 'نحو 2650 ق.م', note: 'صاحب هرم سقارة المدرج، أول بناء حجري ضخم في العالم، بتصميم الوزير إمحوتب.' },
    { ar: 'خوفو', en: 'Khufu', when: 'نحو 2560 ق.م', note: 'باني الهرم الأكبر بالجيزة، الوحيد الباقي من عجائب الدنيا السبع القديمة.' },
    { ar: 'سنوسرت الثالث', en: 'Senusret III', when: 'نحو 1870 ق.م', note: 'أعاد مركزية الدولة الوسطى ووسّع النوبة بحصون مثل بوهين وسمنة.' },
    { ar: 'حتشبسوت', en: 'Hatshepsut', when: 'من نحو 1479 إلى 1458 ق.م', note: 'ملكة حكمت كفرعون، أرسلت رحلة إلى بونت وبنَت معبد الدير البحري.' },
    { ar: 'تحتمس الثالث', en: 'Thutmose III', when: 'من نحو 1458 إلى 1425 ق.م', note: 'قائد معركة مجدو (نحو 1457 ق.م) وأوسع حدود مصر في بلاد الشام.' },
    { ar: 'أخناتون', en: 'Akhenaten', when: 'من نحو 1353 إلى 1336 ق.م', note: 'صاحب التجربة الدينية على آتون والعاصمة الجديدة أخيتاتون (تل العمارنة).' },
    { ar: 'رمسيس الثاني', en: 'Ramesses II', when: 'من نحو 1279 إلى 1213 ق.م', note: 'حكم نحو 66 سنة، وبنى أبو سمبل ومعابد الكرنك والرامسيوم، ووقّع معاهدة قادش.' },
    { ar: 'بسماتيك الأول', en: 'Psamtik I', when: 'من 664 إلى 610 ق.م', note: 'طرد الآشوريين وأعاد توحيد مصر في نهضة سايس، وشجّع التبادل مع الإغريق.' },
    { ar: 'بطليموس الأول', en: 'Ptolemy I', when: 'من 305 إلى 282 ق.م', note: 'مؤسس الدولة البطلمية ومؤسس مكتبة الإسكندرية بحسب التقليد.' },
    { ar: 'كليوباترا السابعة', en: 'Cleopatra VII', when: 'من 51 إلى 30 ق.م', note: 'آخر حكام مصر البطالمة، وانتهى عهدها بضم مصر إلى روما.' },
    { ar: 'عمرو بن العاص', en: 'Amr ibn al-As', when: 'من 641 إلى 664 م', note: 'قاد الفتح العربي لمصر وأسّس مدينة الفسطاط.' },
    { ar: 'المعز لدين الله الفاطمي', en: 'Al-Muizz', when: 'من 969 إلى 975 م', note: 'في عهده تأسست القاهرة وانتقلت الخلافة الفاطمية إلى مصر.' },
    { ar: 'صلاح الدين الأيوبي', en: 'Saladin', when: 'من 1171 إلى 1193 م', note: 'أسّس الدولة الأيوبية وبنى قلعة الجبل، وواجه الصليبيين حتى معركة حطين.' },
    { ar: 'الظاهر بيبرس', en: 'Baibars', when: 'من 1260 إلى 1277 م', note: 'من قادة عين جالوت وأول سلاطين المماليك البحرية البارزين، وسّع النفوذ في الشام.' },
    { ar: 'قايتباي', en: 'Qaitbay', when: 'من 1468 إلى 1496 م', note: 'من كبار سلاطين المماليك الشراكسة، وبنى قلعة الإسكندرية التي تحمل اسمه.' },
];

function RulerCard({ r }: { r: Ruler }) {
    return <article className="egc-ruler">
        {r.img
            ? <img className="egc-ruler-img" src={r.img} alt={r.ar} loading="lazy" />
            : <div className="egc-ruler-img egc-ruler-noimg" aria-hidden="true">{r.ar.split(' ')[0]}</div>}
        <div className="egc-ruler-body">
            <p className="egc-ruler-role">{r.role}</p>
            <h4 className="egc-ruler-name">{r.ar}</h4>
            <p className="egc-ruler-dates">{r.reign}</p>
            <p className="egc-ruler-note">{r.note}</p>
            {r.credit && <p className="egc-credit">صورة: {r.credit}</p>}
        </div>
    </article>;
}

export function EgyptRulers() {
    const dynasty = egyptRulers.filter(r => r.era === 'الأسرة العلوية');
    const republic = egyptRulers.filter(r => r.era === 'الجمهورية');
    return <>
        <p className="egc-lead">أسرة محمد علي (1805–1953): من الوالي إلى الخديوي إلى السلطان إلى الملك، ثم رؤساء الجمهورية من 1953 حتى اليوم. الرتبة المكتوبة على كل بطاقة هي اللقب الرسمي في تلك الفترة، والتواريخ هي تواريخ تولّي المنصب وانتهائه، لا تواريخ الميلاد والوفاة.</p>
        <h3 className="egc-sub-head">أسرة محمد علي</h3>
        <div className="egc-rulers">{dynasty.map(r => <RulerCard key={r.ar} r={r} />)}</div>
        <h3 className="egc-sub-head">رؤساء الجمهورية</h3>
        <div className="egc-rulers">{republic.map(r => <RulerCard key={r.ar} r={r} />)}</div>
        <Callout title="عن الفترات القصيرة والحكم الفعلي" tone="warning">بعض الفترات لا تُختصر في بطاقة واحدة: صوفي أبو طالب تولّى الرئاسة مؤقتًا ثمانية أيام سنة 1981، ومحمد حسين طنطاوي أدار شؤون الدولة فعليًا بصفته رئيس المجلس الأعلى للقوات المسلحة بين 2011 و2012 دون أن يحمل لقب الرئيس، ومجلسا وصاية حكما في طفولة فاروق وفؤاد الثاني. هذه البطاقات تُظهر اللقب الحقيقي لكل فترة بدل حذفها من القائمة.</Callout>
    </>;
}

export function EgyptAncientRulersList() {
    return <div className="egc-ancient">
        {egyptAncientRulers.map(r => <div className="egc-ancient-row" key={r.ar}>
            <p className="egc-ancient-when">{r.when}</p>
            <p className="egc-ancient-name">{r.ar} <span dir="auto">({r.en})</span></p>
            <p className="egc-ancient-note">{r.note}</p>
        </div>)}
    </div>;
}

