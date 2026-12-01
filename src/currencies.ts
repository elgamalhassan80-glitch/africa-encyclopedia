// العملات الأفريقية — دفعة 1 ديسمبر 2026 (الدول الأربع والخمسون كما في قسم الأطباق).
// أسماء العملات ورموزها ISO 4217 حقائق مؤسسية ثابتة؛ الربط الثابت موثق من المصادر أسفل الصفحة.
// لا نعرض أسعار صرف السوق لأنها تتغير يوميًا؛ نعرض الربط الثابت فقط مع تاريخ المراجعة.
export type Ref = { label: string; href: string };
export type CurrencyRow = { iso: string; ar: string; cur: string; code: string; note?: string };

export const curIntro = 'لكل دولة من الدول الأفريقية الأربع والخمسين عملتها ورمزها الدولي (ISO 4217) هنا، مرتبة بالإقليم. 14 دولة تتشارك عملتين فقط هما فرنك CFA بفرعيه الغربي والأوسط، وثلاث دول تربط عملتها بالراند الجنوب أفريقي واحدًا بواحد. الصحراء الغربية تستخدم الدرهم المغربي عمليًا.';
export const curNote = 'نراجع هذه الصفحة دوريًا (آخر مراجعة 1 ديسمبر 2026). أسعار صرف السوق تتغير يوميًا فلا نثبتها هنا؛ ما نثبته هو الربط الرسمي الثابت فقط مع مصدره. قبل السفر تحقق من السعر الجاري لدى البنك المركزي للدولة أو مصرفك.';

