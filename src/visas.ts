// التأشيرات والأمان لحامل جواز السفر المصري العادي — دفعة 1 ديسمبر 2026 (الكاميرون وكينيا وتنزانيا حتى الآن).
export type Ref = { label: string; href: string };
export const visaIntro = 'ملخص دخول كل دولة لحامل جواز سفر مصري عادي، من المصادر الرسمية للسفارة أو الدولة، مع تحذيرات السفر الأجنبية موسومة بجهة صدورها. الدول تُضاف تباعًا؛ الموجود الآن الكاميرون وكينيا وتنزانيا فقط.';
export const visaNote = 'القواعد والرسوم تتغير دون إشعار. هذه الصفحة ليست استشارة قانونية؛ تحقق من سفارة الدولة في القاهرة قبل الحجز. تحذيرات وزارة خارجية بريطانيا ليست شروط دخول مصرية ولا للدولة المقصودة، وإنما رأي جهة أجنبية قد يؤثر على التأمين.';
export const visaCountries: { ar: string; en: string; entry: string[]; security: string[]; refs: Ref[] }[] = [{
  ar: 'الكاميرون', en: 'Cameroon',
  entry: [
    'جواز المصري العادي لا يعفى من التأشيرة: الإعفاء في صفحة سفارة الكاميرون بالقاهرة مذكور لمواطني نيجيريا وجمهورية الكونغو وأفريقيا الوسطى وتشاد، ولحاملي الجوازات الدبلوماسية والخاصة والخدمة من دول بينها اتفاق إعفاء.',
    'صلاحية الجواز 6 أشهر على الأقل قبل انتهائه.',
    'الطلب إلكتروني فقط عبر بوابة evisacam.cm. الرسوم تدفع إلكترونيًا بفرنك CFA ولا تُسترد: 100000 للعادية حتى 6 أشهر، و150000 للمستعجلة، و200000 لأكثر من 6 أشهر. المعالجة 3 أيام عمل (يومان للمستعجلة).',
    'ليست «تأشيرة عند الوصول» للمصري العادي: السفارة تذكر تفويضًا عند الوصول لحالات محددة وبعد موافقة مسبقة فقط.',
  ],
  security: [
    'تنصح وزارة الخارجية البريطانية (FCDO) بعدم السفر لمسافة 40 كم من حدود أفريقيا الوسطى وتشاد ونيجيريا (ما عدا غاروا). هذا تحذير بريطاني وليس شرط دخول، وتقول الوزارة إن التأمين قد يُبطل إذا سافرت ضد النصيحة، أي أنه قد يؤثر في التغطية لا أنه يلغيها دائمًا.',
    'متنزه لوبيكي الوطني على حدود أفريقيا الوسطى؛ لم نتحقق من أي مخيم أو مسار فيه، فاعتبره غير مؤكد.',
  ],
  refs: [
    { label: 'Embassy of Cameroon in Egypt: visa guidelines', href: 'https://ambacamcaire.com/consular-services/general-info/guidelines-for-visa-applicants/' },
    { label: 'Decree 2023-582 (prc.cm)', href: 'https://www.prc.cm/en/multimedia/documents/9885-decree-n-2023-582-of-29-12-2023' },
    { label: 'UK FCDO: Cameroon travel advice', href: 'https://www.gov.uk/foreign-travel-advice/cameroon' },
    { label: 'BirdLife: Lobéké National Park', href: 'https://datazone.birdlife.org/site/factsheet/6136-lob%C3%A9k%C3%A9-national-park' },
  ],
}, {
  ar: 'كينيا', en: 'Kenya',
  entry: [
    'مصر مدرجة ضمن الدول الأفريقية المعفاة من تصريح السفر الإلكتروني (eTA) لإقامة لا تتجاوز 60 يومًا، حسب قائمة الإعفاءات في الإشعار القانوني 93 لسنة 2025 (البند 5 من الجدول السابع عشر)، كما تنشرها سفارتا كينيا في روما وواشنطن. قرأت القائمة بنفسي وفيها «Egypt».',
    'الإعفاء من الـ eTA لا يعني بالضرورة الإعفاء من كل شروط الدخول. لم أتحقق من الإقامة التي تزيد على 60 يومًا، ولا من صلاحية الجواز المطلوبة، ولا من شروط الدخول الأخرى؛ تأكد من سفارة كينيا في القاهرة أو بوابة الهجرة قبل السفر.',
    'بقية الزوار من خارج القائمة يحتاجون eTA (رسم التصريح العادي 30 دولارًا حسب صفحة أهلية eTA الكينية)، وهذا لا ينطبق على المصري في الحدود أعلاه.',
  ],
  security: ['لم أراجع تحذيرات السفر لكينيا بعد.'],
  refs: [
    { label: 'Kenya Embassy Rome: persons exempted from eTA (PDF)', href: 'https://www.embassyofkenya.it/wp-content/uploads/2025/07/Persons-Exempted-from-Electronic-Travel-Authorization.pdf' },
    { label: 'Kenya Embassy Washington: eTA', href: 'https://kenyaembassydc.org/eta/' },
    { label: 'Kenya eTA: how to apply', href: 'https://etakenya.go.ke/apply/tourist-outside-africa?type=tourist' },
    { label: 'Kenya eTA: eligibility and fees', href: 'https://etakenya.go.ke/eligibility' },
    { label: 'Kenya Directorate of Immigration: eTA', href: 'https://immigration.go.ke/eta/' },
  ],
}, {
  ar: 'تنزانيا', en: 'Tanzania',
  entry: [
    'جدول أهلية التأشيرة في موقع سفارة تنزانيا بالقاهرة يدرج مصر ضمن من يحتاجون تأشيرة عادية، برسم 50 دولارًا.',
    'هيئة الهجرة التنزانية تذكر طريقتين: الطلب إلكترونيًا عبر موقعها الرسمي، أو التأشيرة عند الوصول في المنافذ الرسمية، وتوصي بالتقديم الإلكتروني قبل السفر وبموقعها الرسمي فقط.',
    'التأشيرة العادية لدخول واحد مدتها حتى 3 أشهر حسب صفحة السفارة.',
    'لم أتحقق من هل التأشيرة عند الوصول متاحة لحامل جواز مصري عمليًا، فالأسلم التقديم المسبق.',
  ],
  security: ['لم أراجع تحذيرات السفر لتنزانيا بعد.'],
  refs: [
    { label: 'Tanzania Embassy Cairo: visa eligibility list (PDF)', href: 'https://www.eg.tzembassy.go.tz/uploads/forms/List_of_Countries_with_VISA_Eligibility.pdf' },
    { label: 'Tanzania Embassy Cairo: types of visa', href: 'https://www.eg.tzembassy.go.tz/services/type-of-visa' },
    { label: 'Tanzania Immigration: tourist info', href: 'https://www.immigration.go.tz/tourist-info' },
  ],
}];
