export type EconStat = { year: number; value: number };
export type EconCountry = { ar: string; en: string; agr: EconStat; ind: EconStat; srv: EconStat; uem: EconStat };

const WB = 'https://data.worldbank.org/indicator/';

export const econIntro = 'ماذا يعمل الأفارقة؟ هذه الصفحة تجمع نسب العاملين في القارة حسب القطاع: الزراعة والصناعة والخدمات، مع معدل البطالة، لأكبر دول القارة سكانًا وللمتوسط جنوب الصحراء. الزراعة لا تزال أكبر مشغّل في معظم الدول جنوب الصحراء، بينما تتقدم الخدمات في شمال القارة وجنوب أفريقيا.';

export const econNote = 'منهجية الأرقام: كل النسب من «تقدير منظمة العمل الدولية النموذجي» (ILO modeled estimate) كما ينشرها البنك الدولي، والسنة مكتوبة بجوار كل رقم؛ أحدث تحديث متاح عند الجمع (29 نوفمبر 2026) كان لعام 2024 في معظم الدول، وللسودان 2022 بسبب توقف البيانات بعد الحرب. التقدير النموذجي ليس إحصاءً ميدانيًا مباشرًا بل نموذج إحصائي موحد تبنيه المنظمة من المسوح الوطنية، فهو الأفضل للمقارنة بين الدول لكنه قد يختلف عن أرقام الجهاز الإحصائي المحلي. تنبيه مهم: انخفاض البطالة في الدول الفقيرة لا يعني وفرة الوظائف الجيدة؛ فكثير من الناس لا يستطيعون أصلًا البقاء بلا عمل، فيعملون في وظائف هشة أو غير رسمية. الاقتصاد غير الرسمي أُضيف في صف مستقل أدناه من قاعدة ILOSTAT (مؤشر أهداف التنمية المستدامة 8.3.1).';

export const econSSA: EconCountry = { ar: 'المتوسط: أفريقيا جنوب الصحراء', en: 'Sub-Saharan Africa', agr: { year: 2024, value: 49.8 }, ind: { year: 2024, value: 12.1 }, srv: { year: 2024, value: 38.1 }, uem: { year: 2024, value: 5.7 } };

export const econCountries: EconCountry[] = [
 { ar: 'نيجيريا', en: 'Nigeria', agr: { year: 2024, value: 34.1 }, ind: { year: 2024, value: 16.8 }, srv: { year: 2024, value: 49.1 }, uem: { year: 2024, value: 3.0 } },
 { ar: 'إثيوبيا', en: 'Ethiopia', agr: { year: 2024, value: 61.0 }, ind: { year: 2024, value: 6.4 }, srv: { year: 2024, value: 32.6 }, uem: { year: 2024, value: 3.4 } },
 { ar: 'مصر', en: 'Egypt', agr: { year: 2024, value: 18.0 }, ind: { year: 2024, value: 29.2 }, srv: { year: 2024, value: 52.8 }, uem: { year: 2024, value: 6.8 } },
 { ar: 'جمهورية الكونغو الديمقراطية', en: 'DR Congo', agr: { year: 2024, value: 58.9 }, ind: { year: 2024, value: 8.0 }, srv: { year: 2024, value: 33.1 }, uem: { year: 2024, value: 4.4 } },
 { ar: 'تنزانيا', en: 'Tanzania', agr: { year: 2024, value: 65.1 }, ind: { year: 2024, value: 8.1 }, srv: { year: 2024, value: 26.9 }, uem: { year: 2024, value: 1.6 } },
 { ar: 'جنوب أفريقيا', en: 'South Africa', agr: { year: 2024, value: 5.4 }, ind: { year: 2024, value: 20.8 }, srv: { year: 2024, value: 73.8 }, uem: { year: 2024, value: 32.3 } },
 { ar: 'كينيا', en: 'Kenya', agr: { year: 2024, value: 46.5 }, ind: { year: 2024, value: 12.3 }, srv: { year: 2024, value: 41.2 }, uem: { year: 2024, value: 5.5 } },
 { ar: 'السودان', en: 'Sudan', agr: { year: 2022, value: 39.8 }, ind: { year: 2022, value: 14.0 }, srv: { year: 2022, value: 46.2 }, uem: { year: 2022, value: 7.5 } },
 { ar: 'أوغندا', en: 'Uganda', agr: { year: 2024, value: 65.4 }, ind: { year: 2024, value: 7.2 }, srv: { year: 2024, value: 27.4 }, uem: { year: 2024, value: 2.7 } },
 { ar: 'الجزائر', en: 'Algeria', agr: { year: 2024, value: 9.7 }, ind: { year: 2024, value: 32.1 }, srv: { year: 2024, value: 58.2 }, uem: { year: 2024, value: 11.7 } },
 { ar: 'المغرب', en: 'Morocco', agr: { year: 2024, value: 28.3 }, ind: { year: 2024, value: 23.6 }, srv: { year: 2024, value: 48.1 }, uem: { year: 2024, value: 9.1 } },
 { ar: 'أنغولا', en: 'Angola', agr: { year: 2024, value: 52.2 }, ind: { year: 2024, value: 7.2 }, srv: { year: 2024, value: 40.7 }, uem: { year: 2024, value: 14.0 } },
 { ar: 'موزمبيق', en: 'Mozambique', agr: { year: 2024, value: 73.1 }, ind: { year: 2024, value: 6.4 }, srv: { year: 2024, value: 20.5 }, uem: { year: 2024, value: 6.7 } },
 { ar: 'غانا', en: 'Ghana', agr: { year: 2024, value: 35.2 }, ind: { year: 2024, value: 17.9 }, srv: { year: 2024, value: 46.9 }, uem: { year: 2024, value: 2.8 } },
 { ar: 'مدغشقر', en: 'Madagascar', agr: { year: 2024, value: 69.5 }, ind: { year: 2024, value: 9.9 }, srv: { year: 2024, value: 20.6 }, uem: { year: 2024, value: 3.1 } },
];

