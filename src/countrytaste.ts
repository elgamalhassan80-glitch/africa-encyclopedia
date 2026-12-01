// أطباق ومعالم لكل دولة — دفعة شمال أفريقيا (شمال أفريقيا + السنغال ونيجيريا وغانا وكوت ديفوار ومالي وبوركينا فاسو وبنين وتوغو وغامبيا والرأس الأخضر وموريتانيا وإثيوبيا وكينيا وتنزانيا وأوغندا ورواندا والكونغو الديمقراطية والغابون وتشاد وجنوب أفريقيا وزامبيا وموزمبيق وبوتسوانا ومدغشقر، 30 نوفمبر 2026).
// الأطباق من صفحات المطبخ الوطني في ويكيبيديا الإنجليزية (رابط المصدر مع كل بطاقة).
// المعالم هي مواقع التراث العالمي المسجلة للدولة، بالاسم وسنة التسجيل، من صفحات
// «List of World Heritage Sites in <country>» ومقابلها على whc.unesco.org.
// دفعة 30 نوفمبر 2026 الثانية: النيجر وناميبيا وزيمبابوي والكاميرون وغينيا.
// دفعة 30 نوفمبر 2026 الثالثة: بوروندي وأفريقيا الوسطى وجزر القمر وجيبوتي وغينيا بيساو
// (راجعت اليونسكو لاحقًا: أضيف تراث جزر القمر 2026 وبيجاغوس 2025؛ لا تعتمد غياب صفحة ويكيبيديا دليلًا على عدم وجود مواقع).
// دفعة 1 ديسمبر 2026: جمهورية الكونغو (من صفحة سفارتها وقنصليتها الفخرية، لا من صفحة مطبخ مستقلة) وإسواتيني
// (من كتاب وصفات IITA مع وزارة الزراعة 2019). باكتمالهما صارت التغطية 54/54.
// دفعة 30 نوفمبر 2026 الرابعة: ليسوتو وساو تومي وبرينسيبي وليبيريا ومالاوي وسيراليون
// (راجعت اليونسكو مباشرة: الروسا في ساو تومي وبرينسيبي مسجلة سنة 2026؛ ليبيريا بلا مواقع مسجلة حتى هذه المراجعة).
// دفعة 30 نوفمبر 2026 الخامسة: غينيا الاستوائية وجنوب السودان (52/54).
// لم تُستخدم لجمهورية الكونغو صفحة ويكيبيديا لأن عنوانها يحوّل إلى صفحة الكونغو الديمقراطية، فاستُعيض بمصدرين رسميين.
// معلم مانتينغا في إسواتيني معلم زائر لا موقع تراث عالمي، ويظهر في بطاقتها تحت بند مستقل بهذا الوصف.
export type NamedRef = { label: string; href: string };
export type TasteEntry = {
    dishes: { ar: string; en: string; note: string }[];
    landmarks: { ar: string; year: number }[];
    dishSources: NamedRef[];
    landmarkSources: NamedRef[];
    visitorLandmarks?: { ar: string; note: string; sources: NamedRef[] }[];
};
const W = 'https://en.wikipedia.org/wiki/';
export const countryTaste: Record<string, TasteEntry> = {
    EGY: {
        dishes: [
            { ar: 'الكشري', en: 'Koshary', note: 'أرز وعدس ومكرونة وحمص بصلصة الطماطم والبصل المقلي؛ يذكر بعضهم أنه الطبق الوطني' },
            { ar: 'الفول المدمس', en: 'Ful medames', note: 'فول مطهو يقدم بزيت الزيتون ويرش بالكمون، ويؤكل دائمًا مع الخبز؛ من أشهر الأطباق المصرية' },
            { ar: 'الملوخية', en: 'Molokhiya', note: 'أوراق الملوخية المفرومة مطهوة بصلصة الثوم والكزبرة' },
            { ar: 'الطعمية', en: 'Ta‘ameya', note: 'الفلافل المصرية المصنوعة من الفول لا من الحمص، تقدم مع الطحينة' },
            { ar: 'المحشي', en: 'Mahshi', note: 'حشوة أرز بالبندورة والبصل والبقدونس والشبت داخل خضروات مثل الفلفل والباذنجان والكوسا وورق العنب' },
        ],
        landmarks: [
            { ar: 'منف ومدافنها — حقول الأهرامات من الجيزة إلى دهشور', year: 1979 },
            { ar: 'طيبة القديمة ومدافنها', year: 1979 },
            { ar: 'آثار النوبة من أبو سمبل إلى فيلة', year: 1979 },
            { ar: 'القاهرة التاريخية', year: 1979 },
            { ar: 'أبو مينا', year: 1979 },
            { ar: 'منطقة سانت كاترين', year: 2002 },
            { ar: 'وادي الحيتان (وادي الحيتات)', year: 2005 },
        ],
        dishSources: [{ label: 'Wikipedia: Egyptian cuisine', href: W + 'Egyptian_cuisine' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Egypt', href: W + 'List_of_World_Heritage_Sites_in_Egypt' },
            { label: 'UNESCO: صفحة مصر لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/eg' },
        ],
    },
    MAR: {
        dishes: [
            { ar: 'الكسكس', en: 'Couscous', note: 'أشهر الأطباق المغربية؛ سميد يقدم عادة باللحم والخضروات' },
            { ar: 'الطاجين', en: 'Tagine', note: 'يُطهى في الإناء الفخاري مخروطي الشكل الذي سمي عليه، عادة بلحم الضأن أو الدجاج مع الخضروات' },
            { ar: 'البسطيلة', en: 'Pastilla', note: 'فطيرة ورقية العجين تجمع المذاق الحلو والمالح' },
            { ar: 'الطنجية', en: 'Tanjia', note: 'طبق مراكشي يُطهى ببطء في إناء فخاري' },
            { ar: 'الرفيسة', en: 'Rfissa', note: 'دجاج وعدس فوق رقائق المسمن المنقوعة في المرق' },
        ],
        landmarks: [
            { ar: 'مدينة فاس القديمة', year: 1981 },
            { ar: 'مدينة مراكش القديمة', year: 1985 },
            { ar: 'قصر آيت بن حدو', year: 1987 },
            { ar: 'المدينة التاريخية لمكناس', year: 1996 },
            { ar: 'موقع وليلي الأثري', year: 1997 },
            { ar: 'مدينة تطوان القديمة', year: 1997 },
            { ar: 'مدينة الصويرة القديمة (موغادور سابقًا)', year: 2001 },
            { ar: 'المدينة البرتغالية مازاغان (الجديدة)', year: 2004 },
            { ar: 'الرباط، عاصمة حديثة ومدينة تاريخية: تراث مشترك', year: 2012 },
        ],
        dishSources: [{ label: 'Wikipedia: Moroccan cuisine', href: W + 'Moroccan_cuisine' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Morocco', href: W + 'List_of_World_Heritage_Sites_in_Morocco' },
            { label: 'UNESCO: صفحة المغرب لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/ma' },
        ],
    },
    DZA: {
        dishes: [
            { ar: 'الشخشوخة', en: 'Chakhchoukha', note: 'عجين مفتت يقدم في شوربة حمراء، من الأطباق التقليدية المعروفة' },
            { ar: 'الرشتة', en: 'Rechta', note: 'معكرونة تقليدية تُعد عادة في شوربة بيضاء مع اللحم والخضروات' },
            { ar: 'البوراك', en: 'Bourek', note: 'رقائق مقلية محشوة باللحم أو التونة أو البطاطس أو الجبن' },
            { ar: 'شوربة الفريك', en: 'Chorba frik', note: 'شوربة بقاعدة طماطم مع لحم الضأن، من أشهر الشوربات وتكثر في رمضان' },
            { ar: 'طاجين المتوّم', en: 'Tajine mtewem', note: 'كرات لحم مطهوة في طاجين' },
        ],
        landmarks: [
            { ar: 'قلعة بني حماد', year: 1980 },
            { ar: 'طاسيلي ناجير', year: 1982 },
            { ar: 'وادي مزاب', year: 1982 },
            { ar: 'جميلة', year: 1982 },
            { ar: 'تيبازة', year: 1982 },
            { ar: 'تيمقاد', year: 1982 },
            { ar: 'قصبة الجزائر', year: 1992 },
        ],
        dishSources: [{ label: 'Wikipedia: Algerian cuisine', href: W + 'Algerian_cuisine' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Algeria', href: W + 'List_of_World_Heritage_Sites_in_Algeria' },
            { label: 'UNESCO: صفحة الجزائر لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/dz' },
        ],
    },
    TUN: {
        dishes: [
            { ar: 'الكسكس التونسي', en: 'Couscous', note: 'يقدم عادة بالسمك أو اللحم والخضروات، ويميل المطبخ التونسي إلى الحار' },
            { ar: 'اللبلابي', en: 'Lablabi', note: 'شوربة سميكة من الحمص والثوم' },
            { ar: 'البريك', en: 'Brik', note: 'عجين محشو مقلي، يشتهر بالحشو بالبيض' },
            { ar: 'الشكشوكة (الأوجة)', en: 'Shakshouka', note: 'بيض مطهو في صلصة طماطم وفلفل وبصل تتبل أحيانًا بالكمون' },
            { ar: 'الهريسة', en: 'Harissa', note: 'معجون فلفل حار بالثوم والكراوية؛ مسجلة في قائمة اليونسكو للتراث الثقافي غير المادي سنة 2022' },
        ],
        landmarks: [
            { ar: 'مدينة تونس العتيقة', year: 1979 },
            { ar: 'موقع قرطاج الأثري', year: 1979 },
            { ar: 'مدرج الجم', year: 1979 },
            { ar: 'منتزه إشكل الوطني', year: 1980 },
            { ar: 'مدينة كركوان البونية ومدافنها', year: 1985 },
            { ar: 'مدينة سوسة العتيقة', year: 1988 },
            { ar: 'القيروان', year: 1988 },
            { ar: 'دقة (ثوقة)', year: 1997 },
            { ar: 'جربة: شهادة على نمط استيطان في جزيرة', year: 2023 },
            { ar: 'قرية سيدي بوسعيد', year: 2026 },
        ],
        dishSources: [{ label: 'Wikipedia: Tunisian cuisine', href: W + 'Tunisian_cuisine' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Tunisia', href: W + 'List_of_World_Heritage_Sites_in_Tunisia' },
            { label: 'UNESCO: صفحة تونس لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/tn' },
        ],
    },
    LBY: {
        dishes: [
            { ar: 'البازين', en: 'Bazin', note: 'عجين دقيق الشعير المسلوق المشكل قبة وسط الطبق وتحيط به شوربة؛ من أشهر الأطباق الليبية' },
            { ar: 'الأصبان', en: 'Usban', note: 'أمعاء محشوة بالأعضاء والأعشاب' },
            { ar: 'الإمبكبكة', en: 'Imbakbaka', note: 'معكرونة مطهوة في قدر واحد بصلصة متبلة، شائعة في البيوت وتسمى في الشرق مكرونة جارية' },
            { ar: 'القديد', en: 'Gideed', note: 'لحم ضأن أو جمل مملح ومجفف بالشمس ويحفظ في زيت الزيتون، ويضاف للشوربات والكسكس خاصة في الشتاء' },
        ],
        landmarks: [
            { ar: 'الموقع الأثري للبدة الكبرى (لبدّة)', year: 1982 },
            { ar: 'الموقع الأثري لصبراتة', year: 1982 },
            { ar: 'الموقع الأثري لقورينا (شحات)', year: 1982 },
            { ar: 'مواقع الفن الصخري في تادرارت أكاكوس', year: 1985 },
            { ar: 'مدينة غدامس القديمة', year: 1986 },
        ],
        dishSources: [{ label: 'Wikipedia: Libyan cuisine', href: W + 'Libyan_cuisine' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Libya', href: W + 'List_of_World_Heritage_Sites_in_Libya' },
            { label: 'UNESCO: صفحة ليبيا لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/ly' },
        ],
    },
    SDN: {
        dishes: [
            { ar: 'العصيدة', en: 'Asida', note: 'عجين دقيق القمح المسلوق مشكلًا كرة، يؤكل مع الملاح' },
            { ar: 'الكسرة', en: 'Kisra', note: 'خبز رقيق مخمر يشبه الإنجيرا الإثيوبية لكنه أرق وأصغر' },
            { ar: 'الملاح الأحمر', en: 'Mullah ahmar', note: 'شوربة لحم مفروم حمراء تؤكل مع العصيدة' },
            { ar: 'شاحن الفول', en: 'Shahan ful', note: 'فول يطهى ببطء ويهرس، شائع في السودان والمنطقة ويقدم عادة في الإفطار' },
            { ar: 'التمية', en: 'Tamiya', note: 'الفلافل السودانية مصنوعة من الحمص خلافًا للمصرية المصنوعة من الفول' },
        ],
        landmarks: [
            { ar: 'جبل البركل ومواقع منطقة نبتة', year: 2003 },
            { ar: 'المواقع الأثرية لجزيرة مروي', year: 2011 },
            { ar: 'منتزه سنجانيب البحري الوطني وخليج دونقوناب — جزيرة مكوار', year: 2016 },
        ],
        dishSources: [
            { label: 'Wikipedia: Sudanese cuisine', href: W + 'Sudanese_cuisine' },
            { label: 'Wikipedia: List of African dishes', href: W + 'List_of_African_dishes' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Sudan', href: W + 'List_of_World_Heritage_Sites_in_Sudan' },
            { label: 'UNESCO: صفحة السودان لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/sd' },
        ],
    },
    SEN: {
        dishes: [
            { ar: 'الثيبو جين (أرز السمك)', en: 'Thieboudienne', note: 'سمك متبّل بالبقدونس والثوم والبصل يطهى بمعجون الطماطم والخضار ثم يضاف إليه الأرز؛ يوصف بأنه الطبق الوطني للسنغال' },
            { ar: 'ياسا', en: 'Yassa', note: 'دجاج أو سمك يُتبّل ثم يطهى مع البصل والثوم والخردل وعصير الليمون ويقدّم مع الأرز الأبيض؛ أصله من شعب الجولا' },
            { ar: 'ماف', en: 'Maafe', note: 'لحم أو دجاج أو سمك يطهى مع الخضار في صلصة الطماطم وزبدة الفول السوداني' },
            { ar: 'الثيبو يأب (أرز اللحم)', en: 'Thiébou yapp', note: 'أرز بلحم البقر أو الضأن المقلي مع البصل والثوم والفلفل' },
            { ar: 'الدّيبي', en: 'Dibi', note: 'شواء سنغالي، عادةً لحم ضأن على النار، وقد يكون دجاجًا أو لحم بقر' },
        ],
        landmarks: [
            { ar: 'جزيرة غوريه', year: 1978 },
            { ar: 'منتزه جودج الوطني لحماية الطيور', year: 1981 },
            { ar: 'منتزه نيوكولو كوبا الوطني', year: 1981 },
            { ar: 'جزيرة سانت لويس', year: 2000 },
            { ar: 'دوائر الحجارة في سنغامبيا (مشتركة مع غامبيا)', year: 2006 },
            { ar: 'دلتا سالوم', year: 2011 },
            { ar: 'بلاد الباسّاري: المناظر الثقافية للباسّاري والفولا والبيديك', year: 2012 },
        ],
        dishSources: [
            { label: 'Wikipedia: Senegalese cuisine', href: W + 'Senegalese_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Senegal', href: W + 'List_of_World_Heritage_Sites_in_Senegal' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/sn' },
        ],
    },
    NGA: {
        dishes: [
            { ar: 'أرز الجولوف', en: 'Jollof rice', note: 'أرز مطهو في صلصة من الطماطم المهروسة وفلفل سكوتش بونيت' },
            { ar: 'السويا', en: 'Suya', note: 'لحم مشوي على أسياخ ومغطى بمسحوق الفلفل الحار والفول السوداني وتوابل محلية؛ أصله شمال نيجيريا ويُعد من أشهر الأطعمة النيجيرية' },
            { ar: 'حساء الإغوسي', en: 'Egusi soup', note: 'حساء من بذور البطيخ المطحونة مع الخضار الورقية والتوابل واللحم، يؤكل مع الأمالا أو الياميّ المدقوق أو الفوفو أو الإبا' },
            { ar: 'موي موي', en: 'Moi moi', note: 'عجينة لوبيا مبخّرة مع البصل والفلفل المطحون؛ من شعب اليوروبا في جنوب غرب نيجيريا' },
            { ar: 'أكارا', en: 'Akara', note: 'كعك فول مقلي؛ أصله من شعب اليوروبا' },
        ],
        landmarks: [
            { ar: 'المنظر الثقافي لسوكور', year: 1999 },
            { ar: 'غابة أوسون-أوسوغبو المقدسة', year: 2005 },
        ],
        dishSources: [
            { label: 'Wikipedia: Nigerian cuisine', href: W + 'Nigerian_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Nigeria', href: W + 'List_of_World_Heritage_Sites_in_Nigeria' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/ng' },
        ],
    },
    GHA: {
        dishes: [
            { ar: 'البانكو', en: 'Banku', note: 'كرات من عجين الذرة والكسافا المخمّر قليلًا تُسلق في الماء الساخن؛ من مطبخ شعب الغا، وتؤكل مع صلصات الفلفل أو الحساء' },
            { ar: 'الكينكي', en: 'Kenkey', note: 'عجين ذرة مخمّر ملفوف في أوراق الذرة؛ أصله من شعب الغا، ولشعب الفانتي صنف يلف بأوراق الموز الجنة' },
            { ar: 'رز الجولوف', en: 'Jollof rice', note: 'أرز مطهو في مرق وطماطم وتوابل ولحم؛ تذكر ويكيبيديا أن أصله من تجار الجولوف السنغاليين' },
            { ar: 'الواكي', en: 'Waakye', note: 'أرز مع لوبيا أو فاصولياء وجوز الهند والذرة الرفيعة التي تعطيه لونه المحمر' },
            { ar: 'ريد ريد', en: 'Red red', note: 'يخنة فاصولياء وسمك بزيت النخيل تقدم مع الموز الجنة المقلي' },
            { ar: 'الفوفو', en: 'Fufu', note: 'كسافا وموز جنة مدقوقان، أو يام وموز جنة، أو قلقاس؛ طبق جانبي يرافق دائمًا أحد الحساءات الغانية' },
        ],
        landmarks: [
            { ar: 'القلاع والحصون في فولتا وغريتر أكرا والمنطقتين الوسطى والغربية', year: 1979 },
            { ar: 'المباني الأشانتية التقليدية', year: 1980 },
        ],
        dishSources: [
            { label: 'Wikipedia: Ghanaian cuisine', href: W + 'Ghanaian_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Ghana', href: W + 'List_of_World_Heritage_Sites_in_Ghana' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/gh' },
        ],
    },
    CIV: {
        dishes: [
            { ar: 'الأتيكيه', en: 'Attiéké', note: 'عجينة كسافا مبشورة ومخمّرة تُشكّل حبيبات صغيرة تشبه الكسكس، نكهتها محايدة وتقدم مع الفلفل أو مرق الماجي' },
            { ar: 'كيجينو', en: 'Kedjenou', note: 'يخنة حارة من الدجاج والخضار تُطهى ببطء في وعاء مغلق مع قليل من السائل أو بدونه' },
            { ar: 'الألوكو', en: 'Alloco', note: 'موز جنة مقلي' },
            { ar: 'الأرز الدسم', en: 'Riz gras', note: 'النسخة الإيفوارية من أرز الجولوف في غرب أفريقيا' },
            { ar: 'الفوتو', en: 'Foutou', note: 'موز جنة مهروس مع اليام، أما الفوفو فمن الموز الجنة وزيت النخيل' },
        ],
        landmarks: [
            { ar: 'محمية جبل نيمبا الطبيعية الصارمة (مشتركة مع غينيا)', year: 1982 },
            { ar: 'منتزه تاي الوطني', year: 1982 },
            { ar: 'منتزه كومويه الوطني', year: 1983 },
            { ar: 'مدينة غراند باسام التاريخية', year: 2012 },
            { ar: 'المساجد السودانية الطراز في شمال كوت ديفوار', year: 2021 },
        ],
        dishSources: [
            { label: 'Wikipedia: Ivorian cuisine', href: W + 'Ivorian_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Ivory Coast', href: W + 'List_of_World_Heritage_Sites_in_Ivory_Coast' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/ci' },
        ],
    },
    MLI: {
        dishes: [
            { ar: 'تيغاديغينا (دوموداه)', en: 'Tigadèguèna', note: 'يوصف في ويكيبيديا بأنه الطبق الوطني: يخنة فول سوداني كريمية مع لحوم كالبقر والدجاج وكرات اللحم' },
            { ar: 'الماف', en: 'Maafe', note: 'صلصة زبدة الفول السوداني تقدم مع اللحم' },
            { ar: 'ياسا', en: 'Yassa', note: 'طبق سنغالي الأصل يؤكل كثيرًا في أجزاء من مالي، فيه الليمون والبصل' },
            { ar: 'الفونديه', en: 'Fonde', note: 'عصيدة دخن تؤكل في الفطور، وتؤكل أيضًا في السنغال' },
            { ar: 'الماسا', en: 'Maasa', note: 'فطائر أو خبز مسطح مقلي من الأرز أو الدخن' },
        ],
        landmarks: [
            { ar: 'مدينتا جنّي القديمتان', year: 1988 },
            { ar: 'تمبكتو', year: 1988 },
            { ar: 'جرف بانديغارا (أرض الدوغون)', year: 1989 },
            { ar: 'ضريح الأسكيا', year: 2004 },
        ],
        dishSources: [
            { label: 'Wikipedia: Malian cuisine', href: W + 'Malian_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Mali', href: W + 'List_of_World_Heritage_Sites_in_Mali' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/ml' },
        ],
    },
    BFA: {
        dishes: [
            { ar: 'التو', en: 'Tô', note: 'كعك بارد يشبه البوليتا من الدخن أو الذرة الرفيعة أو الذرة المطحونة، يؤكل باليد مع صلصة خضار' },
            { ar: 'الأرز الدسم', en: 'Riz gras', note: 'أرز مطهو مع البصل والطماطم واللحم' },
            { ar: 'يخنة اليام', en: 'Ragoût d’igname', note: 'يخنة يام، تقول ويكيبيديا إنها من أصل بوركيني' },
            { ar: 'بابندا', en: 'Babenda', note: 'يخنة لشعب الموسي تصنع تقليديًا من الدخن والخضار البرية والبوتاس' },
            { ar: 'بيساب', en: 'Bissap', note: 'مشروب حامض من أزهار الكركديه ويحلّى بالسكر' },
        ],
        landmarks: [
            { ar: 'أطلال لوروبيني', year: 2009 },
            { ar: 'مجمع دبليو-آرلي-بنجاري (مشترك مع بنين والنيجر)', year: 2017 },
            { ar: 'مواقع صهر الحديد القديمة في بوركينا فاسو', year: 2019 },
            { ar: 'بلاط تيبيلي الملكي', year: 2024 },
        ],
        dishSources: [
            { label: 'Wikipedia: Burkinabé cuisine', href: W + 'Burkinabé_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Burkina Faso', href: W + 'List_of_World_Heritage_Sites_in_Burkina_Faso' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/bf' },
        ],
    },
    BEN: {
        dishes: [
            { ar: 'أكاسا', en: 'Akassa', note: 'عجين ذرة مخمّر يقدم مع صلصة' },
            { ar: 'أميوو', en: 'Amiwo', note: 'عجين ذرة أحمر يُطهى غالبًا مع هريس الطماطم والبصل والفلفل ويقدم مع صلصة' },
            { ar: 'اليام المدقوق', en: 'Igname pilée', note: 'يام مدقوق مع فلفل تامبو والطماطم والبصل وفول سوداني مع لحم البقر' },
            { ar: 'الألوكو', en: 'Aloko', note: 'موز جنة مقلي' },
            { ar: 'الموييو', en: 'Moyo', note: 'صلصة طماطم وبصل وفلفل تقدم عادةً مع السمك المقلي' },
        ],
        landmarks: [
            { ar: 'القصور الملكية في أبومي', year: 1985 },
            { ar: 'مجمع دبليو-آرلي-بنجاري (مشترك مع بوركينا فاسو والنيجر)', year: 2017 },
            { ar: 'كوتاماكو، أرض الباتاماريبا (مشتركة مع توغو)', year: 2023 },
        ],
        dishSources: [
            { label: 'Wikipedia: Beninese cuisine', href: W + 'Beninese_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Benin', href: W + 'List_of_World_Heritage_Sites_in_Benin' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/bj' },
        ],
    },
    TGO: {
        dishes: [
            { ar: 'الفوفو', en: 'Fufu', note: 'يام مسلوق ومدقوق بمدقّة حتى يصبح عجينة، ويقدم عادةً مع الصلصات' },
            { ar: 'أكومي', en: 'Akume', note: 'عجين ذرة مطحونة يقدم مع طبق جانبي، غالبًا حساء البامية' },
            { ar: 'كوكلو ميمي', en: 'Koklo meme', note: 'دجاج مشوي بصلصة الفلفل الحار' },
            { ar: 'أرز بصلصة الفول السوداني', en: 'Riz sauce d’arachide', note: 'أرز يقدم مع صلصة الفول السوداني' },
            { ar: 'ساكومي', en: 'Sakomi', note: 'ساندويتش خبز باغيت محشو بالملفوف والجزر والشمندر والأعشاب ومعكرونة وبيض مسلوق ونقانق ومايونيز' },
        ],
        landmarks: [
            { ar: 'كوتاماكو، أرض الباتاماريبا (مشتركة مع بنين)', year: 2004 },
        ],
        dishSources: [
            { label: 'Wikipedia: Togolese cuisine', href: W + 'Togolese_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Togo', href: W + 'List_of_World_Heritage_Sites_in_Togo' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/tg' },
        ],
    },
    GMB: {
        dishes: [
            { ar: 'بيناتشين', en: 'Benachin', note: 'نسخة من الثيبو جين تُطهى تقليديًا في قدر واحد؛ أصله من شعب الولوف' },
            { ar: 'دومودا', en: 'Domoda', note: 'طبق من معجون الفول السوداني المركز مع اللحم أو السمك والخضار' },
            { ar: 'نيامبه نيبه', en: 'Nyambeh nyebbeh', note: 'طبق كسافا وفاصولياء بالزيت والبصل والفلفل مع سمك سنابر مقلي' },
            { ar: 'ياسا', en: 'Yassa', note: 'دجاج أو سمك بالليمون يُطهى مع البصل والثوم والخردل؛ يأكله شعب الجولا' },
            { ar: 'سوباكانجا', en: 'Supakanja', note: 'يخنة بامية بزيت النخيل قد تحوي سمكًا مدخنًا ولحمًا وتقدم مع الأرز أو الفوفو' },
        ],
        landmarks: [
            { ar: 'جزيرة كونتا كينتي والمواقع المرتبطة بها', year: 2003 },
            { ar: 'دوائر الحجارة في سنغامبيا (مشتركة مع السنغال)', year: 2006 },
        ],
        dishSources: [
            { label: 'Wikipedia: Gambian cuisine', href: W + 'Gambian_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in the Gambia', href: W + 'List_of_World_Heritage_Sites_in_the_Gambia' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/gm' },
        ],
    },
    CPV: {
        dishes: [
            { ar: 'الكاتشوبا', en: 'Cachupa', note: 'يطبخ من الذرة المهروسة مع البصل والموز الأخضر والمنيهوت والبطاطا الحلوة والقرع واليام؛ يُعد الطبق الوطني للرأس الأخضر' },
            { ar: 'كالدو دي بيشي', en: 'Caldo de peixe', note: 'سمك (غالبًا الماكريل) مع البطاطس والقرع والجزر والخضار، يقدم مع الأرز وهريس الطماطم والذرة' },
            { ar: 'كابريتو', en: 'Cabrito', note: 'لحم جدي صغير' },
            { ar: 'الكسكس الرأس أخضري', en: 'Couscous', note: 'في الرأس الأخضر خليط حلو من دقيق الفاصولياء والسكر يُبخّر على شكل كعكة، ويؤكل غالبًا في الفطور' },
        ],
        landmarks: [
            { ar: 'سيداد فيلها، المركز التاريخي لريبيرا غراندي', year: 2009 },
        ],
        dishSources: [
            { label: 'Wikipedia: Cape Verdean cuisine', href: W + 'Cape_Verdean_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Cape Verde', href: W + 'List_of_World_Heritage_Sites_in_Cape_Verde' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/cv' },
        ],
    },
    MRT: {
        dishes: [
            { ar: 'الثيبو جين', en: 'Thieboudienne', note: 'طبق سمك وأرز ساحلي بصلصة بيضاء وحمراء من الطماطم؛ يُعد الطبق الوطني لموريتانيا' },
            { ar: 'المشوي', en: 'Méchoui', note: 'خروف كامل مشوي' },
            { ar: 'ماحفي', en: 'Mahfe', note: 'لحم ماعز أو جمل في صلصة فول سوداني وبامية وطماطم، يقدم فوق الأرز' },
            { ar: 'لاخ', en: 'Lakh', note: 'جبن متخثر أو لبن مع جوز هند مبشور فوق عصيدة دخن حلوة' },
            { ar: 'ياسا', en: 'Yassa', note: 'أصله سنغالي من شعبي الولوف والبولار؛ دجاج أو سمك' },
        ],
        landmarks: [
            { ar: 'منتزه بنك أرغين الوطني', year: 1989 },
            { ar: 'القصور القديمة في وادان وشنقيط وتيشيت ووالاتة', year: 1996 },
        ],
        dishSources: [
            { label: 'Wikipedia: Mauritanian cuisine', href: W + 'Mauritanian_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Mauritania', href: W + 'List_of_World_Heritage_Sites_in_Mauritania' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/mr' },
        ],
    },
    ETH: {
        dishes: [
            { ar: 'الإنجيرا', en: 'Injera', note: 'خبز مسطح حامض ورخو من دقيق التيف، وهو حبّ قديم موطنه إثيوبيا؛ يقدم عليه الوات' },
            { ar: 'الوات', en: 'Wat', note: 'يخنة سميكة تبدأ بالبصل الأحمر المفروم ثم السمن المتبّل (نيتر كبّه) أو الزيت النباتي ثم البربري' },
            { ar: 'دورو وات', en: 'Doro wat', note: 'دجاج مطهو مع بيض مسلوق، من أشهر أطباق كسر الصيام الديني في إثيوبيا' },
            { ar: 'بيّاينتو', en: 'Bäyaynätu', note: 'وجبة من الإنجيرا وأنواع متعددة من الوات، تُعد نموذجية للمطبخ الإثيوبي' },
        ],
        landmarks: [
            { ar: 'منتزه سيمين الوطني', year: 1978 },
            { ar: 'كنائس لاليبيلا المنحوتة في الصخر', year: 1978 },
            { ar: 'فاسيل غيبي، منطقة غوندار', year: 1979 },
            { ar: 'أكسوم', year: 1980 },
            { ar: 'الوادي الأدنى لنهر أواش', year: 1980 },
            { ar: 'تيّا', year: 1980 },
            { ar: 'الوادي الأدنى لنهر أومو', year: 1980 },
            { ar: 'هرر جوغول، المدينة التاريخية المحصنة', year: 2006 },
            { ar: 'المنظر الثقافي لكونسو', year: 2011 },
            { ar: 'منتزه جبال بالي الوطني', year: 2023 },
            { ar: 'المنظر الثقافي لغيديو', year: 2023 },
            { ar: 'ميلكا كونتوري وبلتشيت: مواقع أثرية وحفرية في المرتفعات الإثيوبية', year: 2024 },
        ],
        dishSources: [
            { label: 'Wikipedia: Ethiopian cuisine', href: W + 'Ethiopian_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Ethiopia', href: W + 'List_of_World_Heritage_Sites_in_Ethiopia' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/et' },
        ],
    },
    KEN: {
        dishes: [
            { ar: 'اليوغالي', en: 'Ugali', note: 'عجين ذرة يعد غذاء أساسيًا في منطقة البحيرات الأفريقية العظمى' },
            { ar: 'نياما تشوما', en: 'Nyama choma', note: 'لحم مشوي على النار، غالبًا ماعز أو غنم؛ تصفه ويكيبيديا بأنه ربما طبق وطني غير رسمي' },
            { ar: 'سوكوما ويكي', en: 'Sukuma wiki', note: 'طبق خضار ورقية كالكرنب أو أوراق الكسافا أو البطاطا الحلوة' },
            { ar: 'الماندازي', en: 'Mandazi', note: 'دونات سواحلية تقدم مع الشاي' },
        ],
        landmarks: [
            { ar: 'حصن يسوع، مومباسا', year: 2011 },
            { ar: 'نظام بحيرات كينيا في الوادي المتصدع العظيم', year: 2011 },
            { ar: 'منتزهات بحيرة توركانا الوطنية', year: 1997 },
            { ar: 'مدينة لامو القديمة', year: 2001 },
            { ar: 'منتزه جبل كينيا الوطني والغابة الطبيعية', year: 1997 },
            { ar: 'غابات كايا المقدسة لشعب الميجيكندا', year: 2008 },
            { ar: 'موقع ثيمليتش أوهينغا الأثري', year: 2018 },
            { ar: 'مدينة غيدي التاريخية وموقعها الأثري', year: 2024 },
        ],
        dishSources: [
            { label: 'Wikipedia: Kenyan cuisine', href: W + 'Kenyan_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Kenya', href: W + 'List_of_World_Heritage_Sites_in_Kenya' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/ke' },
        ],
    },
    TZA: {
        dishes: [
            { ar: 'البيلاو', en: 'Pilau', note: 'أرز متبّل، مثل بيلاو كوكو بالدجاج' },
            { ar: 'اليوغالي', en: 'Ugali', note: 'عصيدة ذرة' },
            { ar: 'ميشكاكي', en: 'Mishkaki', note: 'أسياخ لحم بقر متبّلة مشوية' },
            { ar: 'نياما تشوما', en: 'Nyama choma', note: 'لحم مشوي' },
            { ar: 'الشباتي', en: 'Chapati', note: 'خبز مسطح' },
        ],
        landmarks: [
            { ar: 'محمية فوهة نغورونغورو', year: 1979 },
            { ar: 'أطلال كلوة كيسيواني وأطلال سونغو مناري', year: 1981 },
            { ar: 'منتزه سيرينجيتي الوطني', year: 1981 },
            { ar: 'محمية سيلوس للصيد', year: 1982 },
            { ar: 'منتزه كليمنجارو الوطني', year: 1987 },
            { ar: 'زنجبار، المدينة الحجرية', year: 2000 },
            { ar: 'مواقع كوندوا للفن الصخري', year: 2006 },
        ],
        dishSources: [
            { label: 'Wikipedia: Tanzanian cuisine', href: W + 'Tanzanian_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Tanzania', href: W + 'List_of_World_Heritage_Sites_in_Tanzania' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/tz' },
        ],
    },
    UGA: {
        dishes: [
            { ar: 'البوشو (اليوغالي)', en: 'Posho', note: 'دقيق ذرة مطبوخ بالماء حتى يصبح عجينًا متماسكًا، يقدم مع صلصة أو لحم' },
            { ar: 'الماتوكي', en: 'Matooke', note: 'موز أخضر مطهو بالبخار ومهروس، يؤكل في وسط أوغندا' },
            { ar: 'لووومبو', en: 'Luwombo', note: 'يخنة دجاج أو لحم بقر أو فطر أو سمك تُطهى بالبخار في أوراق الموز؛ من إقليم بوغندا' },
            { ar: 'الرولكس', en: 'Rolex', note: 'شباتي محشوة بالبيض والبصل والملفوف أو الكرنب والطماطم، وقد يضاف إليها لحم مفروم' },
            { ar: 'كيكوماندو', en: 'Kikomando', note: 'شباتي مقطعة تقدم مع الفاصولياء المقلية' },
        ],
        landmarks: [
            { ar: 'منتزه بويندي الوطني غير القابل للاختراق', year: 1994 },
            { ar: 'منتزه جبال روينزوري الوطني', year: 1994 },
            { ar: 'مقابر ملوك بوغندا في كاسوبي', year: 2001 },
        ],
        dishSources: [
            { label: 'Wikipedia: Ugandan cuisine', href: W + 'Ugandan_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Uganda', href: W + 'List_of_World_Heritage_Sites_in_Uganda' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/ug' },
        ],
    },
    RWA: {
        dishes: [
            { ar: 'إيسومبي', en: 'Isombe', note: 'أوراق الكسافا مطهوة مع الفول السوداني المطحون والخضار' },
            { ar: 'اليوغالي', en: 'Ugali', note: 'عجين متماسك من دقيق الذرة أو الكسافا يؤكل مع الفاصولياء والخضار واللحم' },
            { ar: 'البروشيت', en: 'Brochettes', note: 'لحم مشوي على أسياخ' },
            { ar: 'الماندازي', en: 'Mandazi', note: 'وجبة خفيفة شائعة في رواندا' },
        ],
        landmarks: [
            { ar: 'مواقع ذكرى الإبادة الجماعية: نياماتا ومورامبي وغيسوزي وبيسيسيرو', year: 2023 },
            { ar: 'منتزه نيونغوي الوطني', year: 2023 },
        ],
        dishSources: [
            { label: 'Wikipedia: Rwandan cuisine', href: W + 'Rwandan_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Rwanda', href: W + 'List_of_World_Heritage_Sites_in_Rwanda' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/rw' },
        ],
    },
    COD: {
        dishes: [
            { ar: 'الفوفو', en: 'Fufu', note: 'عجين لزج من دقيق الكسافا، غذاء أساسي يقابل الأرز أو البطاطس في بلدان أخرى' },
            { ar: 'الكوانغا (شيكوانغ)', en: 'Chikwangue / kwanga', note: 'كسافا مطهوة تُحفظ في أوراق الموز' },
            { ar: 'سومبي أو بوندو', en: 'Sombe / pondu', note: 'حساء من أوراق الكسافا المسلوقة والمدقوقة والمطهوة' },
            { ar: 'لوسو نا مادِسو', en: 'Loso na madesu', note: 'أرز وفاصولياء' },
            { ar: 'مواميا', en: 'Moamba', note: 'صلصة أو طبق بصلصة تصنع عادةً من زبدة الفول السوداني' },
        ],
        landmarks: [
            { ar: 'منتزه فيرونغا الوطني', year: 1979 },
            { ar: 'منتزه غارامبا الوطني', year: 1980 },
            { ar: 'منتزه كاهوزي-بييغا الوطني', year: 1980 },
            { ar: 'منتزه سالونغا الوطني', year: 1984 },
            { ar: 'محمية الأوكابي للحياة البرية', year: 1997 },
        ],
        dishSources: [
            { label: 'Wikipedia: Congolese cuisine', href: W + 'Congolese_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in the Democratic Republic of the Congo', href: W + 'List_of_World_Heritage_Sites_in_the_Democratic_Republic_of_the_Congo' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/cd' },
        ],
    },
    GAB: {
        dishes: [
            { ar: 'الأتانغا (زبدة الأدغال)', en: 'Atanga', note: 'ثمرة صلبة تُسلق وتُستعمل غالبًا دهنًا على الخبز' },
            { ar: 'نيمبوي', en: 'Nyembwe', note: 'دجاج بثمر النخيل' },
            { ar: 'الفوفو', en: 'Fufu', note: 'طبق من الكسافا المدقوقة' },
            { ar: 'البيينييه', en: 'Beignets', note: 'معجنات مقلية شائعة جدًا' },
            { ar: 'البروشيت', en: 'Brochettes', note: 'لحم مشوي على أسياخ' },
        ],
        landmarks: [
            { ar: 'النظام البيئي والمنظر الثقافي الأثري في لوبي-أوكاندا', year: 2007 },
            { ar: 'منتزه إيفيندو الوطني', year: 2021 },
        ],
        dishSources: [
            { label: 'Wikipedia: Gabonese cuisine', href: W + 'Gabonese_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Gabon', href: W + 'List_of_World_Heritage_Sites_in_Gabon' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/ga' },
        ],
    },
    TCD: {
        dishes: [
            { ar: 'الدرابة', en: 'Daraba', note: 'طبق تقليدي من البامية والطماطم والبطاطا الحلوة والخضار الورقية وزبدة الفول السوداني' },
            { ar: 'العيش', en: 'Esh', note: 'دقيق دخن مسلوق يقدم مع صلصة الملاح، شائع عند العرب في الشمال' },
            { ar: 'الكيسّر', en: 'Kisser', note: 'كريب من العجين المخمّر' },
            { ar: 'الجاريه دو بوف', en: 'Jarret de boeuf', note: 'يخنة لحم بقر مع الخضار' },
            { ar: 'البوييّ', en: 'La bouillie', note: 'عصيدة فطور ساخنة من الأرز أو القمح مع الحليب وزبدة الفول السوداني والدقيق' },
        ],
        landmarks: [
            { ar: 'بحيرات أونيانغا', year: 2012 },
            { ar: 'كتلة إننيدي: منظر طبيعي وثقافي', year: 2016 },
        ],
        dishSources: [
            { label: 'Wikipedia: Chadian cuisine', href: W + 'Chadian_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Chad', href: W + 'List_of_World_Heritage_Sites_in_Chad' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/td' },
        ],
    },
    ZAF: {
        dishes: [
            { ar: 'البرّاي', en: 'Braai', note: 'مناسبة اجتماعية يجتمع فيها الناس لشواء اللحم على نار مفتوحة، وهي تقليد واسع الانتشار' },
            { ar: 'الباب إن فليس', en: 'Pap en vleis', note: 'عصيدة ذرة (باب) مع لحم مشوي، وجبة شائعة في عطلات نهاية الأسبوع' },
            { ar: 'البيلتونغ', en: 'Biltong', note: 'لحم مجفف بالهواء ومتبّل، وجبة خفيفة شائعة' },
            { ar: 'البوتجيكوس', en: 'Potjiekos', note: 'يخنة تطهى في الهواء الطلق في قدر حديدي مستدير بثلاث أرجل' },
            { ar: 'الفيتكوك', en: 'Vetkoek', note: 'عجينة مقلية؛ يذكر مصدر آخر أنها معجنات بحشو لحم مفروم أصلها جنوب أفريقيا' },
        ],
        landmarks: [
            { ar: 'مواقع أحافير الإنسان القديم في جنوب أفريقيا', year: 1999 },
            { ar: 'جزيرة روبن', year: 1999 },
            { ar: 'منتزه إيسيمانغاليسو للأراضي الرطبة – منتزه مابوتو الوطني (مشترك مع موزمبيق)', year: 1999 },
            { ar: 'منتزه مالوتي-دراكنزبرغ (مشترك مع ليسوتو)', year: 2000 },
            { ar: 'منظر مابونغوبوي الثقافي', year: 2003 },
            { ar: 'المناطق المحمية في إقليم كيب النباتي', year: 2004 },
            { ar: 'قبة فريدفورت', year: 2005 },
            { ar: 'منظر ريختيرسفلد الثقافي والنباتي', year: 2007 },
            { ar: 'منظر ǂخوماني الثقافي', year: 2017 },
            { ar: 'جبال بيربيرتون ماخونوا', year: 2018 },
            { ar: 'مواقع إرث نيلسون مانديلا: حقوق الإنسان والتحرر والمصالحة', year: 2024 },
            { ar: 'نشأة السلوك البشري الحديث: مواقع الاستيطان في العصر البليستوسيني في جنوب أفريقيا', year: 2024 },
        ],
        dishSources: [
            { label: 'Wikipedia: South African cuisine', href: W + 'South_African_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in South Africa', href: W + 'List_of_World_Heritage_Sites_in_South_Africa' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/za' },
        ],
    },
    ZMB: {
        dishes: [
            { ar: 'النشيما', en: 'Nshima', note: 'عصيدة سميكة من دقيق الذرة (ميلي ميل)، غذاء أساسي في زامبيا، تؤكل باليد مع «ريليش» أي صلصة أو يخنة وخضار' },
            { ar: 'إيفيساشي', en: 'Ifisashi', note: 'يخنة من الخضار الورقية والفول السوداني تقدم مع النشيما، وقد يضاف إليها لحم مطبوخ' },
            { ar: 'الكابنتا', en: 'Kapenta', note: 'سردين صغير من بحيرة تنجانيقا أُدخل إلى بحيرات زامبيا؛ يصاد ويجفف أو يطهى طازجًا' },
            { ar: 'تشيبواببا', en: 'Chibwabwa', note: 'أوراق القرع، تُستعمل ريليش مع النشيما' },
        ],
        landmarks: [
            { ar: 'موسي-أوا-تونيا / شلالات فيكتوريا (مشتركة مع زيمبابوي)', year: 1989 },
        ],
        dishSources: [
            { label: 'Wikipedia: Zambian cuisine', href: W + 'Zambian_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Zambia', href: W + 'List_of_World_Heritage_Sites_in_Zambia' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/zm' },
        ],
    },
    MOZ: {
        dishes: [
            { ar: 'ماتابا', en: 'Matapa', note: 'يخنة أوراق الكسافا مع الفول السوداني المطحون والبصل والطماطم وفلفل أحمر، وأحيانًا مأكولات بحرية كالروبيان، وتقدم عادةً فوق الأرز' },
            { ar: 'الشيما', en: 'Xima', note: 'عصيدة سميكة من دقيق الذرة، غذاء أساسي لكثير من الموزمبيقيين' },
            { ar: 'البيري بيري', en: 'Piri-piri sauce', note: 'صلصة من الزيت والثوم والليمون وفلفل بيري بيري' },
            { ar: 'الكاري', en: 'Curry', note: 'تذكر ويكيبيديا أنه يُعد من الأطباق الوطنية لكنه غير محدد بدقة: روبيان أو سمك أو لحم أو خضار في صلصة لا تحتوي بالضرورة على مسحوق الكاري' },
        ],
        landmarks: [
            { ar: 'جزيرة موزمبيق', year: 1991 },
            { ar: 'منتزه إيسيمانغاليسو للأراضي الرطبة – منتزه مابوتو الوطني (مشترك مع جنوب أفريقيا)', year: 2025 },
        ],
        dishSources: [
            { label: 'Wikipedia: Mozambican cuisine', href: W + 'Mozambican_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Mozambique', href: W + 'List_of_World_Heritage_Sites_in_Mozambique' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/mz' },
        ],
    },
    BWA: {
        dishes: [
            { ar: 'السيسوا', en: 'Seswaa', note: 'لحم بقر مدقوق يعد في المناسبات الخاصة، يطبخه الرجال عادةً في قدر حديدي بثلاث أرجل حتى ينضج بالملح والزيت فقط' },
            { ar: 'البوغوبي', en: 'Bogobe', note: 'عصيدة من حبوب مثل الذرة الرفيعة؛ طعام تسواني تقليدي' },
            { ar: 'الماغوينيا', en: 'Magwinya', note: 'معجنات مقلية من الأطعمة التسوانية الشائعة' },
            { ar: 'دود الموبان', en: 'Mophane worms', note: 'يرتبط بالمطبخ التسواني وتذكر ويكيبيديا أنه من أطعمة بوتسوانا' },
        ],
        landmarks: [
            { ar: 'تسوديلو', year: 2001 },
            { ar: 'دلتا أوكافانغو', year: 2014 },
        ],
        dishSources: [
            { label: 'Wikipedia: Botswana cuisine', href: W + 'Botswana_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Botswana', href: W + 'List_of_World_Heritage_Sites_in_Botswana' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/bw' },
        ],
    },
    MDG: {
        dishes: [
            { ar: 'الرومازافا', en: 'Romazava', note: 'مرق يوصف بأنه الطبق الوطني، يصنع في أبسط صوره من لحم البقر مع أوراق الأنامالاو أو الأنانتسونغا أو الأنامامي، وتضاف إليه الطماطم والبصل والزنجبيل' },
            { ar: 'الفاري (الأرز)', en: 'Vary', note: 'الأرز الغذاء الأساسي، ويقدم مع «لاووكا» أي طبق مرافق بصلصة؛ وقد يُطبخ بماء أكثر ليصير عصيدة' },
            { ar: 'كوبا أكوندرو', en: 'Koba akondro', note: 'حلوى من عجين الفول السوداني المطحون والموز المهروس والعسل ودقيق الذرة تُلف في أوراق الموز وتُسلق أو تُبخّر' },
        ],
        landmarks: [
            { ar: 'غابات أندريفانا الجافة', year: 1990 },
            { ar: 'تل أمبوهيمانغا الملكي', year: 2001 },
            { ar: 'الغابات المطيرة في أتسيناناي', year: 2007 },
        ],
        dishSources: [
            { label: 'Wikipedia: Malagasy cuisine', href: W + 'Malagasy_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Madagascar', href: W + 'List_of_World_Heritage_Sites_in_Madagascar' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/mg' },
        ],
    },
    SOM: {
        dishes: [
            { ar: 'اللحوح / الكنجيرو', en: 'Laxoox / Canjeero', note: 'خبز يشبه الفطيرة، وهو الطبق الرئيسي في الفطور، يؤكل مع العسل والسمن أو زيت الزيتون أو السمسم ومع الشاي' },
            { ar: 'الإسكوكاريس', en: 'Iskukaris', note: 'قدر ساخن من الأرز والخضار واللحم، يوصف بأنه غذاء وطني أساسي، ويقدم عادة مع موزة جانبية' },
            { ar: 'السنبوسة', en: 'Sambuus', note: 'نسخة صومالية من السمبوسة المثلثة، تؤكل في الإفطار الرمضاني وتقدم غالبًا مع «بُر»' },
            { ar: 'الحلوى (الحلوا)', en: 'Xalwo', note: 'حلوى تقدم في الأعياد وحفلات الزفاف، تصنع من السكر والنشا والهيل وجوزة الطيب' },
            { ar: 'الباستا (المكرونة)', en: 'Baasto', note: 'دخلت المطبخ في الفترة الاستعمارية الإيطالية، وتقدم أحيانًا مع الأرز في طبق يسمى «الفيدرالية»' },
        ],
        landmarks: [],
        dishSources: [
            { label: 'Wikipedia: Somali cuisine', href: W + 'Somali_cuisine' },
        ],
        landmarkSources: [{ label: 'UNESCO: صفحة الصومال لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/so' }],
    },
    ERI: {
        dishes: [
            { ar: 'الإنجيرا مع الصبحي', en: 'Injera with tsebhi', note: 'الطبق التقليدي الرئيسي: يخنات (صبحي) تقدم مع الإنجيرا، وهي خبز من التيف أو القمح أو الذرة الرفيعة' },
            { ar: 'الزيغني', en: 'Zigni', note: 'يخنة حارة من لحم الضأن أو البقر مع البربري' },
            { ar: 'الشيرو', en: 'Shiro', note: 'يخنة من دقيق الحمص والبصل والطماطم' },
            { ar: 'كيتشا فتفت', en: 'Kitcha fit-fit', note: 'خبز مقطع يقلب بالسمن والتوابل، من أطباق الفطور، ويقدم مع الزبادي والبربري' },
            { ar: 'الجعات', en: 'Ga’at', note: 'عصيدة من الدقيق والماء، في وسطها تجويف من السمن والبربري ويحيط بها الزبادي' },
        ],
        landmarks: [
            { ar: 'أسمرة: مدينة أفريقية حداثية', year: 2017 },
        ],
        dishSources: [
            { label: 'Wikipedia: Eritrean cuisine', href: W + 'Eritrean_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Eritrea', href: W + 'List_of_World_Heritage_Sites_in_Eritrea' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/er' },
        ],
    },
    AGO: {
        dishes: [
            { ar: 'الفونجي', en: 'Funge', note: 'عصيدة من دقيق الكسافا، طبق أساسي يؤكل مع السمك أو لحم الخنزير أو الدجاج أو الفاصولياء' },
            { ar: 'مومبا دي غالينا', en: 'Moamba de galinha', note: 'دجاج بمعجون النخيل والبامية والثوم وزيت النخيل، مع الأرز والفونجي؛ اعتُبر هو والفونجي طبقًا وطنيًا' },
            { ar: 'الكالولو', en: 'Calulu', note: 'سمك مجفف مع خضار كالبصل والطماطم والبامية والبطاطا الحلوة وزيت النخيل' },
            { ar: 'الموفيتي', en: 'Mufete', note: 'سمك مشوي مع الموز الجنة والبطاطا الحلوة والكسافا' },
            { ar: 'الدجاج المشوي بالبيري بيري', en: 'Frango piri-piri', note: 'دجاج مشوي بتتبيلة فلفل حار؛ تذكر الصفحة أنه من أنغولا وموزمبيق' },
        ],
        landmarks: [
            { ar: 'مبانزا كونغو: آثار عاصمة مملكة الكونغو السابقة', year: 2017 },
        ],
        dishSources: [
            { label: 'Wikipedia: Angolan cuisine', href: W + 'Angolan_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Angola', href: W + 'List_of_World_Heritage_Sites_in_Angola' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/ao' },
        ],
    },
    MUS: {
        dishes: [
            { ar: 'الأرز', en: 'Rice', note: 'الغذاء الأساسي، يؤكل مقليًا أو مسلوقًا أو ضمن أطباق الخضار واللحم والمأكولات البحرية' },
            { ar: 'البرياني', en: 'Briani', note: 'من الأطباق الرئيسية الشائعة؛ ويجمع المطبخ الموريشيوسي بين التأثيرات الهندية والكريولية والصينية والفرنسية' },
            { ar: 'غاتو بيمون', en: 'Gato piment', note: 'فطائر حارة من البازلاء المجروشة مع الفلفل، وجبة خفيفة' },
            { ar: 'المرفيّ (مرفييس)', en: 'Merveilles', note: 'طعام شوارع يؤكل مع الساتيني (نوع من الصلصات الحارة) أو مازافارو' },
            { ar: 'نابوليتين', en: 'Napolitaine', note: 'بسكويتان بينهما مربى ومغطاة بالسكر، أصلها من موريشيوس رغم اسمها الفرنسي' },
        ],
        landmarks: [
            { ar: 'أبرافاسي غات', year: 2006 },
            { ar: 'منظر لو مورن الثقافي', year: 2008 },
        ],
        dishSources: [
            { label: 'Wikipedia: Mauritian cuisine', href: W + 'Mauritian_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Mauritius', href: W + 'List_of_World_Heritage_Sites_in_Mauritius' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/mu' },
        ],
    },
    SYC: {
        dishes: [
            { ar: 'الكاري (كاري)', en: 'Kari', note: 'أسلوب شائع في الطهي؛ من أطباقه التقليدية كاري السمك أو الأخطبوط وكاري جوز الهند' },
            { ar: 'لادوب', en: 'Ladob', note: 'يؤكل طبقًا مالحًا أو حلوى، وتتكون الحلوى عادة من الموز الجنة والبطاطا الحلوة مسلوقة بحليب جوز الهند والسكر' },
            { ar: 'ساتيني ريكان', en: 'Satini reken', note: 'سمك القرش المسلوق والمهروس، يطبخ مع عصير البيلمبي والليمون والبصل والتوابل' },
            { ar: 'بويون بريد', en: 'Bouyon bred', note: 'شوربة سمك مع الخضروات، قريبة من البوياباس الفرنسية' },
            { ar: 'كات كات بانان', en: 'Kat-kat banane', note: 'موز أخضر وسمك مطبوخان بحليب جوز الهند' },
        ],
        landmarks: [
            { ar: 'جزيرة ألدابرا المرجانية', year: 1982 },
            { ar: 'محمية فاليه دي ماي الطبيعية', year: 1983 },
        ],
        dishSources: [
            { label: 'Wikipedia: Seychellois cuisine', href: W + 'Seychellois_cuisine' },
        ],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Seychelles', href: W + 'List_of_World_Heritage_Sites_in_Seychelles' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/sc' },
        ],
    },
    NER: {
        dishes: [
            { ar: 'أرز جولوف', en: 'Jollof rice', note: 'أرز يُطهى في صلصة طماطم متبلة؛ من أشهر أطباق النيجر' },
            { ar: 'الدامبو', en: 'Dambou', note: 'طبق من الحبوب وأوراق المورينجا، وتُستخدم أوراقها كثيرًا في السلطات' },
            { ar: 'عصيدة الدخن', en: 'Millet porridge', note: 'الدخن مع الأرز أكثر النشويات شيوعًا، والكسكس يُحفظ للمناسبات الخاصة' },
            { ar: 'حساء جوز النخيل', en: 'Palm nut soup', note: 'حساء من ثمار نخيل الزيت، وتقدم الوجبات عادة بنشا مع صلصة أو يخنة' },
            { ar: 'البينييه', en: 'Beignets', note: 'فطائر مقلية من الوجبات الخفيفة الشائعة، مثلها فطائر القمح والعصيدة' },
        ],
        landmarks: [
            { ar: 'محميات آير وتينيري الطبيعية', year: 1991 },
            { ar: 'مجمع دبليو-آرلي-بنجاري (مشترك مع بوركينا فاسو وبنين)', year: 1996 },
            { ar: 'المركز التاريخي لأغاديز', year: 2013 },
        ],
        dishSources: [{ label: 'Wikipedia: Cuisine of Niger', href: W + 'Cuisine_of_Niger' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Niger', href: W + 'List_of_World_Heritage_Sites_in_Niger' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/ne' },
        ],
    },
    NAM: {
        dishes: [
            { ar: 'الفيتكوك', en: 'Vetkoek', note: 'خبز من العجين المقلي، تقليدي في ناميبيا' },
            { ar: 'أوشيكوندو', en: 'Oshikundu', note: 'مشروب من الدخن المخمّر' },
            { ar: 'لحم الطرائد المشوي', en: 'Grilled game', note: 'مثل التمساح والكودو والأوريكس، من مطبخ السكان الأصليين' },
            { ar: 'شنيتزل فيينا', en: 'Wiener schnitzel', note: 'مثال على مطبخ المستوطنين الألمان الذي ما زال تأثيره قويًا' },
            { ar: 'البراي', en: 'Braai', note: 'شواء اللحم على الطريقة المحلية، مثل ضلوع الضأن' },
        ],
        landmarks: [
            { ar: 'تويفليفونتين', year: 2007 },
            { ar: 'بحر ناميب الرملي', year: 2013 },
        ],
        dishSources: [{ label: 'Wikipedia: Namibian cuisine', href: W + 'Namibian_cuisine' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Namibia', href: W + 'List_of_World_Heritage_Sites_in_Namibia' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/na' },
        ],
    },
    ZWE: {
        dishes: [
            { ar: 'السادزا', en: 'Sadza', note: 'عجينة سميكة من دقيق الذرة تؤكل غداءً وعشاءً مع المرق والخضار والفاصوليا واللحم أو الحليب الرائب أو سردين كابنتا المجفف' },
            { ar: 'البوتا', en: 'Bota', note: 'عصيدة أرق تُنكّه بزبدة الفول السوداني أو الحليب أو الزبدة أو المربى، وتؤكل عادة فطورًا' },
            { ar: 'الموتاكورا', en: 'Mutakura', note: 'طبق تقليدي من الفول السوداني والذرة المسلوقة المجففة واللوبيا سوداء العين وفول البامبارا' },
            { ar: 'البيلتونغ', en: 'Biltong', note: 'لحم مجفف متبل يُجفف في الظل، من الوصفات الأفريكانية الشائعة' },
            { ar: 'الأرز بزبدة الفول السوداني', en: 'Rice with peanut butter', note: 'طبق محلي مفضل يؤكل مع مرق سميك وخضار ولحم' },
        ],
        landmarks: [
            { ar: 'منتزه مانا بولس الوطني ومنطقتا سابي وتشيووري للسفاري', year: 1984 },
            { ar: 'الأثر الوطني لزيمبابوي العظيم', year: 1986 },
            { ar: 'أطلال خامي', year: 1986 },
            { ar: 'موسي أوا تونيا / شلالات فيكتوريا (مشتركة مع زامبيا)', year: 1989 },
            { ar: 'تلال ماتوبو', year: 2003 },
        ],
        dishSources: [{ label: 'Wikipedia: Zimbabwe (قسم المطبخ؛ لا توجد صفحة مستقلة للمطبخ الزيمبابوي)', href: W + 'Zimbabwe#Cuisine' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Zimbabwe', href: W + 'List_of_World_Heritage_Sites_in_Zimbabwe' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/zw' },
        ],
    },
    CMR: {
        dishes: [
            { ar: 'الندولي', en: 'Ndolé', note: 'يخنة حارة بأوراق البيترليف واللحم والجمبري وقشور الخنزير ومعجون الفول السوداني' },
            { ar: 'الإيرو', en: 'Eru', note: 'حساء أوراق الإيرو المبشورة مع زيت النخيل والقشريات والسمك المدخن، يؤكل مع فوفو الماء؛ طبق شعب مانيو في الجنوب الغربي' },
            { ar: 'فوفو الذرة مع نجاما نجاما', en: 'Fufu corn and njama njama', note: 'فوفو ذرة مع أوراق نبات العنب الثعلب الأسود' },
            { ar: 'السويا', en: 'Soya (brochettes)', note: 'أسياخ مشوية من الدجاج أو البقر أو الماعز' },
            { ar: 'الكوكي', en: 'Koki', note: 'طبق أساسه اللوبيا سوداء العين وزيت النخيل الأحمر' },
        ],
        landmarks: [
            { ar: 'محمية دجا الحيوانية', year: 1987 },
            { ar: 'سانغا الثلاثية (مشتركة مع جمهورية أفريقيا الوسطى وجمهورية الكونغو)', year: 2012 },
            { ar: 'المشهد الثقافي ديي-غيد-بيي في جبال ماندارا', year: 2025 },
        ],
        dishSources: [{ label: 'Wikipedia: Cameroonian cuisine', href: W + 'Cameroonian_cuisine' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Cameroon', href: W + 'List_of_World_Heritage_Sites_in_Cameroon' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/cm' },
        ],
    },
    GIN: {
        dishes: [
            { ar: 'الفو فو', en: 'Fou fou (tôreuy)', note: 'عجينة مالحة تُغطى بصلصة البامية' },
            { ar: 'الكونكوي', en: 'Konkoé', note: 'يخنة سمك السلور المدخن مع الخضار' },
            { ar: 'الأتييكيه', en: 'Attieke', note: 'طبق مع صلصة السمك أو البلطي يعلوه الخيار والطماطم' },
            { ar: 'الفونيو', en: 'Fonio', note: 'حبوب حيوية في المناطق الريفية وخاصة جبال فوتا جالون؛ تنتج غينيا أكثر من 75٪ من الإنتاج العالمي (2019)' },
            { ar: 'البيساب', en: 'Bissap', note: 'مشروب الكركديه البنفسجي، ويُضاف إليه النعناع أحيانًا' },
        ],
        landmarks: [
            { ar: 'محمية جبل نيمبا الطبيعية الصارمة (مشتركة مع ساحل العاج)', year: 1981 },
        ],
        dishSources: [{ label: 'Wikipedia: Guinean cuisine', href: W + 'Guinean_cuisine' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Guinea', href: W + 'List_of_World_Heritage_Sites_in_Guinea' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/gn' },
        ],
    },
    BDI: {
        dishes: [
            { ar: 'الأوغالي', en: 'Ugali', note: 'عصيدة من دقيق الذرة أو الكسافا' },
            { ar: 'الإبيهاراجي', en: 'Ibiharage', note: 'فاصوليا مقلية؛ الفاصوليا عماد المطبخ البوروندي' },
            { ar: 'الماهاراجوي', en: 'Maharagwe', note: 'حساء فاصوليا، والحساء شائع في المطبخ البوروندي' },
            { ar: 'الفاصوليا مع الموز', en: 'Beans and bananas', note: 'طبق يجمع الفاصوليا والموز، والموز من أبرز فواكه البلاد' },
            { ar: 'ماتورا وماهو', en: 'Matura and mahu', note: 'نوع من النقانق' },
        ],
        landmarks: [],
        dishSources: [{ label: 'Wikipedia: Burundian cuisine', href: W + 'Burundian_cuisine' }],
        landmarkSources: [{ label: 'UNESCO: صفحة بوروندي لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/bi' }],
    },
    CAF: {
        dishes: [
            { ar: 'الجوزو', en: 'Gozo', note: 'عجينة من دقيق الكسافا' },
            { ar: 'كاندا تي نيما', en: 'Kanda ti nyma', note: 'كرات لحم بقر متبلة حارة' },
            { ar: 'موامبا دي جالينيا', en: 'Muamba de galinha', note: 'دجاج مع البامية وزيت النخيل' },
            { ar: 'الموامبا', en: 'Muamba', note: 'يخنة من ثمار نخيل الزيت المهروسة' },
            { ar: 'الماكارا', en: 'Makara', note: 'خبز مقلي تبيعه الأكشاك على جانب الطريق مع المخبوزات واللحم المشوي' },
        ],
        landmarks: [
            { ar: 'منتزه مانوفو-غاوندا سان فلوريس الوطني', year: 1988 },
            { ar: 'سانغا الثلاثية (مشتركة مع الكاميرون وجمهورية الكونغو)', year: 2012 },
        ],
        dishSources: [{ label: 'Wikipedia: Central African cuisine', href: W + 'Central_African_cuisine' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in the Central African Republic', href: W + 'List_of_World_Heritage_Sites_in_the_Central_African_Republic' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/cf' },
        ],
    },
    COM: {
        dishes: [
            { ar: 'روتي يا هوما بامبا', en: 'Roti ya houma pampa', note: 'سمك القد المجفف المملح يُنقع ويُطهى ببطء في صلصة البصل والطماطم' },
            { ar: 'المتسولولا', en: "M'tsolola", note: 'سمك متماسك اللحم كسمك أبو سيف يُطهى مع موز الجنة والسبانخ أو أوراق الكسافا في حليب جوز الهند' },
            { ar: 'لانغوست à la vanille', en: 'Langouste à la vanille', note: 'كركند صغير في صلصة الفانيليا؛ طبق متأثر بفرنسا اشتهر خاصة في مايوت' },
            { ar: 'المشاكيكي', en: 'Mshakiki', note: 'لحم بقر متبل مشوي على أسياخ، يشبه الميشكاكي في كينيا وتنزانيا' },
            { ar: 'أكوهو سي فوانيو', en: 'Akoho sy voanio', note: 'دجاج مطهو في كريمة جوز الهند؛ أصله من مدغشقر بحسب الصفحة' },
        ],
        landmarks: [{ ar: 'المدن القديمة لسلطنات جزر القمر التاريخية', year: 2026 }],
        dishSources: [{ label: 'Wikipedia: Comorian cuisine', href: W + 'Comorian_cuisine' }],
        landmarkSources: [{ label: 'UNESCO: The Medinas of the Historic Sultanates of the Comoros', href: 'https://whc.unesco.org/en/list/1768/' }],
    },
    DJI: {
        dishes: [
            { ar: 'الفح فح (الشوربة الجيبوتية)', en: 'Fah-fah (soupe djiboutienne)', note: 'شوربة لحم بقر مسلوق حارة' },
            { ar: 'ييتاكلت وات', en: 'Yetakelt wet', note: 'يخنة خضار مشكلة حارة' },
            { ar: 'اللحوح', en: 'Lahoh', note: 'خبز إفطار يشبه الرقاق، أصغر وأرق من الإنجيرا الإثيوبية، يؤكل مع العسل والسمن والشاي' },
            { ar: 'السمك اليمني المشوي', en: 'Grilled Yemeni fish', note: 'سمك يُفتح نصفين ويُطهى غالبًا في أفران على طريقة التندوري' },
            { ar: 'الحلوى (شالوو)', en: 'Xalwo (halva)', note: 'حلوى المناسبات كالأعياد والأعراس، من السكر ونشا الذرة والهيل وجوزة الطيب والسمن' },
        ],
        landmarks: [],
        dishSources: [{ label: 'Wikipedia: Djiboutian cuisine', href: W + 'Djiboutian_cuisine' }],
        landmarkSources: [{ label: 'UNESCO: صفحة جيبوتي لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/dj' }],
    },
    GNB: {
        dishes: [
            { ar: 'كالدو دي مانكارا', en: 'Caldo de mancarra', note: 'يخنة فول سوداني تقليدية تُعد غالبًا بالدجاج وتقدم مع الأرز' },
            { ar: 'أرز مع لحم الماعز', en: 'Arroz de cabra', note: 'طبق أرز يُعد بلحم الماعز' },
            { ar: 'كافرييلا دي فرانجو', en: 'Cafriela de frango', note: 'دجاج مشوي أو مطهو متبل بالليمون والثوم والتوابل' },
            { ar: 'الجامبو', en: 'Djambo', note: 'يخنة أوراق البطاطا الحلوة مع الفول السوداني ولحم البقر أو الدجاج' },
            { ar: 'السيغا', en: 'Sigá', note: 'يخنة بزيت النخيل والبامية مع لحم أو سمك، تقدم عادة مع الأرز الأبيض' },
        ],
        landmarks: [{ ar: 'النظم البيئية الساحلية والبحرية لأرخبيل بيجاغوس، أوماتي مينيو', year: 2025 }],
        dishSources: [{ label: 'Wikipedia: Bissau-Guinean cuisine', href: W + 'Bissau-Guinean_cuisine' }],
        landmarkSources: [{ label: 'UNESCO: Coastal and Marine Ecosystems of the Bijagós Archipelago – Omatí Minhô', href: 'https://whc.unesco.org/en/list/1431/' }],
    },
    LSO: {
        dishes: [
            { ar: 'البابا', en: 'Papa', note: 'طبق من الذرة، من الأطباق الأساسية مع الموتوهو' },
            { ar: 'الموتوهو', en: 'Motoho', note: 'عصيدة الذرة الرفيعة المخمّرة' },
            { ar: 'الليخوبي', en: 'Likhobe', note: 'يخنة فاصوليا وتوت وذرة رفيعة' },
            { ar: 'يخنة ذيل الثور', en: 'Oxtail stew', note: 'من الأطباق التقليدية، وتوجد أيضًا الكاري والكباب' },
            { ar: 'سلطة الشمندر والجزر', en: 'Beetroot and carrot salads', note: 'طبق جانبي شائع، والصلصات في المطبخ الباسوتي أقل حرارة من غيره' },
        ],
        landmarks: [
            { ar: 'منتزه مالوتي-دراكنزبرغ (مشترك مع جنوب أفريقيا؛ الأصل مسجل سنة 2000، وأُضيف جزء ليسوتو سنة 2013)', year: 2013 },
        ],
        dishSources: [{ label: 'Wikipedia: Cuisine of Lesotho', href: W + 'Cuisine_of_Lesotho' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Lesotho', href: W + 'List_of_World_Heritage_Sites_in_Lesotho' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/ls' },
        ],
    },
    STP: {
        dishes: [
            { ar: 'الكالولو', en: 'Calulu', note: 'طبق تقليدي من الهامور أو السمك المدخن مع الروبيان والطماطم والبامية والباذنجان والبصل والتوابل؛ يستغرق إعداده التقليدي نحو خمس ساعات' },
            { ar: 'الكاتشوبا', en: 'Cachupa', note: 'طبق من الفاصوليا الخضراء والفول العريض والذرة' },
            { ar: 'الدجاج بصلصة القهوة', en: 'Chicken with coffee sauce', note: 'دجاج مع القهوة والنبيذ الأبيض والكريمة والثوم وحبوب البن والتوابل' },
            { ar: 'لحم الخنزير المسلوق', en: 'Boiled pork', note: 'يُعد بالطماطم والسبانخ والبصل والثوم والتوابل' },
            { ar: 'السمك الطائر', en: 'Flying fish', note: 'يؤكل مطهوًّا ومجففًا' },
        ],
        landmarks: [{ ar: 'مزارع الروسا في ساو تومي وبرينسيبي: النظام الزراعي الاستعماري والهجرة القسرية', year: 2026 }],
        dishSources: [{ label: 'Wikipedia: Santomean cuisine', href: W + 'Santomean_cuisine' }],
        landmarkSources: [{ label: 'UNESCO: The Roças of Sao Tome and Principe', href: 'https://whc.unesco.org/en/list/1750/' }],
    },
    LBR: {
        dishes: [
            { ar: 'الفوفو والدامبوي', en: 'Fufu and dumboy', note: 'الكسافا تُدق إلى أطباق نشوية: الفوفو من الكسافا المجففة والدامبوي من المسلوقة' },
            { ar: 'جلي-غبار', en: 'Glea-gbar (GB)', note: 'طبق كسافا مدقوقة من الشمال الشرقي يقدم عادة مع شوربة لحوم مشكلة حارة' },
            { ar: 'اليخنات الحارة', en: 'Heavy stews', note: 'يخنات متبلة بفلفل الهابانيرو وفلفل سكوتش بونيه تؤكل مع الفوفو' },
            { ar: 'أوراق البطاطا الحلوة', en: 'Potato greens', note: 'تُزرع وتؤكل على نطاق واسع' },
            { ar: 'أرز جولوف', en: 'Jollof rice', note: 'من طرق إعداد الأرز، وهو عماد الغذاء في ليبيريا' },
        ],
        landmarks: [],
        dishSources: [{ label: 'Wikipedia: Liberian cuisine', href: W + 'Liberian_cuisine' }],
        landmarkSources: [{ label: 'UNESCO: صفحة ليبيريا لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/lr' }],
    },
    MWI: {
        dishes: [
            { ar: 'النسيما', en: 'Nsima', note: 'طبق أساسي من الذرة المطحونة يقدم مع أطباق جانبية من اللحم والفاصوليا والخضار، غداءً وعشاءً' },
            { ar: 'الكاتشومباري', en: 'Kachumbari', note: 'سلطة طماطم وبصل' },
            { ar: 'الثوبوا', en: 'Thobwa', note: 'مشروب مخمّر من الذرة البيضاء والدخن أو الذرة الرفيعة' },
            { ar: 'الكوندولي', en: 'Kondowole', note: 'طبق لزج من دقيق الكسافا والماء من شمال البلاد، يؤكل عادة مع السمك' },
            { ar: 'النتوتشي', en: 'Nthochi', note: 'خبز الموز' },
        ],
        landmarks: [
            { ar: 'منتزه بحيرة مالاوي الوطني', year: 1984 },
            { ar: 'منطقة الفن الصخري في تشونغوني', year: 2006 },
            { ar: 'المشهد الثقافي لجبل مولانجي', year: 2025 },
        ],
        dishSources: [{ label: 'Wikipedia: Malawian cuisine', href: W + 'Malawian_cuisine' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Malawi', href: W + 'List_of_World_Heritage_Sites_in_Malawi' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/mw' },
        ],
    },
    SLE: {
        dishes: [
            { ar: 'فوفو الكسافا', en: 'Fufu', note: 'الكسافا تُدق لصنع الفوفو، والأرز أهم غذاء في البلاد' },
            { ar: 'يخنة أوراق الكسافا', en: 'Cassava leaves', note: 'يخنة خضراء من أوراق الكسافا، مكون مهم في المطبخ السيراليوني' },
            { ar: 'يخنة الفول السوداني', en: 'Groundnut stew', note: 'تشمل غالبًا الدجاج والخضار وتقدم وجبة كبيرة للعائلة' },
            { ar: 'صلصة البالافر', en: 'Palaver sauce', note: 'يخنة زيت النخيل الأحمر مع البصل والفلفل والسمك أو اللحم والخضار، ويمكن استخدام زيت جوز الهند بدلًا منه' },
            { ar: 'الأتشيكي', en: 'Acheke', note: 'من النشويات الشائعة مع الغاري' },
        ],
        landmarks: [
            { ar: 'مجمع غولا-تيواي', year: 2025 },
        ],
        dishSources: [{ label: 'Wikipedia: Sierra Leonean cuisine', href: W + 'Sierra_Leonean_cuisine' }],
        landmarkSources: [
            { label: 'Wikipedia: List of World Heritage Sites in Sierra Leone', href: W + 'List_of_World_Heritage_Sites_in_Sierra_Leone' },
            { label: 'UNESCO: صفحة الدولة لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/sl' },
        ],
    },
    GNQ: {
        dishes: [
            { ar: 'شوربة السمك بالفول السوداني', en: 'Sopa de pescado con cacahuete', note: 'شوربة فول سوداني مع السمك والبصل والطماطم' },
            { ar: 'البامبوتشا', en: 'Bambucha', note: 'يخنة أوراق الكسافا الطرية المهروسة مع التوابل وعصارة نوى النخيل، تقدم عادة مع موز الجنة أو الكسافا المسلوقة أو المقلية' },
            { ar: 'الدجاج بصلصة الفول السوداني', en: 'Chicken in peanut sauce', note: 'من الأطباق المذكورة في الصفحة' },
            { ar: 'شوربة الفلفل بموز الجنة', en: 'Plantain peppersoup', note: 'شوربة سمك حارة' },
            { ar: 'الأكوادو', en: 'Akwadu', note: 'حلوى الموز المخبوز بجوز الهند' },
        ],
        landmarks: [],
        dishSources: [{ label: 'Wikipedia: Cuisine of Equatorial Guinea', href: W + 'Cuisine_of_Equatorial_Guinea' }],
        landmarkSources: [{ label: 'UNESCO: صفحة غينيا الاستوائية لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/gq' }],
    },
    SSD: {
        dishes: [
            { ar: 'الكسرة', en: 'Kisra', note: 'رقائق الذرة الرفيعة، الطبق الوطني بحسب الصفحة' },
            { ar: 'العصيدة', en: 'Aseeda', note: 'عصيدة الذرة الرفيعة' },
            { ar: 'الكجيك', en: 'Kajaik', note: 'يخنة السمك' },
            { ar: 'القراصة', en: 'Gurassa', note: 'رقائق مخمّرة' },
            { ar: 'الفول السوداني الحلو', en: 'Ful sudani', note: 'حلوى الفول السوداني' },
        ],
        landmarks: [
            { ar: 'مشهد هجرة بوما-بادينغيلو', year: 2026 },
        ],
        dishSources: [{ label: 'Wikipedia: South Sudanese cuisine', href: W + 'South_Sudanese_cuisine' }],
        landmarkSources: [{ label: 'UNESCO: Boma–Badingilo Migratory Landscape', href: 'https://whc.unesco.org/en/list/1808/' }],
    },
    COG: {
        dishes: [
            { ar: 'الساكا-ساكا (بوندو)', en: 'Saka-saka / Pondu', note: 'أوراق الكسافا المدقوقة مطهوة بزيت النخيل مع السمك المدخن وزبدة الفول السوداني، تؤكل مع موز الجنة أو الفوفو أو الكوانغا؛ تسميها السفارة «الطبق الوطني» ونعرضها هنا مثالًا لا تصنيفًا رسميًا دوليًا' },
            { ar: 'دجاج الموامبي (موساكا)', en: 'Poulet moambe (mossaka)', note: 'دجاج محمر في صلصة سميكة من خلاصة نوى النخيل' },
            { ar: 'المابوكي / الليبوكي بالسمك', en: 'Maboké / Liboke de poisson', note: 'سمك يُطهى ملفوفًا في الأوراق؛ تذكره القنصلية الفخرية ضمن أطباق تقليدية ينصح الزائر بتجربتها، إلى جانب نبيذ النخيل وبيرة الكسافا' },
        ],
        landmarks: [
            { ar: 'سانغا الثلاثية (مشتركة مع الكاميرون وأفريقيا الوسطى)', year: 2012 },
            { ar: 'كتلة أودزالا-كوكوا الحرجية', year: 2023 },
        ],
        dishSources: [
            { label: 'سفارة الكونغو في واشنطن: الشعب والثقافة', href: 'https://www.ambacongo-us.org/en/about-congo/people-culture/people' },
            { label: 'القنصلية الفخرية للكونغو في سلوفاكيا: المأكولات والتسوق', href: 'https://consulate-congo.sk/en/turizmus/gastronomia-a-nakupy/' },
        ],
        landmarkSources: [{ label: 'UNESCO: صفحة الكونغو لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/cg/' }],
    },
    SWZ: {
        dishes: [
            { ar: 'عصيدة الذرة المتفتتة بالإماسي', en: 'Crumbled maize porridge with emasi', note: 'دقيق ذرة يُطهى حتى يتفتت وتتكون قشرة ذهبية على جوانب القدر، ثم يُمزج بالإماسي (اللبن الرائب المحلي)؛ الوصفة 8 في الكتاب' },
            { ar: 'السيتفوبي', en: 'Sitfubi', note: 'عصيدة حليب بدقيق الذرة تُطبخ حتى تتكون قشرة رقيقة في قاع القدر وتقدم ساخنة؛ الوصفة 36 في الكتاب' },
            { ar: 'الأومنغكوشو', en: 'Umngcushu', note: 'الذرة المجروشة (السامب) مع فاصوليا الجوغو ومسحوق الفول السوداني والجزر؛ الوصفة 37 في الكتاب' },
        ],
        landmarks: [],
        dishSources: [{ label: 'IITA ووزارة الزراعة في إسواتيني: وصفات الأطعمة الشائعة الاستهلاك في إسواتيني (2019)', href: 'https://agrinfosystems.gov.sz/assets/uploadsRecipes%20for%20commonly%20consumed%20foods%20in%20Eswatini.pdf' }],
        landmarkSources: [{ label: 'UNESCO: صفحة إسواتيني لدى مركز التراث العالمي', href: 'https://whc.unesco.org/en/statesparties/sz/' }],
        visitorLandmarks: [
            { ar: 'محمية وقرية وشلالات مانتينغا', note: 'محمية تديرها لجنة التراث الوطني في إسواتيني، فيها أكبر شلالات البلاد تدفقًا وقرية ثقافية تعرض تاريخ السوازي وتقاليدهم؛ معلم زائر وليس موقع تراث عالمي', sources: [{ label: 'The Kingdom of Eswatini: Mantenga Reserve, Village & Falls', href: 'https://www.thekingdomofeswatini.com/central-eswatini/mantenga-reserve-village-falls/' }] },
        ],
    },
};