export const curGroups: { label: string; rows: CurrencyRow[] }[] = [
    {
        label: 'شمال أفريقيا',
        rows: [
            { iso: 'EGY', ar: 'مصر', cur: 'الجنيه المصري', code: 'EGP', note: 'سعره يتحدد في السوق؛ شهد تعويمات كبرى في 2016 و2022 ومارس 2024' },
            { iso: 'LBY', ar: 'ليبيا', cur: 'الدينار الليبي', code: 'LYD' },
            { iso: 'TUN', ar: 'تونس', cur: 'الدينار التونسي', code: 'TND' },
            { iso: 'DZA', ar: 'الجزائر', cur: 'الدينار الجزائري', code: 'DZD' },
            { iso: 'MAR', ar: 'المغرب', cur: 'الدرهم المغربي', code: 'MAD', note: 'تستخدمه عمليًا الصحراء الغربية أيضًا' },
            { iso: 'SDN', ar: 'السودان', cur: 'الجنيه السوداني', code: 'SDG' },
            { iso: 'SSD', ar: 'جنوب السودان', cur: 'الجنيه الجنوب سوداني', code: 'SSP' },
        ],
    },
    {
        label: 'غرب أفريقيا',
        rows: [
            { iso: 'NGA', ar: 'نيجيريا', cur: 'النيرة النيجيرية', code: 'NGN' },
            { iso: 'GHA', ar: 'غانا', cur: 'السيدي الغاني', code: 'GHS' },
            { iso: 'SEN', ar: 'السنغال', cur: 'فرنك CFA غرب أفريقيا', code: 'XOF', note: 'عملة الاتحاد الاقتصادي والنقدي لغرب أفريقيا الثمانية، مربوطة باليورو' },
            { iso: 'CIV', ar: 'ساحل العاج', cur: 'فرنك CFA غرب أفريقيا', code: 'XOF', note: 'ضمن الثمانية المربوطين باليورو' },
            { iso: 'MLI', ar: 'مالي', cur: 'فرنك CFA غرب أفريقيا', code: 'XOF', note: 'ضمن الثمانية المربوطين باليورو' },
            { iso: 'BFA', ar: 'بوركينا فاسو', cur: 'فرنك CFA غرب أفريقيا', code: 'XOF', note: 'ضمن الثمانية المربوطين باليورو' },
            { iso: 'NER', ar: 'النيجر', cur: 'فرنك CFA غرب أفريقيا', code: 'XOF', note: 'ضمن الثمانية المربوطين باليورو' },
            { iso: 'BEN', ar: 'بنين', cur: 'فرنك CFA غرب أفريقيا', code: 'XOF', note: 'ضمن الثمانية المربوطين باليورو' },
            { iso: 'TGO', ar: 'توغو', cur: 'فرنك CFA غرب أفريقيا', code: 'XOF', note: 'ضمن الثمانية المربوطين باليورو' },
            { iso: 'GNB', ar: 'غينيا بيساو', cur: 'فرنك CFA غرب أفريقيا', code: 'XOF', note: 'ضمن الثمانية المربوطين باليورو' },
            { iso: 'GIN', ar: 'غينيا', cur: 'الفرنك الغيني', code: 'GNF' },
            { iso: 'SLE', ar: 'سيراليون', cur: 'الليون السيراليوني', code: 'SLE', note: 'أعيدت تسميته وحذف ثلاثة أصفار في 2022' },
            { iso: 'LBR', ar: 'ليبيريا', cur: 'الدولار الليبيري', code: 'LRD', note: 'الدولار الأمريكي متداول معه على نطاق واسع' },
            { iso: 'GMB', ar: 'غامبيا', cur: 'الدالاسي الغامبي', code: 'GMD' },
            { iso: 'MRT', ar: 'موريتانيا', cur: 'الأوقية الموريتانية', code: 'MRU', note: 'أعيدت تسميتها وحذف صفر في 2018' },
            { iso: 'CPV', ar: 'الرأس الأخضر', cur: 'الإسكودو الرأس أخضري', code: 'CVE', note: 'مربوط باليورو عند 110.265' },
        ],
    },
    {
        label: 'وسط أفريقيا',
        rows: [
            { iso: 'CMR', ar: 'الكاميرون', cur: 'فرنك CFA وسط أفريقيا', code: 'XAF', note: 'عملة دول CEMAC الست، مربوطة باليورو' },
            { iso: 'CAF', ar: 'جمهورية أفريقيا الوسطى', cur: 'فرنك CFA وسط أفريقيا', code: 'XAF', note: 'ضمن الستة المربوطين باليورو' },
            { iso: 'TCD', ar: 'تشاد', cur: 'فرنك CFA وسط أفريقيا', code: 'XAF', note: 'ضمن الستة المربوطين باليورو' },
            { iso: 'COG', ar: 'جمهورية الكونغو', cur: 'فرنك CFA وسط أفريقيا', code: 'XAF', note: 'ضمن الستة المربوطين باليورو' },
            { iso: 'GAB', ar: 'الغابون', cur: 'فرنك CFA وسط أفريقيا', code: 'XAF', note: 'ضمن الستة المربوطين باليورو' },
            { iso: 'GNQ', ar: 'غينيا الاستوائية', cur: 'فرنك CFA وسط أفريقيا', code: 'XAF', note: 'ضمن الستة المربوطين باليورو' },
            { iso: 'COD', ar: 'الكونغو الديمقراطية', cur: 'الفرنك الكونغولي', code: 'CDF' },
            { iso: 'AGO', ar: 'أنغولا', cur: 'الكوانزا الأنغولي', code: 'AOA' },
            { iso: 'STP', ar: 'ساو تومي وبرينسيب', cur: 'الدوبرا', code: 'STN', note: 'مربوطة باليورو عند 24.5 منذ 2010' },
        ],
    },
    {
        label: 'شرق أفريقيا',
        rows: [
            { iso: 'ETH', ar: 'إثيوبيا', cur: 'البِر الإثيوبي', code: 'ETB' },
            { iso: 'KEN', ar: 'كينيا', cur: 'الشلن الكيني', code: 'KES' },
            { iso: 'UGA', ar: 'أوغندا', cur: 'الشلن الأوغندي', code: 'UGX' },
            { iso: 'TZA', ar: 'تنزانيا', cur: 'الشلن التنزاني', code: 'TZS' },
            { iso: 'RWA', ar: 'رواندا', cur: 'الفرنك الرواندي', code: 'RWF' },
            { iso: 'BDI', ar: 'بوروندي', cur: 'الفرنك البوروندي', code: 'BIF' },
            { iso: 'SOM', ar: 'الصومال', cur: 'الشلن الصومالي', code: 'SOS', note: 'الدولار الأمريكي هو عملة التعامل الفعلية في معظم أنحاء البلاد' },
            { iso: 'DJI', ar: 'جيبوتي', cur: 'الفرنك الجيبوتي', code: 'DJF', note: 'مربوط بالدولار الأمريكي عند 177.721 منذ 1949' },
            { iso: 'ERI', ar: 'إريتريا', cur: 'الناكفا الإريترية', code: 'ERN', note: 'مربوطة بالدولار الأمريكي عند 15' },
            { iso: 'MDG', ar: 'مدغشقر', cur: 'الأرياري الملغاشي', code: 'MGA' },
            { iso: 'MWI', ar: 'ملاوي', cur: 'الكواشا الملاوية', code: 'MWK' },
            { iso: 'ZMB', ar: 'زامبيا', cur: 'الكواشا الزامبية', code: 'ZMW' },
            { iso: 'MOZ', ar: 'موزمبيق', cur: 'المتكال الموزمبيقي', code: 'MZN' },
            { iso: 'ZWE', ar: 'زيمبابوي', cur: 'ذهب زيمبابوي', code: 'ZWG', note: 'عملة مدعومة بالذهب أُطلقت في أبريل 2024 خلفًا للدولار الزيمبابوي؛ الدولار الأمريكي متداول بجوارها' },
            { iso: 'MUS', ar: 'موريشيوس', cur: 'الروبية الموريشية', code: 'MUR' },
            { iso: 'SYC', ar: 'سيشل', cur: 'الروبية السيشلية', code: 'SCR' },
            { iso: 'COM', ar: 'جزر القمر', cur: 'الفرنك القمري', code: 'KMF', note: 'مربوط باليورو عند 491.96775 ضمن منطقة الفرنك' },
        ],
    },
    {
        label: 'الجنوب الأفريقي',
        rows: [
            { iso: 'ZAF', ar: 'جنوب أفريقيا', cur: 'الراند الجنوب أفريقي', code: 'ZAR' },
            { iso: 'NAM', ar: 'ناميبيا', cur: 'الدولار الناميبي', code: 'NAD', note: 'مربوط بالراند واحدًا بواحد ضمن منطقة النقد المشتركة' },
            { iso: 'BWA', ar: 'بوتسوانا', cur: 'البولا البوتسوانية', code: 'BWP' },
            { iso: 'LSO', ar: 'ليسوتو', cur: 'اللوتي الليسوتوي', code: 'LSL', note: 'مربوط بالراند واحدًا بواحد ضمن منطقة النقد المشتركة' },
            { iso: 'SWZ', ar: 'إسواتيني', cur: 'الليلانغيني', code: 'SZL', note: 'مربوط بالراند واحدًا بواحد ضمن منطقة النقد المشتركة' },
        ],
    },
];

