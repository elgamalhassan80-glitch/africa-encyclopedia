// أطباق ومعالم لكل دولة — دفعة شمال أفريقيا (6 دول، 30 نوفمبر 2026).
// الأطباق من صفحات المطبخ الوطني في ويكيبيديا الإنجليزية (رابط المصدر مع كل بطاقة).
// المعالم هي مواقع التراث العالمي المسجلة للدولة، بالاسم وسنة التسجيل، من صفحات
// «List of World Heritage Sites in <country>» ومقابلها على whc.unesco.org.
// الدول التي لا تظهر هنا لم تُغطَّ بعد؛ لا يعني غيابها غياب الأطباق أو المعالم.
export type NamedRef = { label: string; href: string };
export type TasteEntry = {
    dishes: { ar: string; en: string; note: string }[];
    landmarks: { ar: string; year: number }[];
    dishSources: NamedRef[];
    landmarkSources: NamedRef[];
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
};