export type DebtCountry = { ar: string; en: string; usd: EconStat; gni: EconStat };

export const debtIntro = 'رصيد الدين الخارجي الكلي لكل دولة من الدول الخمس عشرة نفسها: المبلغ بالدولار الجاري ونسبته إلى الدخل القومي الإجمالي. المصدر إحصاءات الدين الدولية (IDS) عبر واجهة البنك الدولي، مؤشرا DT.DOD.DECT.CD وDT.DOD.DECT.GN.ZS، وسنة كل الأرقام أدناه 2025 (جُمعت 29 نوفمبر 2026).';

export const debtNote = 'تنبيه منهجي: «الدين الخارجي الكلي» هنا يشمل الدين طويل الأجل وقصير الأجل وائتمان صندوق النقد، للقطاعين العام والخاص (بما فيه الخاص غير المضمون حكوميًا)؛ لذلك يختلف عن أرقام «دين الحكومة العامة» المتداولة إخباريًا، ولا يقيس وحده القدرة على السداد. نسبة موزمبيق (366٪ من الدخل القومي) متسقة مع أرقام البنك نفسها: رصيدها الكلي يقاس بدخل قومي صغير نسبيًا.';

export const debtCountries: DebtCountry[] = [
 { ar: 'جنوب أفريقيا', en: 'South Africa', usd: { year: 2025, value: 206.3 }, gni: { year: 2025, value: 49.2 } },
 { ar: 'مصر', en: 'Egypt', usd: { year: 2025, value: 164.3 }, gni: { year: 2025, value: 47.0 } },
 { ar: 'نيجيريا', en: 'Nigeria', usd: { year: 2025, value: 145.0 }, gni: { year: 2025, value: 51.5 } },
 { ar: 'المغرب', en: 'Morocco', usd: { year: 2025, value: 80.5 }, gni: { year: 2025, value: 44.8 } },
 { ar: 'موزمبيق', en: 'Mozambique', usd: { year: 2025, value: 74.4 }, gni: { year: 2025, value: 366.4 } },
 { ar: 'أنغولا', en: 'Angola', usd: { year: 2025, value: 63.7 }, gni: { year: 2025, value: 54.4 } },
 { ar: 'كينيا', en: 'Kenya', usd: { year: 2025, value: 46.3 }, gni: { year: 2025, value: 34.6 } },
 { ar: 'إثيوبيا', en: 'Ethiopia', usd: { year: 2025, value: 40.0 }, gni: { year: 2025, value: 31.7 } },
 { ar: 'غانا', en: 'Ghana', usd: { year: 2025, value: 38.8 }, gni: { year: 2025, value: 36.2 } },
 { ar: 'تنزانيا', en: 'Tanzania', usd: { year: 2025, value: 38.7 }, gni: { year: 2025, value: 44.0 } },
 { ar: 'السودان', en: 'Sudan', usd: { year: 2025, value: 24.2 }, gni: { year: 2025, value: 41.3 } },
 { ar: 'أوغندا', en: 'Uganda', usd: { year: 2025, value: 23.9 }, gni: { year: 2025, value: 39.5 } },
 { ar: 'جمهورية الكونغو الديمقراطية', en: 'DR Congo', usd: { year: 2025, value: 15.3 }, gni: { year: 2025, value: 17.5 } },
 { ar: 'مدغشقر', en: 'Madagascar', usd: { year: 2025, value: 7.8 }, gni: { year: 2025, value: 40.5 } },
 { ar: 'الجزائر', en: 'Algeria', usd: { year: 2025, value: 7.7 }, gni: { year: 2025, value: 2.7 } },
];

export const debtSources: { label: string; href: string }[] = [
 { label: 'World Bank IDS - External debt stocks, total (DT.DOD.DECT.CD)', href: WB + 'DT.DOD.DECT.CD' },
 { label: 'World Bank IDS - External debt stocks (% of GNI) (DT.DOD.DECT.GN.ZS)', href: WB + 'DT.DOD.DECT.GN.ZS' },
];