export const pegs: { title: string; body: string; refs: Ref[] }[] = [
    {
        title: 'منطقة الفرنك (15 دولة)',
        body: 'يربط 15 بلدًا أفريقيًا عملته باليورو بسعر ثابت بضمان الخزانة الفرنسية: فرنك CFA الغربي (XOF، ثماني دول في اتحاد UEMOA وبنكها المركزي BCEAO) وفرنك CFA الأوسط (XAF، ست دول في CEMAC وبنكها BEAC)، وكلاهما بسعر 655.957 لليورو، ومعهما الفرنك القمري بسعر 491.96775 لليورو. الوحدتان متساويتان في القيمة لكنهما غير قابلتين للتبادل قانونيًا بين المنطقتين.',
        refs: [
            { label: 'BCEAO: History and information of the CFA franc', href: 'https://www.bceao.int/en/content/history-cfa-franc' },
            { label: 'Banque de France: Africa-France monetary cooperation', href: 'https://www.banque-france.fr/en/banque-de-france/africa-france-partnerships' },
        ],
    },
    {
        title: 'ربط آخر ثابت باليورو',
        body: 'الإسكودو الرأس أخضري مربوط باليورو عند 110.265، والدوبرا في ساو تومي وبرينسيب عند 24.5 منذ 2010، وكلاهما باتفاقيات رسمية.',
        refs: [
            { label: 'ECB Monthly Bulletin: exchange rate pegs of the Cape Verde escudo, CFA and Comorian franc', href: 'https://www.ecb.europa.eu/pub/pdf/other/pp87-98_mb200604en.pdf' },
            { label: 'Worlddata.info: currencies with a fixed rate to the euro (ECB data)', href: 'https://www.worlddata.info/currencies/eur-euro.php' },
        ],
    },
    {
        title: 'منطقة النقد المشتركة مع راند الجنوب الأفريقي',
        body: 'دولار ناميبيا واللوتي الليسوتوي والليلانغيني في إسواتيني مربوطة جميعها بالراند الجنوب أفريقي واحدًا بواحد، والراند نفسه عملة قانونية متداولة في الدول الثلاث.',
        refs: [
            { label: 'Wikipedia: List of circulating fixed exchange rate currencies', href: 'https://en.wikipedia.org/wiki/List_of_circulating_fixed_exchange_rate_currencies' },
        ],
    },
    {
        title: 'ربط بالدولار الأمريكي',
        body: 'الفرنك الجيبوتي مربوط بالدولار عند 177.721 منذ 1949، وهو من أقدم أسعار الصرف الثابتة العاملة في العالم، والناكفا الإريترية مربوطة عند 15 للدولار.',
        refs: [
            { label: 'Wikipedia: List of circulating fixed exchange rate currencies', href: 'https://en.wikipedia.org/wiki/List_of_circulating_fixed_exchange_rate_currencies' },
        ],
    },
    {
        title: 'زيمبابوي: عملة تتغير كثيرًا',
        body: 'أطلقت زيمبابوي في أبريل 2024 عملة «ذهب زيمبابوي» (ZWG) المدعومة باحتياطي ذهب وعملات، بعد سلسلة من تغييرات العملة وانهيارات قيمتها. تقرير رويترز (يونيو 2025) ينقل عن البنك المركزي أن تغطية الاحتياطي تجاوزت 100٪، مع استمرار شكوك المستثمرين وسعر سوق موازٍ. الدولار الأمريكي ما زال متداولًا على نطاق واسع.',
        refs: [
            { label: 'Reuters: Zimbabwe says gold-backed currency stable but investor doubts persist (17 Jun 2025)', href: 'https://www.reuters.com/world/africa/zimbabwe-says-gold-backed-currency-stable-investor-doubts-persist-2025-06-17/' },
        ],
    },
];

export const curSources: Ref[] = [
    { label: 'ISO 4217 currency codes (List one)', href: 'https://www.iso.org/iso-4217-currency-codes.html' },
    { label: 'Wikipedia: List of currencies in Africa', href: 'https://en.wikipedia.org/wiki/List_of_currencies_in_Africa' },
];
