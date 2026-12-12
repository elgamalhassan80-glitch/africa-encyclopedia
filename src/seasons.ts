// تقويم المواسم (أمطار وصيد) — دفعة 1 ديسمبر 2026.
// الأمطار: ملخصات إقليمية من مصادر مناخية مبسطة (continenten, tourwithpipi) وتقرير AGRA (أبريل 2021) عن الأنظمة المطرية.
// مواسم الصيد: TAWA (تنزانيا) وNAPHA (ناميبيا) رسميان؛ زامبيا وزيمبابوي وجنوب أفريقيا من مصادر منظمين وجمعيات (موضح أنها ممارسة أو إعلانات مقاطعات لا موسم وطني واحد).
export type Ref = { label: string; href: string };

export const seasonsIntro = 'أفريقيا ليست لها «سنة أمطار» واحدة: حزام الأمطار (ITCZ) يتبع الشمس شمالًا صيفنا وجنوبًا شتاءنا، فتتعاكس مواسم الشمال والجنوب، وتقع بينهما مناطق بموسمين مطيرين. هذه الصفحة تقويم شهري تقريبي للأمطار بالإقليم، ثم مواسم الصيد المعلنة أو المتبعة في الدول التي لدينا مصادر لها.';
export const seasonsNote = 'الأشهر هنا تقريبية وتتقدم وتتأخر من سنة لأخرى ومن منطقة لأخرى داخل الإقليم الواحد، والتغير المناخي جعل المواسم أقل انتظامًا. قبل السفر راجع توقعات الأرصاد الوطنية للدولة، ولا تبنِ رحلة صيد على هذا التقويم وحده: موسم الصيد القانوني هو ما تصدره الجهة الرسمية لكل دولة.';

export const rains: { ar: string; en: string; months: string; body: string }[] = [
    { ar: 'شمال أفريقيا (الساحل المتوسطي)', en: 'Mediterranean north', months: 'الأمطار: نوفمبر إلى مارس', body: 'شتاء ممطر وصيف جاف حار على النمط المتوسطي؛ الداخل الصحراوي شحيح المطر في كل الشهور.' },
    { ar: 'الساحل وغرب أفريقيا الداخلية', en: 'Sahel & West interior', months: 'الأمطار: يونيو إلى سبتمبر', body: 'موسم واحد قصير يتبع الرياح الموسمية الغربية، يبدأ مبكرًا في الجنوب ويصل الساحل متأخرًا، والباقي من السنة جاف.' },
    { ar: 'ساحل غرب أفريقيا (خليج غينيا)', en: 'Gulf of Guinea coast', months: 'موسمان: أبريل-يوليو وسبتمبر-نوفمبر', body: 'الموسم الرئيسي من أبريل إلى يوليو، ثم فترة جفاف قصيرة في أغسطس، فموسم ثانٍ أصغر من سبتمبر إلى نوفمبر.' },
    { ar: 'حوض الكونغو والمنطقة الاستوائية', en: 'Congo basin & equatorial', months: 'ذروتان: مارس-مايو وسبتمبر-نوفمبر', body: 'أمطار موزعة على معظم السنة بذروتين حول الاعتدالين، وأقصر فترات الجفاف بين ديسمبر وفبراير ومن يونيو إلى أغسطس حسب الموقع.' },
    { ar: 'شرق أفريقيا والقرن الأفريقي', en: 'East Africa & the Horn', months: 'ماسيكا مارس-مايو، فولي أكتوبر-ديسمبر', body: 'الأمطار الطويلة (ماسيكا) من مارس إلى مايو والقصيرة (فولي) من أكتوبر إلى ديسمبر، وبينهما جفاف أبرد في منتصف السنة وجفاف حار في يناير وفبراير. إثيوبيا المرتفعة موسمها الرئيسي صيفي (يونيو-سبتمبر).' },
    { ar: 'الجنوب الأفريقي', en: 'Southern Africa', months: 'الأمطار: نوفمبر إلى مارس/أبريل', body: 'صيف ممطر وشتاء جاف في معظم الجنوب (جنوب أفريقيا وناميبيا وبوتسوانا وزامبيا وزيمبابوي ومدغشقر)، والاستثناء الكبير رأس الرجاء الصالح في جنوب أفريقيا بأمطار شتوية متوسطية.' },
];