export const econRows: { title: string; body: string }[] = [
 { title: 'الزراعة أكبر مشغّل جنوب الصحراء', body: 'نصف العاملين تقريبًا في أفريقيا جنوب الصحراء يعملون في الزراعة (49.8٪ في 2024)، وترتفع الحصة في الدول الأقل دخلًا: موزمبيق 73.1٪ وأوغندا 65.4٪ وتنزانيا 65.1٪ وإثيوبيا 61.0٪. وتنخفض الحصة بوضوح في الاقتصادات الأكثر تصنيعًا ونفطًا: جنوب أفريقيا 5.4٪ والجزائر 9.7٪ ومصر 18.0٪.' },
 { title: 'الخدمات تتقدم في الشمال والجنوب', body: 'قطاع الخدمات هو الأكبر في شمال القارة وجنوب أفريقيا: 73.8٪ من العاملين في جنوب أفريقيا و58.2٪ في الجزائر و52.8٪ في مصر و48.1٪ في المغرب (2024). وفي جنوب الصحراء تبلغ حصة الخدمات 38.1٪ في المتوسط، أغلبها تجارة وخدمات صغيرة غير رسمية لا شركات كبرى.' },
 { title: 'الصناعة هي الحلقة الأضعف', body: 'التصنيع هو القطاع الأصغر في معظم دول القارة: 12.1٪ فقط من العمالة جنوب الصحراء في الصناعة (2024)، وتنخفض إلى 6.4٪ في إثيوبيا وموزمبيق و7.2٪ في أوغندا وأنغولا. أعلى الحصص في الجزائر 32.1٪ (بفضل المحروقات) ومصر 29.2٪ والمغرب 23.6٪ وجنوب أفريقيا 20.8٪.' },
 { title: 'العمل غير الرسمي هو القاعدة لا الاستثناء', body: 'بحسب قاعدة ILOSTAT (مؤشر التنمية المستدامة 8.3.1: نسبة العمل غير الرسمي من إجمالي العمالة) تتجاوز الحصة 90٪ في معظم دول جنوب الصحراء الكبرى: الكونغو الديمقراطية 97.3٪ (2012) ومدغشقر 96.1٪ (2022) وموزمبيق 95.5٪ (2015) وأوغندا 94.5٪ (2021) وأنغولا 94.5٪ (2025) والسودان 94.2٪ (2022) ونيجيريا 92.8٪ (2025) وتنزانيا 91.4٪ (2025) وغانا 90.0٪ (2025)، ثم كينيا 86.5٪ (2019) وإثيوبيا 77.7٪ (2021) ومصر 68.6٪ (2024)، بينما جنوب أفريقيا الأدنى بـ42.3٪ (2025). لا يتوفر رقم للجزائر والمغرب في هذا المؤشر. تنبيه منهجي: سنوات الأرقام متباعدة جدًا (بعضها مسوح قديمة كالكونغو 2012 وموزمبيق 2015) ومصادرها مسوح أسر وطنية وتقديرات المنظمة، فهي أحجام تقريبية لا سلسلة زمنية قابلة للمقارنة السنوية، و«غير الرسمي» هنا بمعيار منظمة العمل الدولية: عمل خارج الحماية القانونية والتأمينية.' },
 { title: 'البطالة: رقم جنوب أفريقيا الاستثنائي', body: 'تتفاوت البطالة بشدة: 32.3٪ في جنوب أفريقيا (2024) وهي من الأعلى عالميًا، و14.0٪ في أنغولا و11.7٪ في الجزائر و9.1٪ في المغرب و6.8٪ في مصر. في المقابل تسجل دول كثيرة أرقامًا منخفضة (تنزانيا 1.6٪، نيجيريا 3.0٪)، ويرجع ذلك أساسًا إلى أن غياب شبكات الأمان يجعل العمل بأي شكل ضرورة للبقاء، لا إلى وفرة الوظائف.' },
];

export const econSources: { label: string; href: string }[] = [
 { label: 'البنك الدولي: العمالة في الزراعة (٪ من إجمالي العمالة)، تقدير ILO النموذجي', href: WB + 'SL.AGR.EMPL.ZS' },
 { label: 'البنك الدولي: العمالة في الصناعة (٪ من إجمالي العمالة)، تقدير ILO النموذجي', href: WB + 'SL.IND.EMPL.ZS' },
 { label: 'البنك الدولي: العمالة في الخدمات (٪ من إجمالي العمالة)، تقدير ILO النموذجي', href: WB + 'SL.SRV.EMPL.ZS' },
 { label: 'البنك الدولي: البطالة (٪ من إجمالي القوى العاملة)، تقدير ILO النموذجي', href: WB + 'SL.UEM.TOTL.ZS' },
 { label: 'البنك الدولي: إجمالي السكان (ترتيب أكبر 15 دولة، 2024)', href: WB + 'SP.POP.TOTL' },
 { label: 'ILOSTAT: العمل غير الرسمي (٪ من إجمالي العمالة)، مؤشر SDG 8.3.1', href: 'https://ilostat.ilo.org/topics/informality/' },
];
