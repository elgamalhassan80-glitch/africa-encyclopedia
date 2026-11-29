export type EduStat = { year: number; value: number } | null;
export type EduCountry = { ar: string; en: string; lit: EduStat; prm: EduStat; sec: EduStat; ter: EduStat; xpd: EduStat };

const WB = 'https://data.worldbank.org/indicator/';

export const eduIntro = 'كيف يتعلم أهل القارة؟ هذه الصفحة تجمع مؤشرات التعليم الأساسية: نسبة إجادة القراءة والكتابة بين البالغين، ونسب الالتحاق بالمراحل الابتدائية والثانوية والجامعية، وما تنفقه الحكومات على التعليم من ناتجها المحلي، لأكبر 15 دولة سكانًا ولمتوسط جنوب الصحراء.';

export const eduNote = 'منهجية الأرقام: المصدر معهد اليونسكو للإحصاء (UIS) كما ينشره البنك الدولي، والسنة مكتوبة بجوار كل رقم وتختلف بين الدول والمؤشرات حسب آخر مسح متاح (جُمعت 29 نوفمبر 2026). نسب الالتحاق «إجمالية»: تقيس الملتحقين من كل الأعمار كنسبة من الفئة العمرية الرسمية للمرحلة، لذا قد تتجاوز 100٪ بوجود طلاب أكبر أو أصغر من السن الرسمي أو معيدين. نسبة محو الأمية للبالغين (15 سنة فأكثر) تأتي غالبًا من تعدادات ومسوح تتفاوت سنواتها كثيرًا، وبعض الدول الكبرى (كينيا والجزائر والسودان) لا يتوفر لها رقم حديث في هذا المصدر فأُغفلت الخانة بدل وضع رقم قديم جدًا. لا يغطي هذا الجدول بعد: عدد الجامعات وأنظمة التعليم الوطنية ونسب الخريجين من الملتحقين، وهي دفعة لاحقة بمصادرها الخاصة.';

export const eduSSA: EduCountry = { ar: 'المتوسط: أفريقيا جنوب الصحراء', en: 'Sub-Saharan Africa', lit: { year: 2024, value: 68.7 }, prm: { year: 2024, value: 97.1 }, sec: { year: 2024, value: 45.9 }, ter: { year: 2021, value: 9.3 }, xpd: { year: 2023, value: 3.3 } };

export const eduCountries: EduCountry[] = [
 { ar: 'نيجيريا', en: 'Nigeria', lit: { year: 2024, value: 70.4 }, prm: { year: 2023, value: 89.6 }, sec: { year: 2023, value: 46.9 }, ter: { year: 2011, value: 9.7 }, xpd: { year: 2023, value: 0.3 } },
 { ar: 'إثيوبيا', en: 'Ethiopia', lit: { year: 2022, value: 60.5 }, prm: { year: 2024, value: 84.4 }, sec: { year: 2015, value: 33.9 }, ter: { year: 2014, value: 5.9 }, xpd: { year: 2024, value: 2.3 } },
 { ar: 'مصر', en: 'Egypt', lit: { year: 2022, value: 79.5 }, prm: { year: 2024, value: 96.7 }, sec: { year: 2024, value: 84.8 }, ter: { year: 2024, value: 37.6 }, xpd: null },
 { ar: 'جمهورية الكونغو الديمقراطية', en: 'DR Congo', lit: { year: 2023, value: 68.5 }, prm: { year: 2023, value: 117.6 }, sec: { year: 2023, value: 55.5 }, ter: { year: 2020, value: 6.4 }, xpd: { year: 2022, value: 2.8 } },
 { ar: 'تنزانيا', en: 'Tanzania', lit: { year: 2022, value: 78.2 }, prm: { year: 2024, value: 92.7 }, sec: { year: 2021, value: 28.2 }, ter: { year: 2024, value: 4.0 }, xpd: { year: 2024, value: 3.2 } },
 { ar: 'جنوب أفريقيا', en: 'South Africa', lit: { year: 2024, value: 91.2 }, prm: { year: 2023, value: 101.8 }, sec: { year: 2023, value: 104.1 }, ter: { year: 2023, value: 23.5 }, xpd: { year: 2024, value: 6.0 } },
 { ar: 'كينيا', en: 'Kenya', lit: null, prm: { year: 2023, value: 98.2 }, sec: { year: 2023, value: 84.3 }, ter: { year: 2024, value: 10.4 }, xpd: { year: 2024, value: 4.0 } },
 { ar: 'السودان', en: 'Sudan', lit: null, prm: { year: 2019, value: 72.4 }, sec: { year: 2019, value: 43.5 }, ter: { year: 2015, value: 15.9 }, xpd: null },
 { ar: 'أوغندا', en: 'Uganda', lit: { year: 2024, value: 77.0 }, prm: { year: 2017, value: 106.2 }, sec: null, ter: { year: 2014, value: 4.6 }, xpd: { year: 2022, value: 2.6 } },
 { ar: 'الجزائر', en: 'Algeria', lit: null, prm: { year: 2024, value: 106.4 }, sec: { year: 2024, value: 105.2 }, ter: { year: 2024, value: 54.4 }, xpd: { year: 2024, value: 9.0 } },
 { ar: 'المغرب', en: 'Morocco', lit: { year: 2014, value: 64.3 }, prm: { year: 2024, value: 116.6 }, sec: { year: 2024, value: 90.0 }, ter: { year: 2024, value: 48.2 }, xpd: { year: 2023, value: 6.0 } },
 { ar: 'أنغولا', en: 'Angola', lit: { year: 2023, value: 68.2 }, prm: { year: 2023, value: 86.7 }, sec: { year: 2023, value: 51.5 }, ter: { year: 2024, value: 10.0 }, xpd: { year: 2023, value: 2.5 } },
 { ar: 'موزمبيق', en: 'Mozambique', lit: { year: 2022, value: 61.7 }, prm: { year: 2022, value: 119.2 }, sec: { year: 2017, value: 37.2 }, ter: { year: 2018, value: 7.5 }, xpd: { year: 2022, value: 6.0 } },
 { ar: 'غانا', en: 'Ghana', lit: { year: 2021, value: 76.5 }, prm: { year: 2024, value: 101.0 }, sec: { year: 2024, value: 75.7 }, ter: { year: 2024, value: 21.3 }, xpd: { year: 2022, value: 2.9 } },
 { ar: 'مدغشقر', en: 'Madagascar', lit: { year: 2021, value: 74.7 }, prm: { year: 2024, value: 132.7 }, sec: { year: 2021, value: 34.1 }, ter: { year: 2023, value: 6.1 }, xpd: { year: 2023, value: 3.0 } },
];