export const rainsRefs: Ref[] = [
    { label: 'Continenten: Climate of Africa - zones, seasons and rainfall', href: 'https://continenten.com/en/africa/climate/' },
    { label: 'TourWithPipi: When is Africa\'s rainy season? Region by region', href: 'https://tourwithpipi.com/africa-wet-and-dry-seasons/' },
    { label: 'AGRA: Assessment of climate risks in regional food value chains (Apr 2021)', href: 'https://agra.org/wp-content/uploads/2021/04/Assessment-of-Climate-Risks-and-Strategies-to-Build-Resilience-in-Regional-Food-Value-Chains.pdf' },
];

export const huntSeasons: { ar: string; en: string; season: string; body: string; refs: Ref[] }[] = [
    {
        ar: 'تنزانيا', en: 'Tanzania', season: '1 يوليو إلى 31 ديسمبر',
        body: 'الموسم معلن رسميًا في صفحة هيئة إدارة الحياة البرية (TAWA)، ويقع في الأشهر الجافة.',
        refs: [{ label: 'TAWA: Hunting Tourism (Internet Archive snapshot, 27 Sep 2026)', href: 'http://web.archive.org/web/20260927193038/https://www.tawa.go.tz/hunting-tourism' }],
    },
    {
        ar: 'ناميبيا', en: 'Namibia', season: '1 فبراير إلى 30 نوفمبر',
        body: 'موسم صيد الجوائز معلن من جمعية الصيادين المحترفين NAPHA بموجب قانون حماية الطبيعة رقم 4 لسنة 1975.',
        refs: [{ label: 'NAPHA: Legal information', href: 'https://www.napha-namibia.com/legal' }],
    },
    {
        ar: 'زامبيا', en: 'Zambia', season: 'عمليًا 1 مايو إلى 30 نوفمبر تقريبًا',
        body: 'لا يوجد موسم محدد في القانون حسب ملخص BookYourHunt (أكتوبر 2025)؛ أغلب الشركات تفرض على نفسها موسمًا من 1 مايو إلى 30 نوفمبر مرتبطًا ببدء الأمطار الصيفية التي تجعل الطرق غير سالكة، وبعض الشركات يمدده إلى 31 ديسمبر. التحقق النهائي من إدارة المتنزهات والحياة البرية DNPW.',
        refs: [{ label: 'BookYourHunt blog: Hunting in Zambia (updated Oct 2025)', href: 'https://blog.bookyourhunt.com/hunting-in-zambia-what-you-need-to-know/' }, { label: 'Zambia DNPW (Ministry of Tourism)', href: 'https://www.mot.gov.zm/dnpw/' }],
    },
    {
        ar: 'زيمبابوي', en: 'Zimbabwe', season: 'على مدار السنة، والأفضل مايو إلى نوفمبر',
        body: 'صيد الجوائز متاح طوال السنة حسب ملخصات الشركات، وأفضل الأيام في الشتاء الجاف من مايو إلى نوفمبر. لا يوجد موسم وطني واحد معلن في المصادر التي راجعناها.',
        refs: [{ label: 'Muller Hunting: Zimbabwe (commercial)', href: 'https://www.muller-hunting.com/en/locations/zimbabwe/' }],
    },
    {
        ar: 'جنوب أفريقيا', en: 'South Africa', season: 'لا موسم وطنيًا واحدًا',
        body: 'المواسم والأنواع تصدر بإعلانات على مستوى المقاطعات التسع (proclamations) وتتجدد سنويًا، والصيد في الأراضي الخاصة متاح معظم السنة بشروط كل مقاطعة. تجمع NARFO الإعلانات الحالية لكل مقاطعة.',
        refs: [{ label: 'NARFO: Hunting proclamations by province', href: 'https://narfo.co.za/hunting-proclamations/' }],
    },
    {
        ar: 'بوتسوانا', en: 'Botswana', season: '7 أبريل إلى 27 أكتوبر 2026',
        body: 'أمر إعلان موسم الصيد المفتوح (اللائحة الفرعية رقم 7 لسنة 2026) الصادر بموجب المادة 36 من قانون حفظ الحياة البرية والمتنزهات الوطنية يعلن الفترة من 7 أبريل 2026 إلى 27 أكتوبر 2026 موسمًا مفتوحًا لكل الأنواع، ومن 7 أبريل 2026 إلى 31 يناير 2027 للفيلة في مناطق الامتداد الزراعي. والنص المنشور يحمل تناقضًا في تاريخه: العنوان والرقم لسنة 2026، لكن الصفحة تقول «نُشر في 16 يناير 2025» والتوقيع «14 يناير 2025». أثبتُّ ما ورد فيه ولم أصحّحه.',
        refs: [{ label: 'Botswana: Wildlife Conservation and National Parks (Open Hunting Season Declaration) Order, 2026 (PDF)', href: 'https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/007.pdf' }],
    },
    {
        ar: 'موزمبيق', en: 'Mozambique', season: '1 أبريل إلى 30 نوفمبر 2026',
        body: 'موسم 2026 يُحدَّد بأمر وزاري (رقمه 45/2026 بحسب ما نقلته الصحافة البرتغالية عن الأمر)، ويبدأ في 1 أبريل وينتهي في 30 نوفمبر، مع حصص سنوية منها 54 أسدًا أكثرها في محمية نيياسا. لم أفتح نص Boletim da República بنفسي، فالتواريخ والحصص هنا كما نقلتها وكالات الأنباء عن الأمر الوزاري لا كما قرأتها في النص الرسمي، ويبقى التأكد من الأمر نفسه قبل الاعتماد عليه.',
        refs: [{ label: 'RTP: Mozambique allows 54 lions in the 2026 hunting season', href: 'https://www.rtp.pt/noticias/mundo/mocambique-permite-abate-de-54-leoes-na-epoca-de-caca-de-2026_n1746984' }, { label: 'ANAC: Turismo Cinegético (official)', href: 'https://www.anac.gov.mz/turismo/turismo-cinegetico/' }],
    },
];

