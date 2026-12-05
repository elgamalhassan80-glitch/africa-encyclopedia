// التأشيرات والأمان لحامل جواز السفر المصري العادي — دفعة 1 ديسمبر 2026 (الكاميرون وكينيا وتنزانيا حتى الآن).
export type Ref = { label: string; href: string };
export const visaIntro = 'ملخص دخول كل دولة لحامل جواز سفر مصري عادي، من المصادر الرسمية للسفارة أو الدولة، مع تحذيرات السفر الأجنبية موسومة بجهة صدورها. الدول تُضاف تباعًا؛ الموجود الآن الكاميرون وكينيا وتنزانيا وزامبيا وبوتسوانا وأوغندا ورواندا وإثيوبيا وغانا وزيمبابوي وجنوب أفريقيا فقط، وليس القارة كلها.';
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
}, {
  ar: 'زامبيا', en: 'Zambia',
  entry: [
    'مصر مدرجة (رقم 12) في قائمة دائرة الهجرة الزامبية لـ «الجنسيات التي تحتاج تأشيرة قبل السفر»: يجب الحصول على خطاب موافقة قبل السفر، والطلب عبر بوابة الخدمات الإلكترونية للدائرة.',
    'لم أقرأ الرسوم ولا مدة التأشيرة ولا شرط صلاحية الجواز من مصدر رسمي، فتحقق منها عند التقديم. الزوار القادمون جوًا يلزمهم تذكرة عودة صالحة حسب الدائرة.',
  ],
  security: ['لم أراجع تحذيرات السفر لزامبيا بعد.'],
  refs: [
    { label: 'Zambia Immigration: nationals requiring visa prior to travel', href: 'https://www.zambiaimmigration.gov.zm/nationals-requiring-visa-prior-to-travel/' },
    { label: 'Zambia Immigration: nationals who do not require a visa', href: 'https://www.zambiaimmigration.gov.zm/nationals-who-dont-require-visa/' },
  ],
}, {
  ar: 'بوتسوانا', en: 'Botswana',
  entry: [
    'مصر مدرجة في قائمة منظمة السياحة في بوتسوانا لـ «الدول التي يلزم مواطنوها تأشيرة»، فالمصري العادي يحتاج تأشيرة.',
    'لم أتحقق من الرسم ولا من مدة التأشيرة ولا من طريقة الطلب عمليًا (توجد بوابة تأشيرة إلكترونية رسمية evisa.gov.bw)؛ تأكد منها قبل الحجز.',
  ],
  security: ['لم أراجع تحذيرات السفر لبوتسوانا بعد.'],
  refs: [
    { label: 'Botswana Tourism Organisation: countries requiring visas', href: 'https://www.botswanatourism.co.bw/travel-info/countries-requiring-visas' },
    { label: 'Botswana e-Visa portal', href: 'https://www.evisa.gov.bw/' },
  ],
}, {
  ar: 'أوغندا', en: 'Uganda',
  entry: [
    'مصر ترد في قائمة الإعفاء الأوغندية لحاملي الجوازات الدبلوماسية والرسمية فقط، أما العادي فلا إعفاء له حسب الصفحة الرسمية، فيحتاج تأشيرة.',
    'التأشيرة السياحية لدخول واحد حتى 3 أشهر، ورسمها 50 دولارًا غير مستردة، والتصريح صالح 90 يومًا من الموافقة، حسب صفحة هيئة الهجرة الأوغندية. البوابة الرسمية الوحيدة للتقديم الإلكتروني كما تحذر الهيئة هي visas.immigration.go.ug فاحذر مواقع التقديم الأخرى.',
    'لم أتحقق من شرط صلاحية الجواز.',
  ],
  security: ['لم أراجع تحذيرات السفر لأوغندا بعد.'],
  refs: [
    { label: 'Uganda Immigration: tourist visa (single entry)', href: 'https://www.immigration.go.ug/services/tourist-visa' },
    { label: 'Uganda Immigration: visa-exempt countries', href: 'https://www.immigration.go.ug/services/visa-exempt-countries' },
    { label: 'Uganda Immigration: warning against fraudulent e-visa portals', href: 'https://www.immigration.go.ug/node/230' },
  ],
}, {
  ar: 'رواندا', en: 'Rwanda',
  entry: [
    'صفحة الهجرة الرواندية الرسمية تقول إن مواطني الدول الأعضاء في الاتحاد الأفريقي والكومنولث والفرنكوفونية يحصلون على تأشيرة عند الوصول مع إعفاء من الرسوم لزيارة 30 يومًا. مصر عضو في الاتحاد الأفريقي، لكن الصفحة لا تذكر مصر بالاسم، فهذا استنتاج مني وليس نصًا، فتأكد من الهجرة الرواندية أو السفارة قبل السفر.',
    'جواز السفر يجب ألا تقل صلاحيته عن 6 أشهر (شرط فئة الزيارة المذكورة في الصفحة الرسمية). الصفحة تتيح أيضًا الطلب المسبق عبر بوابة Irembo الحكومية، وتحذر من الوكلاء الذين يتقاضون أكثر من الرسم.',
  ],
  security: ['لم أراجع تحذيرات السفر لرواندا بعد.'],
  refs: [
    { label: 'Rwanda Immigration: visa on arrival', href: 'https://www.migration.gov.rw/visa-on-arrival' },
    { label: 'Rwanda Immigration: visitors visa', href: 'https://www.migration.gov.rw/visa/visitors-visa' },
  ],
}, {
  ar: 'إثيوبيا', en: 'Ethiopia',
  entry: [
    'بوابة التأشيرة الإلكترونية الإثيوبية الرسمية تقول إن مواطني كل دول العالم مؤهلون للتأشيرة السياحية الإلكترونية (دخول واحد) بشرط استيفاء الشروط، ومنها جواز صالح 6 أشهر على الأقل من تاريخ الدخول المقصود وصورة شخصية حديثة.',
    'الرسوم المنشورة على البوابة: دخول واحد 30 يومًا بـ 62 دولارًا، ودخول واحد 90 يومًا بـ 152 دولارًا. الرسوم غير مستردة حتى عند الرفض، وتبدأ الصلاحية من تاريخ الدخول المدخل في الطلب.',
    'للتأشيرة عند الوصول صفحة منفصلة بقائمة دول، لكن النسخة التي استطعت قراءتها من القائمة جزئية ولم تظهر فيها مصر، فلم أتحقق هل المصري مؤهل لها؛ قدّم عبر البوابة مسبقًا. الإعفاء من التأشيرة مذكور لمواطني كينيا وجيبوتي فقط.',
  ],
  security: ['لم أراجع تحذيرات السفر لإثيوبيا بعد.'],
  refs: [
    { label: 'Ethiopia eVisa portal: tourist visa', href: 'https://www.evisa.gov.et/information/tourist' },
    { label: 'Ethiopia eVisa portal: tourist visa on arrival', href: 'https://www.evisa.gov.et/information/touristOnArrivalVisa' },
  ],
}, {
  ar: 'غانا', en: 'Ghana',
  entry: [
    'جدول نظام التأشيرات في موقع دائرة الهجرة الغانية الرسمي يذكر مصر ورواندا بالاسم تحت بند «تأشيرة مجانية» (Gratis visa)، تُمنح عند الوصول أو من البعثة، لمدة 60 يومًا.',
    'هذا يعني أن المصري يحتاج تأشيرة لكنها بلا رسم حسب الجدول؛ لم أقرأ من المصدر الرسمي الإجراءات العملية ولا شرط صلاحية الجواز، ولا هل يُنصح بطلب مسبق عبر بوابة التأشيرة الإلكترونية. تحقق من السفارة الغانية قبل السفر.',
  ],
  security: ['لم أراجع تحذيرات السفر لغانا بعد.'],
  refs: [
    { label: 'Ghana Immigration Service: visa regime table', href: 'https://gis.gov.gh/visas/' },
  ],
}, {
  ar: 'زيمبابوي', en: 'Zimbabwe',
  entry: [
    'مصر مدرجة في «الفئة B» في موقع دائرة الهجرة الزيمبابوية الرسمي: دول يلزم مواطنوها تأشيرة، ويمكن الحصول عليها أيضًا عند منفذ الدخول بعد دفع الرسم. توصي الدائرة بإنجاز التأشيرة عبر الإنترنت (evisa.gov.zw) وبتعبئة نموذج إقرار الدخول قبل السفر.',
    'لم أقرأ من المصدر الرسمي الرسم ولا مدة الإقامة ولا شرط صلاحية الجواز، فلا أذكر أرقامًا؛ تحقق من البوابة قبل الحجز.',
  ],
  security: ['لم أراجع تحذيرات السفر لزيمبابوي بعد.'],
  refs: [
    { label: 'Zimbabwe Department of Immigration: Category B', href: 'https://www.zimimmigration.gov.zw/?p=7186' },
  ],
}, {
  ar: 'جنوب أفريقيا', en: 'South Africa',
  entry: [
    'جدول الإعفاءات المنشور على موقع وزارة العلاقات الدولية والتعاون (dirco.gov.za) يضع مصر في صف واحد: الجواز الدبلوماسي 30 يومًا، والرسمي والخدمة 30 يومًا، وعمود «الجواز العادي» فارغ. أي أن جواز المصري العادي غير معفى من تأشيرة الدخول، فالتأشيرة مطلوبة قبل السفر.',
    'قرأت نسخة منشورة على موقع بعثة جنوب أفريقيا (مسار الملف بتاريخ ديسمبر 2024) ولم أقرأ نسخة دائرة الهجرة نفسها على dha.gov.za، والجدول يقول إنه قابل للتغيير دون إشعار، فتحقق من القائمة الحالية قبل الحجز.',
    'عمود «رسوم التأشيرة» في الجدول يظهر «لا» لمصر، لكن العمود نفسه يظهر «نعم» لبعض الدول المعفاة، فمعناه غير واضح ولم أبنِ عليه قولًا بأن التأشيرة مجانية.',
    'توجد بوابة تصريح سفر إلكتروني (ETA) تابعة لدائرة الهجرة لمن هم من دول تحتاج تأشيرة ومؤهلون لذلك، بشرط الهبوط في أحد أربعة مطارات (أوليفر تامبو وكيب تاون ولانسيريا والملك شاكا)، ولا تسمح بالعمل. لم أتحقق هل مصر على قائمة المؤهلين، فاسأل السفارة أو البوابة قبل الاعتماد عليها.',
    'لم أتحقق من رسم التأشيرة ولا مدتها ولا شرط صلاحية الجواز من مصدر رسمي.',
  ],
  security: ['لم أراجع تحذيرات السفر لجنوب أفريقيا بعد.'],
  refs: [
    { label: 'DIRCO: countries exempt from South African visas (schedule PDF)', href: 'https://www.dirco.gov.za/paris/wp-content/uploads/sites/6/2024/12/COUNTRIES-EXEMPT-FROM-VISAS.pdf' },
    { label: 'DHA: South African ETA portal', href: 'https://eta.dha.gov.za/eta-landing' },
  ],
}];