export const eduRows: { title: string; body: string }[] = [
 { title: 'فجوة القراءة والكتابة', body: 'نحو 68.7٪ من بالغي أفريقيا جنوب الصحراء يجيدون القراءة والكتابة (2024). تتصدر جنوب أفريقيا بـ91.2٪ (2024)، وتتوسطها دول مثل مصر 79.5٪ (2022) وتنزانيا 78.2٪ (2022) وأوغندا 77.0٪ (2024) وغانا 76.5٪ (2021)، بينما تتأخر ساحل العاج 50.0٪ (2021) وإثيوبيا 60.5٪ (2022) وموزمبيق 61.7٪ (2022). وللمقارنة، رقم المغرب 64.3٪ مؤرخ 2014 لغياب تحديث أحدث في هذا المصدر.' },
 { title: 'الابتدائية شبه عامة والثانوية هي الفاصل', body: 'الالتحاق بالابتدائية يقترب من العمومية في معظم الدول الكبرى (متوسط جنوب الصحراء 97.1٪ في 2024، وتتجاوز بعض الدول 100٪ لدخول معيدين وطلاب خارج السن الرسمي). الفاصل الحقيقي هو الثانوية: 45.9٪ فقط في متوسط جنوب الصحراء (2024)، وتنخفض إلى 28.2٪ في تنزانيا (2021)، بينما تتجاوز 100٪ في جنوب أفريقيا والجزائر (2023-2024) وتبلغ 84.8٪ في مصر (2024).' },
 { title: 'الجامعية: نصف الجزائريين أمام عُشر جنوب الصحراء', body: 'الالتحاق بالتعليم الجامعي في متوسط جنوب الصحراء 9.3٪ (2021). الفجوة مع شمال القارة هائلة: الجزائر 54.4٪ والمغرب 48.2٪ ومصر 37.6٪ (2024)، مقابل 4.0٪ في تنزانيا (2024) و6.1٪ في مدغشقر (2023) و10.4٪ في كينيا (2024). جنوب أفريقيا تتوسط بـ23.5٪ (2023).' },
 { title: 'الإنفاق الحكومي على التعليم', body: 'تتفاوت الموازنات بشدة: الجزائر تنفق 9.0٪ من ناتجها المحلي على التعليم (2024) وجنوب أفريقيا والمغرب وموزمبيق نحو 6.0٪، مقابل 3.3٪ في متوسط جنوب الصحراء (2023) و2.3٪ في إثيوبيا (2024) و0.3٪ فقط في نيجيريا (2023) وهي من الأدنى في العالم. ولا تتوفر أرقام حديثة لمصر والسودان في هذا المصدر.' },
];

export const eduSources: { label: string; href: string }[] = [
 { label: 'البنك الدولي/UIS: محو أمية البالغين (٪، 15 سنة فأكثر)', href: WB + 'SE.ADT.LITR.ZS' },
 { label: 'البنك الدولي/UIS: الالتحاق بالابتدائية (٪ إجمالي)', href: WB + 'SE.PRM.ENRR' },
 { label: 'البنك الدولي/UIS: الالتحاق بالثانوية (٪ إجمالي)', href: WB + 'SE.SEC.ENRR' },
 { label: 'البنك الدولي/UIS: الالتحاق بالجامعية (٪ إجمالي)', href: WB + 'SE.TER.ENRR' },
 { label: 'البنك الدولي/UIS: الإنفاق الحكومي على التعليم (٪ من الناتج المحلي)', href: WB + 'SE.XPD.TOTL.GD.ZS' },
 { label: 'البنك الدولي: إجمالي السكان (ترتيب أكبر 15 دولة، 2024)', href: WB + 'SP.POP.TOTL' },
];