export const huntSeasonsNote = 'الدول السبع أعلاه هي ما لدينا مصادر منشورة له حتى الآن؛ مواسم بقية الدول تُضاف في دفعات قادمة كلما وجدنا مصدرها الرسمي أو شبه الرسمي. تفاصيل التراخيص والحصص لهذه الدول في قسم «الصيد والسفاري».';

export const monthMap: { m: string; n: string; sahel: string; gulf: string; east: string; south: string }[] = [
    { m: 'يناير', n: 'مطر', sahel: 'جاف', gulf: 'جاف نسبيًا', east: 'جاف حار', south: 'مطر' },
    { m: 'فبراير', n: 'مطر', sahel: 'جاف', gulf: 'جاف نسبيًا', east: 'جاف حار', south: 'مطر' },
    { m: 'مارس', n: 'نهاية المطر', sahel: 'جاف', gulf: 'بداية الأمطار', east: 'بداية ماسيكا', south: 'نهاية المطر' },
    { m: 'أبريل', n: 'جاف', sahel: 'جاف حار', gulf: 'مطر رئيسي', east: 'ماسيكا', south: 'جاف' },
    { m: 'مايو', n: 'جاف', sahel: 'جاف حار', gulf: 'مطر رئيسي', east: 'نهاية ماسيكا', south: 'جاف' },
    { m: 'يونيو', n: 'جاف', sahel: 'بداية الأمطار', gulf: 'مطر', east: 'جاف أبرد', south: 'جاف بارد' },
    { m: 'يوليو', n: 'جاف', sahel: 'مطر', gulf: 'مطر', east: 'جاف', south: 'جاف بارد' },
    { m: 'أغسطس', n: 'جاف', sahel: 'ذروة المطر', gulf: 'جفاف قصير', east: 'جاف', south: 'جاف' },
    { m: 'سبتمبر', n: 'جاف', sahel: 'نهاية المطر', gulf: 'مطر ثانٍ', east: 'جاف', south: 'جاف' },
    { m: 'أكتوبر', n: 'جاف', sahel: 'جاف', gulf: 'مطر ثانٍ', east: 'بداية فولي', south: 'جاف حار' },
    { m: 'نوفمبر', n: 'بداية المطر', sahel: 'جاف', gulf: 'نهاية المطر الثاني', east: 'فولي', south: 'بداية الأمطار' },
    { m: 'ديسمبر', n: 'مطر', sahel: 'جاف', gulf: 'جاف نسبيًا', east: 'فولي', south: 'مطر' },
];

export const monthMapNote = 'الجدول يعرض الخط العام: الشمال المتوسطي، الساحل وغرب الداخل، ساحل خليج غينيا، شرق أفريقيا، والجنوب. «جاف نسبيًا» يعني أمطارًا أقل لا انعدامها؛ الحزام الاستوائي حول الكونغو ممطر معظم السنة فلم يُدرج كعمود مستقل. اعتبره خريطة أولية للتخطيط لا توقعًا.';
