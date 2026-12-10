/* مكتبة أطلس أفريقيا: خرائط وأرشيفات وكتب متخصصة في القارة.
   كل مصدر هنا فُتح وقُرئت صفحته فعليًا قبل إدراجه. الأرقام مأخوذة من صفحات المصادر نفسها. */

export type LibGroup = 'maps' | 'archives' | 'books' | 'general';
export type LibAccess = 'open' | 'view' | 'registration' | 'catalogue' | 'mixed';

export type AtlasLibraryEntry = {
    id: string;
    ar: string;
    en: string;
    group: LibGroup;
    org: string;
    scope: string;
    period?: string;
    lang?: string;
    access: LibAccess;
    accessNote?: string;
    context?: string;
    countries?: string[];
    url: string;
};

export const GROUP_LABEL: Record<LibGroup, { ar: string; intro: string }> = {
    maps: {
        ar: 'الخرائط',
        intro: 'مجموعات خرائط تاريخية متخصصة في أفريقيا أو ذات قسم أفريقي واسع، مع معاينة عالية الدقة.',
    },
    archives: {
        ar: 'الأرشيفات والمخطوطات',
        intro: 'أرشيفات رقمية: وثائق وصور وصحف ومخطوطات، مع تنبيه سياقي على المواد المنتَجة في الحقب الاستعمارية.',
    },
    books: {
        ar: 'الكتب والدوريات',
        intro: 'كتب ودوريات علمية متخصصة في الدراسات الأفريقية: ما يُحمّل مجانًا، وما يُقرأ على الموقع، وما هو فهرس فقط.',
    },
    general: {
        ar: 'مكتبات ومجموعات عامة',
        intro: 'مكتبات كبرى ذات أقسام أفريقية متخصصة تجمع خرائط وكتبًا وصورًا معًا.',
    },
};

export const ACCESS_LABEL: Record<LibAccess, string> = {
    open: 'اطلاع وتحميل مجاني',
    view: 'اطلاع مجاني على الموقع',
    registration: 'تسجيل مجاني',
    catalogue: 'فهرس أو اطلاع جزئي',
    mixed: 'مختلط: جزء مجاني وجزء مقيد',
};

export const atlasLibraryIntro = 'قسم جامع للخرائط والأرشيفات والكتب المتخصصة في أفريقيا. كل مصدر مذكور هنا فُتح ورُوجِع قبل إدراجه، مع بيان المؤسسة والفترة واللغة ونوع الوصول. بعض المصادر يمكن قراءتها مجانًا على الإنترنت، وبعضها فهرس فقط أو مقيّد أو يحتاج طلب اطلاع أو تسجيلًا، ولا يعني ترخيص إعادة الاستخدام أن المادة مفتوحة للقراءة. نتحقق الآن من إمكانية القراءة المجانية لكل مادة على حدة، وما لم يُكتب عليه «تم التحقق» فإمكانية قراءته مجانًا لم تُتحقق بعد، وصفحة المادة هي المرجع.';

export const atlasLibraryNote = '32 مصدرًا موثقًا و116 مادة محددة (خريطة أو كتابًا أو وثيقة برابطها المباشر)، على دفعات حسب الدولة والموضوع والفترة. أي مصدر أو مادة لم يُتحقق من رابطها لا تُدرج.';

/* ---------- مواد محددة: خريطة أو كتاب أو وثيقة برابطها المباشر ---------- */
export type LibItemKind = 'map' | 'book' | 'document' | 'photo' | 'journal' | 'manuscripts';
export const ITEM_KIND_LABEL: Record<LibItemKind, string> = {
    map: 'خريطة', book: 'كتاب', document: 'وثيقة', photo: 'صورة', journal: 'دورية', manuscripts: 'مخطوطات',
};
export type ItemAccess = 'free' | 'catalogue' | 'request' | 'signin' | 'restricted' | 'unverified';
export const ITEM_ACCESS_LABEL: Record<ItemAccess, string> = {
    free: 'قراءة مجانية على الإنترنت (تم التحقق)',
    catalogue: 'فهرس فقط، دون قراءة المادة',
    request: 'بطلب اطلاع أو داخل مقر الأرشيف',
    signin: 'يتطلب تسجيل دخول',
    restricted: 'الوصول مقيّد كليًا أو جزئيًا بحسب سجل الأرشيف',
    unverified: 'إمكانية القراءة المجانية لم يُتحقق منها بعد',
};

export type AtlasLibraryItem = {
    access?: ItemAccess;
    accessChecked?: string;
    accessUrl?: string;
    id: string;
    collectionId: string;
    kind: LibItemKind;
    title: string;
    creator?: string;
    date: string;
    lang?: string;
    rights?: string;
    note?: string;
    url: string;
};

const GALLICA_RIGHTS = 'العمل الأصلي منقضي الحقوق؛ شروط إعادة الاستخدام التجاري مذكورة على صفحة غاليكا.';

export const atlasLibraryItems: AtlasLibraryItem[] = [
    { id: 'gallica-delisle-1772', collectionId: 'gallica', kind: 'map', title: '«خريطة أفريقيا المعدّة لاستخدام الملك» (Carte d’Afrique dressée pour l’usage du Roy)', creator: 'غيوم دي ليل (1675–1726)', date: '1772', lang: 'فرنسية', rights: GALLICA_RIGHTS, url: 'https://gallica.bnf.fr/ark:/12148/btv1b8469159g' },
    { id: 'gallica-sanson-1669', collectionId: 'gallica', kind: 'map', title: 'خريطة «أفريقيا» لنيكولا سانسون، صحّحها ابنه', creator: 'نيكولا سانسون', date: '1669', lang: 'فرنسية', rights: GALLICA_RIGHTS, url: 'https://gallica.bnf.fr/ark:/12148/btv1b85951421' },
    { id: 'gallica-jaillot-1674', collectionId: 'gallica', kind: 'map', title: '«أفريقيا مقسمة بحسب امتداد أجزائها الرئيسية» (L’Afrique divisée...)', creator: 'نيكولا سانسون / هوبير جايو', date: '1674', lang: 'فرنسية', rights: GALLICA_RIGHTS, url: 'https://gallica.bnf.fr/ark:/12148/btv1b53027560m' },
    { id: 'gallica-caillie-1830', collectionId: 'gallica', kind: 'book', title: 'يوميات رحلة إلى تمبكتو وجينيه في وسط أفريقيا، المجلد الأول (Journal d’un voyage à Temboctou)', creator: 'رينيه كاييه', date: '1830', lang: 'فرنسية', rights: GALLICA_RIGHTS, url: 'https://gallica.bnf.fr/ark:/12148/bpt6k1049685' },
    { id: 'gallica-ibn-khaldun-ar', collectionId: 'gallica', kind: 'book', title: 'تاريخ البربر والدول الإسلامية بشمال أفريقيا — النص العربي', creator: 'ابن خلدون؛ نشره دي سلان', date: '1847–1851', lang: 'عربية', rights: GALLICA_RIGHTS, url: 'https://gallica.bnf.fr/ark:/12148/bd6t5772806d' },
    { id: 'gallica-selection', collectionId: 'gallica', kind: 'map', title: 'صفحة مختارات غاليكا: خرائط أفريقيا بالترتيب الزمني', date: 'صفحة منسّقة تُحدَّث', note: 'مدخل منظم لخرائط القارة في المكتبة من الأقدم إلى الأحدث.', url: 'https://gallica.bnf.fr/selections/fr/html/cartes-dafrique-acces-chronologique' },
    { id: 'ia-barth-1857', collectionId: 'internet-archive', kind: 'book', title: 'رحلات واكتشافات في شمال ووسط أفريقيا (Travels and Discoveries in North and Central Africa)، المجلد الأول', creator: 'هاينريش بارث', date: '1857', lang: 'إنجليزية', rights: 'نسخة ممسوحة من مكتبة جامعية؛ العمل منقضي الحقوق.', url: 'https://archive.org/details/travelsdiscoveri01bart' },
    { id: 'ia-livingstone-1857', collectionId: 'internet-archive', kind: 'book', title: 'رحلات تبشيرية وبحوث في جنوب أفريقيا (Missionary Travels and Researches in South Africa)', creator: 'ديفيد ليفينغستون', date: '1857', lang: 'إنجليزية', rights: 'نسخة ممسوحة من مكتبة جامعية؛ العمل منقضي الحقوق.', url: 'https://archive.org/details/missionarytravel01livi' },
    { id: 'ia-leo-1896', collectionId: 'internet-archive', kind: 'book', title: 'تاريخ أفريقيا ووصفها (The History and Description of Africa)، المجلد الأول', creator: 'ليون الأفريقي؛ ترجمة جون بوري (1600) بتحقيق روبرت براون', date: '1896 (جمعية هاكلويت)', lang: 'إنجليزية', rights: 'نسخة ممسوحة من مكتبة جامعية؛ العمل منقضي الحقوق.', url: 'https://archive.org/details/historyanddescr01porygoog' },
    { id: 'ia-ibn-khaldun', collectionId: 'internet-archive', kind: 'book', title: 'تاريخ البربر والدول الإسلامية بشمال أفريقيا (Histoire des Berbères)، المجلد الأول', creator: 'ابن خلدون؛ ترجمة دي سلان', date: 'القرن 19', lang: 'فرنسية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', url: 'https://archive.org/details/histoiredesberbe01ibnk' },
    { id: 'ia-idrisi-1866', collectionId: 'internet-archive', kind: 'book', title: 'وصف أفريقيا وإسبانيا (Description de l’Afrique et de l’Espagne) — نص عربي مع ترجمة فرنسية', creator: 'الإدريسي؛ تحقيق دوزي ودي غويه', date: '1866', lang: 'عربية وفرنسية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', url: 'https://archive.org/details/descriptiondela00goejgoog' },
    { id: 'ia-speke-1863', collectionId: 'internet-archive', kind: 'book', title: 'يوميات اكتشاف منبع النيل (Journal of the Discovery of the Source of the Nile)', creator: 'جون هانينغ سبيك', date: '1863', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', url: 'https://archive.org/details/journalofdiscove00spek' },
    { id: 'ia-stanley-1878', collectionId: 'internet-archive', kind: 'book', title: 'عبر القارة المظلمة (Through the Dark Continent)، المجلد الأول', creator: 'هنري مورتون ستانلي', date: '1878', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', url: 'https://archive.org/details/throughdarkconti1878stan1' },
    { id: 'ia-ibn-battuta', collectionId: 'internet-archive', kind: 'book', title: 'رحلات ابن بطوطة — نص عربي مع ترجمة فرنسية', creator: 'تحقيق دوفريمي وسانجينيتي، الجمعية الآسيوية', date: '1853–1859', lang: 'عربية وفرنسية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', url: 'https://archive.org/details/voyagesdibnbato01sanggoog' },
    { id: 'eap-infa-yattara', collectionId: 'eap', kind: 'manuscripts', title: 'مجموعة مكتبة آل إنفا يتارة الأهلية: نحو 50 مخطوطًا عربيًا من تمبكتو', creator: 'مكتبة أهلية محفوظة في باماكو، مالي', date: '1313–1963', lang: 'عربية وفرنسية', rights: 'الأصول باقية في المكتبة الأهلية؛ النسخ الرقمية للاطلاع على موقع البرنامج.', url: 'https://eap.bl.uk/collection/EAP913-1' },
    { id: 'eap-ethiopia-286', collectionId: 'eap', kind: 'manuscripts', title: 'مجموعة مخطوطات معهد الدراسات الإثيوبية: مخطوطات جعزية وعربية وكتب وصور', creator: 'جامعة أديس أبابا، معهد الدراسات الإثيوبية', date: 'القرن 14 إلى 21', lang: 'جعزية وأمهرية وعربية ولغات أخرى', note: 'نحو 74,562 صورة ممسوحة؛ الاطلاع لأغراض البحث فقط حسب صفحة البرنامج.', url: 'https://eap.bl.uk/collection/EAP286-1' },
    { access: 'free', accessChecked: '2026-11-30', accessUrl: 'https://eap.bl.uk/archive-file/EAP1245-2-1', id: 'eap-madani-senegal', collectionId: 'eap', kind: 'manuscripts', title: 'مجموعة مدني-السنغال: ثمانية مخطوطات عربية من مكتبة آل تال في داكار', creator: 'منها أصول بخط الحاج عمر تال وتلاميذه', date: '1786–1962', lang: 'عربية', note: '2949 صفحة؛ الأصول في مكتبة العائلة بداكار.', url: 'https://eap.bl.uk/collection/EAP1245-2' },
    { access: 'free', accessChecked: '2026-11-30', accessUrl: 'https://eap.bl.uk/archive-file/EAP1284-1-1', id: 'eap-hamza-sudan', collectionId: 'eap', kind: 'document', title: 'مجموعة عبد الله بك حمزة: أوراق تاجر سوداني من متمة', creator: 'عبد الله بك حمزة ومعاصروه، منهم مراسلات من الزبير باشا', date: 'القرن 19 — أوائل القرن 20 (نحو 1270–1370 هجريًا)', lang: 'عربية وإنجليزية', note: '18 ملفًا توثق العهد التركي المصري والمهدي والحكم الثنائي البريطاني المصري.', url: 'https://eap.bl.uk/collection/EAP1284-1' },
    { id: 'eap-zanzibar-idris', collectionId: 'eap', kind: 'manuscripts', title: 'مجموعة معلم محمد إدريس: كتب ومخطوطات مطبوعة من زنجبار', creator: 'مجموعة خاصة جمعها معلم محمد إدريس (ت. 2012)؛ الأصول في وقف الوعاظ (WAWAZA) بزنجبار', date: 'خمسينيات القرن 19 – ستينيات القرن 20', lang: 'عربية وإنجليزية وفارسية وسواحيلية', rights: 'الأصول باقية في زنجبار؛ النسخ الرقمية للاطلاع البحثي على موقع البرنامج.', note: '123 ملفًا و13,051 صورة ممسوحة (رقمنة 2019)، بخطوط عجمي وعربي ولاتيني؛ توثق الطباعة الإسلامية المبكرة في شرق أفريقيا.', url: 'https://eap.bl.uk/collection/EAP1114-1' },
    { id: 'eap-kaduna-arabic', collectionId: 'eap', kind: 'manuscripts', title: 'أرشيف كادونا الوطني: مجموعة المخطوطات العربية من شمال نيجيريا', creator: 'أرشيف كادونا الوطني، نيجيريا', date: 'القرن 18 – القرن 20', lang: 'عربية وهوسا', rights: 'الأصول في أرشيف كادونا الوطني؛ الاطلاع البحثي على موقع البرنامج.', note: '647 ملفًا و15,778 صورة ممسوحة من 15,925 مادة ورقية؛ حوليات محلية ومراسلات ووثائق قانونية وأدب ديني من كادونا وسوكوتو وكبا، بخط عجمي.', url: 'https://eap.bl.uk/collection/EAP535-1' },
    { id: 'eap-khartoum-photos', collectionId: 'eap', kind: 'photo', title: 'مجموعة علي محمد عثمان: صور فوتوغرافية من السودان', creator: 'علي محمد عثمان ومصورون معاصرون له', date: 'الخمسينيات – السبعينيات من القرن 20', lang: 'عربية وإنجليزية', rights: 'الأصول لدى أسرة المصور في الخرطوم؛ الاطلاع البحثي على موقع البرنامج.', note: '319 صورة (رقمنة 2021) ضمن مشروع أرشيف التصوير التاريخي بقسم التاريخ بجامعة الخرطوم؛ صور شخصية ومدن وبطاقات بريدية.', url: 'https://eap.bl.uk/collection/EAP1073-1' },
    { id: 'eap-nzema-ghana', collectionId: 'eap', kind: 'document', title: 'أرشيف مجلس نزيما الشرقي التقليدي: وثائق الأرض والسلطة المحلية في غرب غانا', creator: 'مجلس نزيما الشرقي التقليدي؛ الأصول في قصر الأومانهيني بأتوابو', date: 'القرن 20 (نحو 1900–1990)', lang: 'إنجليزية ونزيما', rights: 'الأصول باقية في غانا؛ النسخ الرقمية للاطلاع البحثي على موقع البرنامج.', note: '3,275 صورة ممسوحة في 13 ملفًا: وثائق حدود وحقوق أرض، وقوائم رؤساء، ومحاضر وأحكام مدنية وأرضية وجنائية.', url: 'https://eap.bl.uk/collection/EAP569-1' },
    { access: 'free', accessChecked: '2026-11-30', accessUrl: 'https://eap.bl.uk/archive-file/EAP466-1-1', id: 'eap-lamu-riyadha', collectionId: 'eap', kind: 'manuscripts', title: 'مخطوطات مسجد الرياضة في لامو: مواد تعليم إسلامي من ساحل شرق أفريقيا', creator: 'مسجد الرياضة، لامو، كينيا', date: 'القرن 19 – القرن 20', lang: 'عربية وسواحيلية', rights: 'الأصول باقية في مسجد الرياضة بلامو؛ الاطلاع البحثي على موقع البرنامج.', note: '149 مخطوطًا رُقمن منها 134 في 144 ملفًا و20,896 صورة؛ أقدمها مؤرخ 1162هـ/1748م ومعظمها بين 1860 و1920، وتشمل ثلاثة مخطوطات نصًا سواحيليًا بالحرف العربي.', url: 'https://eap.bl.uk/collection/EAP466-1' },
    { id: 'eap-ham-mukasa', collectionId: 'eap', kind: 'photo', title: 'أرشيف هام موكاسا: صور فوتوغرافية محفوظة في بيت كواتا مبولا، أوغندا', creator: 'أرشيف هام موكاسا؛ الأصول في مكتبة مؤسسة هام موكاسا', date: '1890–1956', lang: 'إنجليزية ولوغندية', rights: 'الأصول باقية في أوغندا؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '1,294 صورة ممسوحة (1,306 سجلًا)؛ بُني البيت نحو 1900 على يد هام موكاسا بحسب وصف المجموعة.', url: 'https://eap.bl.uk/collection/EAP656-1' },
    { access: 'free', accessChecked: '2026-11-30', accessUrl: 'https://eap.bl.uk/archive-file/EAP526-1-1', id: 'eap-may-wayni', collectionId: 'eap', kind: 'manuscripts', title: 'الأرشيف الديري المهدَّد في مي واييني (تيغراي، إثيوبيا): مخطوطات جعزية', creator: 'دير مي واييني', date: 'القرن 5 – القرن 20 (بحسب سجل البرنامج)', lang: 'جعزية', rights: 'الأصول لدى الدير؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '9,572 صورة ممسوحة في 91 مجلدًا؛ يصف السجل المجلدات بأنها أدب كنسي بالجعزية، وفيها مخطوط (MW041) يضم منمنمة للعذراء والطفل تعود للقرن 15.', url: 'https://eap.bl.uk/collection/EAP526-1' },
    { id: 'eap-dabra-abbay', collectionId: 'eap', kind: 'manuscripts', title: 'الأرشيفات الديرية لدبرا أباي (منطقة شاير، تيغراي، إثيوبيا)', creator: 'دير دبرا أباي', date: '1495–1999 (حقل تاريخ الفهرس)', lang: 'جعزية', rights: 'الأصول لدى الدير؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '7,279 صورة ممسوحة؛ يذكر حقل تاريخ الفهرس 1495–1999 بينما يصف النص الوصفي المخطوطات بأنها من القرن 14 حتى القرن 20، وقد تحمل الورقة الأخيرة إشارة إلى من أُهديت إليه ومن أهداها.', url: 'https://eap.bl.uk/collection/EAP704-1' },
    { id: 'eap-romanat-qeddus-mika-el', collectionId: 'eap', kind: 'manuscripts', title: 'مجموعة مخطوطات كنيسة روماناط قدّوس ميكائيل (إثيوبيا)', creator: 'كنيسة روماناط قدّوس ميكائيل', date: 'النصف الثاني من القرن 16 – القرن 20', lang: 'جعزية وأمهرية', rights: 'الأصول لدى الكنيسة؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '70 مخطوطة رقّية في 7,296 صورة ممسوحة؛ يصفها السجل بأنها مكتبة كنيسة ريفية نموذجية: مزامير وكتب طقسية وسير قديسين.', url: 'https://eap.bl.uk/collection/EAP254-1' },
    { id: 'eap-uganda-railway-1901', collectionId: 'eap', kind: 'photo', title: 'صور سكة حديد أوغندا نحو 1901 (كينيا وأوغندا)', creator: 'متحف سكة حديد نيروبي (كينيا للسكك الحديدية)', date: 'نحو 1901', lang: 'إنجليزية', rights: 'الأصول في متحف سكة حديد نيروبي؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '36 صورة ممسوحة من ألبومين بعنوان «Uganda Railways 1901»، التُقطت قبل بناء الخط وأثناءه؛ مصدر إداري استعماري يُقرأ في سياقه.', url: 'https://eap.bl.uk/collection/EAP1143-1' },
    { id: 'eap-ea-herbarium-photos', collectionId: 'eap', kind: 'photo', title: 'صور المعشبة الشرقية الأفريقية: صور فوتوغرافية 1900–1965 (المتاحف الوطنية الكينية)', creator: 'المعشبة الشرقية الأفريقية، المتاحف الوطنية الكينية', date: '1900–1965', lang: 'غير مذكورة في السجل', rights: 'الاطلاع البحثي فقط على موقع البرنامج.', note: '1,694 صورة ممسوحة؛ بحسب السجل التقطها أساسًا علماء نبات ومستكشفون زاروا شرق أفريقيا في العهد الاستعماري (1930–1965)؛ تُقرأ في هذا السياق.', url: 'https://eap.bl.uk/collection/EAP923-1-1' },
    { id: 'rumsey-west-africa-1895', collectionId: 'rumsey', kind: 'map', title: '«غرب أفريقيا» (خريطة استعمارية) مع «مصب نهر الكاميرون» (West Africa, colonial map)', creator: 'ريتشارد أندري؛ نشرتها «ذا تايمز»، لندن', date: '1895', lang: 'إنجليزية', rights: 'المعاينة متاحة على موقع المجموعة؛ شروط إعادة الاستخدام تُراجع في سجل الخريطة.', note: 'ثلاث خرائط ملونة بحسب السجل: ساحل العبيد ومنطقة الكاميرون وإقليم الكونغو الأدنى، تُظهر الحدود الاستعمارية؛ من «أطلس التايمز» 1895 وتُقرأ في سياق التقسيم الاستعماري.', url: 'https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~30741~1150675:West-Africa-' },
    { id: 'rumsey-nillander-1853', collectionId: 'rumsey', kind: 'map', title: '«بلاد النيل: مصر والنوبة والحبشة» (Die Nillander oder Aegypten, Nubien und Habesch)', creator: 'هاينريش كيبرت عن تصميم كارل فرديناند فايلاند؛ المعهد الجغرافي، فايمار', date: '1853', lang: 'ألمانية', rights: 'المعاينة متاحة على موقع المجموعة؛ شروط إعادة الاستخدام تُراجع في سجل الخريطة.', note: 'خريطة منقوشة بحسب السجل، يظهر فيها الرسم بالتهشير، وملحق بها خريطتا دلتا النيل والإسكندرية، وخط الطول الأول فيها فيرّو.', url: 'https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~24784~950048:Nillander-' },
    { id: 'rumsey-arrowsmith-egypt-1844', collectionId: 'rumsey', kind: 'map', title: '«مصر» (Egypt) من «أطلس لندن للجغرافيا العامة»', creator: 'جون أروسميث، لندن', date: '1844 (تاريخ الأطلس؛ عنوان الخريطة مؤرخ 1842)', lang: 'إنجليزية', rights: 'المعاينة متاحة على موقع المجموعة؛ شروط إعادة الاستخدام تُراجع في سجل الخريطة.', note: 'مقياسها 1:1,647,360 بحسب السجل، ووادي النيل ودلتاه ملونان بالأخضر.', url: 'https://www.davidrumsey.com/static/maps900.html' },
    { id: 'eap-maiga-djenne', collectionId: 'eap', kind: 'manuscripts', title: 'مجموعة المخطوطات العربية لعائلة مايغا 1 (مكتبة جنّي، مالي)', creator: 'عائلة مايغا؛ مكتبة جنّي للمخطوطات', date: '1630–1899', lang: 'عربية', rights: 'الأصول في مكتبة جنّي للمخطوطات؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '7 مخطوطات في 5,044 صورة ممسوحة بحسب السجل، في العقيدة والفقه ومنها مخطوط مراسلات؛ ضمن مشروع رقمنة مخطوطات جنّي.', url: 'https://eap.bl.uk/collection/EAP488-1-1' },
    { access: 'restricted', accessChecked: '2026-11-30', accessUrl: 'https://eap.bl.uk/collection/EAP722-4', id: 'eap-nsein-council', collectionId: 'eap', kind: 'document', title: 'أرشيف مجلس نسين التقليدي (غانا)', creator: 'مجلس نسين التقليدي', date: 'أواخر القرن 19 – أواخر القرن 20', lang: 'إنجليزية ونزيمية', rights: 'الأصول في مكتب مسجّل المجلس في نسين؛ بعض الملفات مقيّدة الاطلاع بحسب السجل.', note: '10,094 صورة ممسوحة؛ يضم بحسب السجل وثائق حقوق الأرض والحدود وقوائم الزعماء ومحاضر المحاكم وخرائط، ضمن مشروع «حفظ تاريخ النزيما».', url: 'https://eap.bl.uk/collection/EAP722-4' },
    { access: 'free', accessChecked: '2026-11-30', accessUrl: 'https://eap.bl.uk/archive-file/EAP993-1-1-1', id: 'eap-el-bessi-jerba', collectionId: 'eap', kind: 'manuscripts', title: 'مجموعة مخطوطات عائلة البَسّي (جربة، تونس)', creator: 'عائلة البَسّي؛ وقف جامع الباسي في والغ', date: '1308–1944 (أغلبها من أواخر القرن 17 إلى أواخر 19 بحسب السجل)', lang: 'عربية وتركية', rights: 'الأصول في مكتبة العائلة في جربة؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '90,957 صورة ممسوحة؛ 171 مجلدًا وأجزاء وأوراق عائلية، كانت في الأصل وقفًا لجامع الباسي ثم انتقلت إلى دار العائلة في القرن 20.', url: 'https://eap.bl.uk/collection/EAP993-1' },
    { access: 'free', accessChecked: '2026-11-30', accessUrl: 'https://eap.bl.uk/archive-file/EAP1216-4-1-1', id: 'eap-layni-jerba', collectionId: 'eap', kind: 'manuscripts', title: 'مجموعة الليني (مكتبة عائلة الليني، جربة، تونس)', creator: 'مكتبة عائلة الليني (رمضان الليني، 1862–1947، بحسب السجل)', date: 'القرن 17 – القرن 20', lang: 'عربية', rights: 'الأصول في مكتبة العائلة بحومة السوق؛ تظهر على الصفحة علامة رخصة CC BY-NC 4.0.', note: '18 مادة (14 مخطوطًا و4 مطبوعات) في 1,580 صورة ممسوحة؛ يذكر السجل أن أغلبها كان ملكًا لرمضان الليني الذي أقام سنوات في القاهرة.', url: 'https://eap.bl.uk/collection/EAP1216-4' },
    { id: 'eap-bamum-palace', collectionId: 'eap', kind: 'document', title: 'مخطوطات بامون في أرشيف قصر ملوك بامون (فومبان، الكاميرون)', creator: 'الأسرة المالكة البامونية؛ أرشيف قصر ملوك بامون', date: 'نحو 1896–1975 بحسب حقل تاريخ السجل (ويذكر نص وصف المجموعة نحو 1876–1975، فلم يُحسم التاريخ هنا)', lang: 'بامونية وعربية ودوالا وإنجليزية وفرنسية وألمانية', rights: 'الأصول في أرشيف القصر بفومبان؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '13,511 صورة ممسوحة في 2,714 ملفًا؛ تشمل بحسب السجل مراسلات ويوميات وسجلات القصر وتقاويم وخرائط وأوراقًا علمية وطبية ورسومًا، بخط بامون واللاتينية والعربية.', url: 'https://eap.bl.uk/collection/EAP051-1' },
    { access: 'free', accessChecked: '2026-11-30', accessUrl: 'https://eap.bl.uk/archive-file/EAP121-1-1-1', id: 'eap-anc-zambia', collectionId: 'eap', kind: 'document', title: 'سجلات المؤتمر الوطني الأفريقي في زامبيا 1948–1973', creator: 'المؤتمر الوطني الأفريقي في زامبيا (روديسيا الشمالية سابقًا)', date: '1948–1973', lang: 'إنجليزية (مع لغات أفريقية في بعض المراسلات بحسب السجل)', rights: 'الأصول لدى أرشيف الحزب الوطني المتحد للاستقلال؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '26,371 صورة ممسوحة في 255 ملفًا؛ مراسلات ومحاضر وتقارير وبيانات صحفية ومنشورات من ثمانية سلاسل.', url: 'https://eap.bl.uk/collection/EAP121-1' },
    { access: 'free', accessChecked: '2026-11-30', accessUrl: 'https://eap.bl.uk/archive-file/EAP942-1-1', id: 'eap-nyasaland-congress', collectionId: 'eap', kind: 'document', title: 'حفظ السجلات التاريخية الأفريقية في نياسالاند 1943–1966', creator: 'مؤتمر نياسالاند الأفريقي (بحسب السجل)', date: '1943–1966', lang: 'إنجليزية', rights: 'الأصول في تشينتشيتي، نخاتا باي؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '84 صورة ممسوحة: دستور المؤتمر ومحاضر اجتماعاته وصور وأجزاء من مطبوعات، بحسب وصف المجموعة.', url: 'https://eap.bl.uk/collection/EAP942-1' },
    { id: 'eap-nyasaland-times', collectionId: 'eap', kind: 'journal', title: 'صحيفة «نياسالاند تايمز» 1945–1961', creator: 'صحيفة نياسالاند تايمز (تأسست 1895 باسم Central African Planter، بحسب السجل)', date: '1945–1961', lang: 'إنجليزية وتشيتشيوا', rights: 'الأصول في الأرشيف الوطني لملاوي بزومبا؛ شروط الاطلاع تُراجع في سجل المجموعة.', note: '15 مجلدًا بحسب السجل، 9,879 صورة؛ صحيفة العهد الاستعماري تُقرأ في سياقها، وتغيّر اسمها إلى «ذا تايمز» عام 1964 ثم «ديلي تايمز» 1972.', url: 'https://eap.bl.uk/collection/EAP1256-1-1' },
    { id: 'eap-madani-mali', collectionId: 'eap', kind: 'manuscripts', title: 'مجموعة مداني-مالي: ثلاث مخطوطات عربية من عائلة تال (كونياكاري، مالي)', creator: 'الحاج عمر تال (مخطوط واحد بخطه بحسب السجل)؛ محمد بن محمد المصري (بحسب السجل)', date: '1829–1901', lang: 'عربية', rights: 'الأصول في مالي لدى حافظ المجموعة؛ شروط الاطلاع تُراجع في سجل المجموعة.', note: '3 مخطوطات في 1,148 صورة ممسوحة؛ يذكر السجل أن مخطوطين منها نسختان عن مؤلفات علماء عرب مسلمين، ضمن مشروع رقمنة نصوص البولار الإسلامية لأرشيفات عائلة تال.', url: 'https://eap.bl.uk/collection/EAP1245-3' },
    { id: 'eap-kings-african-rifles', collectionId: 'eap', kind: 'document', title: 'سجلات خدمة «البنادق الأفريقية الملكية» (King\u2019s African Rifles) — عيّنة', creator: 'King\u2019s African Rifles؛ أنتجتها السلطات الاستعمارية البريطانية', date: '1887–1945 (العيّنة المرقمنة تصل إلى 1917 بحسب السجل)', lang: 'إنجليزية', rights: 'الأصول لدى قوة دفاع كينيا في نيروبي؛ شروط الاطلاع تُراجع في سجل المجموعة.', note: 'عيّنة من سجلات خدمة وحدة عسكرية استعمارية في شرق أفريقيا، وفيها عدد محدود من سجلات فيلق الجمال في أرض الصومال وشرطة شرق أفريقيا؛ مصدر إداري عسكري استعماري يُقرأ في سياقه.', url: 'https://eap.bl.uk/collection/EAP1556-1' },
    { id: 'eap-society-of-malawi', collectionId: 'eap', kind: 'document', title: 'أرشيف جمعية ملاوي (بلانتاير، ملاوي)', creator: 'جمعية ملاوي', date: '1750–1999', lang: 'عربية وتشيتشيوا وإنجليزية ونغوني وتومبوكا', rights: 'الأصول لدى الجمعية في بلانتاير؛ شروط الاطلاع تُراجع في سجل المجموعة.', note: 'مجموعة من 33 سلسلة، وذكر السجل الامتداد 20000 دون تحديد الوحدة؛ من مصادر متعددة ومرتبة بحسب مصدرها.', url: 'https://eap.bl.uk/collection/EAP1451-1' },
    { id: 'eap-sierra-leone-misc-1366', collectionId: 'eap', kind: 'document', title: 'مخطوطات متفرقة من أرشيف سيراليون العام: مراسلات القرن 19', creator: 'المكتب الاستعماري البريطاني؛ إدارة الشؤون الأهلية (بحسب السجل)', date: '1816–1908', lang: 'عربية وإنجليزية وفرنسية وإيطالية', rights: 'الأصول في أرشيف سيراليون العام؛ شروط الاطلاع تُراجع في سجل المجموعة.', note: '49,360 صورة بحسب السجل في 15 سلسلة و83 مجلدًا؛ تركّز على علاقة المسؤولين الاستعماريين بالقادة الأفارقة المجاورين وبخاصة المسلمين؛ مصدر استعماري يُقرأ في سياقه.', url: 'https://eap.bl.uk/collection/EAP1366-1' },
    { id: 'eap-marawe-krestos', collectionId: 'eap', kind: 'manuscripts', title: 'الأرشيفات الديرية لمراوي كرستوس (منطقة شاير، تيغراي، إثيوبيا)', creator: 'دير مراوي كرستوس', date: '1360–1999', lang: 'جعزية', rights: 'الأصول لدى الدير؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '10,257 صورة ممسوحة؛ تعود المخطوطات بحسب السجل إلى القرن 14 حتى القرن 20، وقد تحمل الورقة الأخيرة إشارة إلى المُهدي والمُهدى إليه.', url: 'https://eap.bl.uk/collection/EAP704-2' },
    { id: 'eap-dabra-sarabi', collectionId: 'eap', kind: 'manuscripts', title: 'مجموعة مخطوطات دبرا سرابي (تسيرا، تيغراي، إثيوبيا)', creator: 'كنيسة دبرا سرابي (دير إيوستاتيوس)', date: 'القرن 18 – القرن 20', lang: 'جعزية', rights: 'الأصول في كنيسة دبرا سرابي؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '4 مخطوطات رُقمنت من نحو 90 بحسب السجل، في 378 صورة: معجزات مريم ومعجزات يسوع وعظات المخلّص وعظات الملاك ميخائيل؛ كلها على الرق بحسب السجل.', url: 'https://eap.bl.uk/collection/EAP340-1' },
    { id: 'eap-tubman-photos', collectionId: 'eap', kind: 'photo', title: 'مجموعة صور ويليام ف. س. توبمان (ليبيريا)', creator: 'عهد الرئيس ويليام توبمان (1895–1971)؛ استُعيدت من تركته في مقاطعة بونغ', date: 'القرن 20', lang: 'غير مذكورة في السجل', rights: 'الاطلاع البحثي فقط على موقع البرنامج.', note: '5,549 صورة ممسوحة؛ صور من عهد توبمان استُعيدت من تركته في ريف مقاطعة بونغ بحسب وصف المجموعة.', url: 'https://eap.bl.uk/collection/EAP139-1' },
    { id: 'eap-matsieng-lesotho', collectionId: 'eap', kind: 'document', title: 'أرشيف ماتسينغ الملكي: سجلات مكتب الزعيم الأعلى (ليسوتو)', creator: 'مكتب الزعيم الأعلى في ماتسينغ؛ الأسرة الملكية في ليسوتو', date: '1912–1973', lang: 'إنجليزية وسوتو الجنوبية', rights: 'الأصول مؤقتًا في الجامعة الوطنية في ليسوتو؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '30,050 صورة رقمية؛ مراسلات بين مكتب الزعيم الأعلى والزعماء الرئيسيين وزعماء الأحياء والمقيم الاستعماري وسجلات عن «البيوس» والزعامة والشكاوى بحسب السجل؛ مصدر يُقرأ في سياق الحكم الاستعماري.', url: 'https://eap.bl.uk/collection/EAP279-1' },
    { id: 'eap-ellenberger', collectionId: 'eap', kind: 'document', title: 'مجموعة د. ف. إلنبرغر (موريا، ليسوتو): مخطوطات ومقابلات وخرائط', creator: 'د. ف. إلنبرغر وأسرته؛ متحف وأرشيف موريا', date: '1839 – أواخر القرن 20', lang: 'إنجليزية وفرنسية وسوتو الجنوبية', rights: 'الاطلاع البحثي فقط على موقع البرنامج.', note: '1,509 صور ممسوحة في 5 سلاسل؛ يقول السجل إنها تتعلق بإعداد كتاب إلنبرغر «History of the Basuto, Ancient and Modern» (1912) وبحثه الشخصي، وجُمعت من هبات الأسرة إلى متحف موريا.', url: 'https://eap.bl.uk/collection/EAP845-1' },
    { id: 'eap-takoradi-railway', collectionId: 'eap', kind: 'document', title: 'أرشيف سكة حديد تكورادي (غانا)', creator: 'مؤسسة سكك حديد غانا (الأرشيف المركزي في تكورادي)', date: '1903–1974', lang: 'إنجليزية', rights: 'الأصول في أرشيف تكورادي؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '11,051 صورة ممسوحة؛ الأرشيف المركزي لمؤسسة سكك حديد غانا التي تأسست 1901 بحسب السجل؛ جزء من وثائقه من العهد الاستعماري.', url: 'https://eap.bl.uk/collection/EAP1144-1' },
    { id: 'eap-dabra-koreb', collectionId: 'eap', kind: 'manuscripts', title: 'دير دبرا كورب وقرانيو مدهانيالم (شرق غوجام، إثيوبيا): مخطوطات', creator: 'دير دبرا كورب وقرانيو مدهانيالم', date: 'القرن 14 – القرن 17', lang: 'جعزية وأمهرية', rights: 'الأصول في الدير بشرق غوجام؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '9,549 صورة ممسوحة في 61 مجلدًا؛ يذكر السجل أن محتواها لا يقتصر على الدين بل يشمل الفلسفة والتاريخ والقانون والعلوم التقنية، ويسمّي ناسخَين: ولدي رفائيل (القرن 15) وماهيتمي كرستوس (القرن 17).', url: 'https://eap.bl.uk/collection/EAP432-1' },
    { id: 'eap-abuna-yohannes-museum', collectionId: 'eap', kind: 'manuscripts', title: 'مجموعة متحف أبونا يوهانس (مقلي، تيغراي، إثيوبيا)', creator: 'متحف أبونا يوهانس', date: 'القرن 20', lang: 'جعزية وأمهرية', rights: 'الأصول في المتحف بمقلي؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '712 ملفًا ممسوحًا: مخطوطات المتحف ورسائل رسمية لأبونا يوهانس بالإثيوبية الكلاسيكية بحسب السجل.', url: 'https://eap.bl.uk/collection/EAP357-1' },
    { access: 'restricted', accessChecked: '2026-11-30', accessUrl: 'https://eap.bl.uk/collection/EAP336-8', id: 'eap-mertule-lemaryam', collectionId: 'eap', kind: 'manuscripts', title: 'مجموعة مرتولة ليماريام: مخطوطات الأندمتا (إثيوبيا)', creator: 'دير مرتولة ليماريام ومجتمعه الرهباني', date: 'القرن 15 – القرن 20', lang: 'جعزية وأمهرية', rights: 'الاطلاع مقيّد بحسب السجل: يُرجع إلى موظفي المكتبة البريطانية.', note: '12 مخطوطًا في 3,305 صور ممسوحة؛ أغلبها مخطوطات «أندمتا» (تفسير) ومعظم شروحها على العهد الجديد بحسب السجل؛ مجموعة خاصة يديرها المجتمع الرهباني.', url: 'https://eap.bl.uk/collection/EAP336-8' },
    { id: 'eap-madagascar-diplomatic', collectionId: 'eap', kind: 'document', title: 'العلاقات الدبلوماسية: الأرشيف الدبلوماسي لمملكة ميرينا (مدغشقر)', creator: 'مملكة ميرينا؛ الأرشيف الوطني لمدغشقر', date: '1829–1897', lang: 'مالاغاشية', rights: 'الأصول في الأرشيف الوطني لمدغشقر؛ شروط الاطلاع تُراجع في سجل المجموعة.', note: '44,349 صورة ممسوحة؛ وثائق دبلوماسية للمملكة (1861–1897 بحسب وصف السجل) ويذكر السجل أنها مدرجة في سجل ذاكرة العالم لدى اليونسكو منذ 2009.', url: 'https://eap.bl.uk/collection/EAP938-1' },
    { id: 'eap-sierra-leone-railway', collectionId: 'eap', kind: 'document', title: 'أرشيف سكة حديد سيراليون: وثائق التشغيل والملفات الإدارية', creator: 'أرشيف سيراليون الوطني ومتحف سكة حديد سيراليون الوطني', date: 'أواخر القرن 19 – أواخر القرن 20', lang: 'إنجليزية', rights: 'الأصول في سيراليون؛ الاطلاع البحثي فقط على موقع البرنامج.', note: '3,499 صورة ممسوحة؛ تشمل ملفات إدارية أنشأها مكتب السكرتير الاستعماري، فتُقرأ في سياقها الإداري الاستعماري.', url: 'https://eap.bl.uk/collection/EAP626-1' },
    { id: 'eap-wolof-sarr', collectionId: 'eap', kind: 'manuscripts', title: 'مجموعة سرين عبد الله سار: مخطوطات بالولوفية بحرف عجمي (ولوفال) والعربية من السنغال', creator: 'نسخ من أعمال سرين سامبا ديارا مباي (1870–1917)؛ الأصول لدى سرين عبد الله سار، سان لويس', date: '1907', lang: 'ولوفية (ولوفال) وعربية', rights: 'الأصول باقية في سان لويس بالسنغال؛ الاطلاع البحثي على موقع البرنامج.', note: '355 صورة في مجلدين: 192 صفحة بالولوفال و163 بالعربية؛ النص العربي كُتب نحو 1903 في موريتانيا والولوفال نحو 1907 في سان لويس.', url: 'https://eap.bl.uk/collection/EAP334-13' },
    { id: 'qdl-zanzibar', collectionId: 'qdl', kind: 'document', title: 'ملف «شؤون زنجبار» من سجلات مكتب الهند البريطاني (IOR/L/PS/5/504)', creator: 'المكتبة البريطانية / مكتبة قطر الوطنية', date: 'القرن 19', lang: 'إنجليزية بواجهة عربية', note: '32 صورة ممسوحة لأوراق الملف (الأوراق 66–81 من السجل).', url: 'https://www.qdl.qa/en/archive/81055/vdc_100081317367.0x000016' },
    { id: 'disa-freedom-charter', collectionId: 'disa', kind: 'document', title: 'ميثاق الحرية المعتمد في مؤتمر الشعب في كليبتاون', creator: 'تحالف المؤتمر الجنوب أفريقي', date: '1955', lang: 'إنجليزية', url: 'https://disa.ukzn.ac.za/gandhi-luthuli-documentation-centre/freedom-charter' },
    { id: 'persee-cea', collectionId: 'persee', kind: 'journal', title: 'دورية «دفاتر الدراسات الأفريقية» (Cahiers d’Études africaines)', creator: 'مدرسة الدراسات العليا في العلوم الاجتماعية، باريس', date: 'الأرشيف الكامل منذ 1960', lang: 'فرنسية', url: 'https://www.persee.fr/collection/cea' },
    { id: 'ajol-african-zoology', collectionId: 'ajol', kind: 'journal', title: 'دورية «علم الحيوان الأفريقي» (African Zoology)', creator: 'جمعية علم الحيوان لجنوب أفريقيا', date: 'أعداد حتى 2026', lang: 'إنجليزية', note: 'بعض المقالات مجاني وبعضها مدفوع حسب العدد.', url: 'https://www.ajol.info/index.php/az' },
    { id: 'scielo-sajs', collectionId: 'scielo-za', kind: 'journal', title: 'المجلة الجنوب أفريقية للعلوم (South African Journal of Science)', creator: 'أكاديمية العلوم الجنوب أفريقية', date: 'وصول حر؛ الأعداد حتى 2025', lang: 'إنجليزية', note: 'دورية متعددة التخصصات تصدر كل شهرين.', url: 'https://www.scielo.org.za/j/sajs/' },
    { id: 'ia-roudh-el-kartas', collectionId: 'internet-archive', kind: 'book', title: 'روض القرطاس في أخبار ملوك المغرب وتاريخ مدينة فاس (Roudh el-Kartas)', creator: 'ابن أبي زرع الفاسي؛ ترجمة بومييه الفرنسية', date: '1860', lang: 'فرنسية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', url: 'https://archive.org/details/roudhelkartashis00ibnauoft' },
    { id: 'ia-monteiro-angola', collectionId: 'internet-archive', kind: 'book', title: 'أنغولا ونهر الكونغو (Angola and the River Congo)، المجلد الأول', creator: 'جواكيم جون مونتيرو', date: '1875 (ماكميلان، لندن)', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', url: 'https://archive.org/details/angolarivercongo001mont' },
    { id: 'ia-livingstone-zambesi', collectionId: 'internet-archive', kind: 'book', title: 'قصة بعثة إلى الزمبيزي وروافده (Narrative of an Expedition to the Zambesi)', creator: 'ديفيد وتشارلز ليفينغستون', date: '1865', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'رحلة 1858–1864: الزمبيزي وبحيرتا شيروا ونياسا.', url: 'https://archive.org/details/narrativeofexpe00livi' },
    { id: 'ia-description-egypte', collectionId: 'internet-archive', kind: 'book', title: 'وصف مصر (Description de l’Égypte)', creator: 'لجنة العلوم والفنون في الحملة الفرنسية على مصر', date: '1809', lang: 'فرنسية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'موسوعة وصف مصر متعددة المجلدات من عهد الحملة الفرنسية.', url: 'https://archive.org/details/DescriptiondelE1FranA' },
    { id: 'ia-burton-first-footsteps', collectionId: 'internet-archive', kind: 'book', title: 'أولى الخطوات في شرق أفريقيا (First Footsteps in East Africa)', creator: 'ريتشارد فرانسيس برتون', date: '1856', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'رحلة إلى هرر والصومال.', url: 'https://archive.org/details/firstfootstepsi00burtgoog' },
    { id: 'ia-kingsley-west-africa', collectionId: 'internet-archive', kind: 'book', title: 'رحلات في غرب أفريقيا (Travels in West Africa)', creator: 'ماري كينغسلي', date: '1897', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'الكونغو الفرنسي وجزر كوريسكو والكاميرون.', url: 'https://archive.org/details/travelsinwestafr00kinguoft' },
    { id: 'ia-andersson-ngami', collectionId: 'internet-archive', kind: 'book', title: 'بحيرة نغامي (Lake Ngami): أربع سنوات من الاستكشاف في الجنوب الغربي الأفريقي', creator: 'تشارلز جون أندرسون', date: '1857', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', url: 'https://archive.org/details/lakengamiorexpl00ande' },
    { id: 'ia-bruce-nile', collectionId: 'internet-archive', kind: 'book', title: 'رحلات لاكتشاف منبع النيل (Travels to Discover the Source of the Nile)، المجلد الأول', creator: 'جيمس بروس', date: '1790', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'إثيوبيا ومنبع النيل الأزرق.', url: 'https://archive.org/details/travelstodiscove01bruc' },
    { id: 'sm-sultan-fadl-letter', collectionId: 'sudan-memory', kind: 'manuscripts', title: 'رسالة من السلطان محمد الفضل إلى أهل جبل الحلة', creator: 'السلطان محمد الفضل (سلطنة دارفور)؛ الأصل في الأرشيف الوطني السوداني', date: 'لا يذكر السجل تاريخًا', lang: 'عربية', note: 'صفحة اطلاع بمعاينة الصورة ووصفها؛ من مجموعة مخطوطات الأرشيف الوطني السوداني.', url: 'https://www.sudanmemory.org/image/NRO-4000033/1/LOG_0000/' },
    { id: 'ia-mungo-park-1799', collectionId: 'internet-archive', kind: 'book', title: 'رحلات في مناطق أفريقيا الداخلية (Travels in the Interior Districts of Africa)', creator: 'مونغو بارك', date: '1799', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'رحلته الأولى 1795–1797 برعاية الجمعية الأفريقية: نهر النيجر والسودان الغربي.', url: 'https://archive.org/details/b28766982' },
    { id: 'ia-denham-bornu-1828', collectionId: 'internet-archive', kind: 'book', title: 'قصة رحلات واكتشافات في شمال ووسط أفريقيا (Narrative of Travels and Discoveries in Northern and Central Africa)', creator: 'ديكسون دنهام وهيو كلابرتون ووالتر أودني', date: '1828', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'بعثة برنو 1822–1824: بحيرة تشاد وشمال نيجيريا الحالية.', url: 'https://archive.org/details/narrativetravel00unkngoog' },
    { id: 'ia-schweinfurth-1873', collectionId: 'internet-archive', kind: 'book', title: 'قلب أفريقيا (The Heart of Africa): ثلاث سنوات من الرحلات والمغامرات في المناطق غير المستكشفة من وسط القارة', creator: 'غيورغ شفاينفورت', date: '1873', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'من جنوب السودان إلى حوض نهر أويلي.', url: 'https://archive.org/details/heartofafrica0001drge' },
    { id: 'ia-baker-albert-nyanza', collectionId: 'internet-archive', kind: 'book', title: 'ألبرت نيانزا، الحوض العظيم للنيل، واستكشاف منابع النيل (The Albert N’yanza)', creator: 'صمويل وايت بيكر', date: '1870', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', url: 'https://archive.org/details/albertnyanzagrea01bake' },
    { id: 'ia-duchaillu-1861', collectionId: 'internet-archive', kind: 'book', title: 'ترحالات ومغامرات في أفريقيا الاستوائية (Explorations and Adventures in Equatorial Africa)', creator: 'بول دو شايو', date: '1861', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'الغابون وغرب أفريقيا الاستوائية.', url: 'https://archive.org/details/explorationsand01chaigoog' },
    { id: 'ia-grant-walk-1864', collectionId: 'internet-archive', kind: 'book', title: 'عبور أفريقيا مشيًا (A Walk Across Africa): مشاهد من يومياتي النيلية', creator: 'جيمس أوغستس غرانت', date: '1864', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'رفيق سبيك في رحلة منبع النيل.', url: 'https://archive.org/details/awalkacrossafri00grangoog' },
    { id: 'ia-cameron-1877', collectionId: 'internet-archive', kind: 'book', title: 'عبر أفريقيا (Across Africa)', creator: 'فيرني لوفت كاميرون', date: '1877', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'رحلة 1873–1875 من زنجبار على المحيط الهندي إلى بينغيلا على المحيط الأطلسي؛ من أشهر عبورات القارة الموثقة في عصر الاستكشاف.', url: 'https://archive.org/details/acrossafrica00came' },
    { id: 'ia-thomson-masai-1885', collectionId: 'internet-archive', kind: 'book', title: 'عبر بلاد الماساي (Through Masai Land)', creator: 'جوزيف طومسون', date: '1885', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'كينيا وتنزانيا الحاليتان: جبال بركانية وبحيرات الوادي المتصدع.', url: 'https://archive.org/details/throughmasiland00thomgoog' },
    { id: 'gallica-danville-1749', collectionId: 'gallica', kind: 'map', title: 'خريطة «أفريقيا» الصادرة برعاية دوق أورليان (Afrique, 1749)', creator: 'جان باتيست بورغينيون دانفيل', date: '1749', lang: 'فرنسية', rights: GALLICA_RIGHTS, note: 'من أدق خرائط القارة في عصرها، وتُركت فيها المناطق غير المعروفة فارغة بدل التخمين.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b53083559q' },
    { id: 'gallica-homann-1737', collectionId: 'gallica', kind: 'map', title: '«أفريقيا بحسب قواعد الإسقاط المجسم» (Africa secundum legitimas projectionis)', creator: 'ورثة هومان، نورنبرغ', date: '1737', lang: 'لاتينية', rights: GALLICA_RIGHTS, url: 'https://gallica.bnf.fr/ark:/12148/btv1b53088684t' },
    { id: 'ia-equiano-1789', collectionId: 'internet-archive', kind: 'book', title: 'السيرة المثيرة لحياة أولوداه إكويانو، أو غوستافوس فاسا الأفريقي، المجلد الأول', creator: 'أولوداه إكويانو', date: '1789', lang: 'إنجليزية', rights: 'نسخة ممسوحة من مكتبة جامعية؛ العمل منقضي الحقوق.', note: 'من أوائل كتب السيرة المنشورة بقلم مستعبَد سابق؛ شهادة مباشرة على تجارة الرقيق عبر الأطلسي. يقول مؤلفه إنه من أرض الإيغبو (نيجيريا الحالية)، وقد ناقش بعض الباحثين موضع ميلاده.', url: 'https://archive.org/details/bim_eighteenth-century_the-interesting-narrativ_equiano-olaudah_1789_1' },
    { id: 'ia-horton-1868', collectionId: 'internet-archive', kind: 'book', title: 'بلدان غرب أفريقيا وشعوبها (West African Countries and Peoples)', creator: 'جيمس أفريكانوس بيل هورتون', date: '1868', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'طبيب ومفكر من سييراليون؛ من رواد المؤلفين الأفارقة في العلوم الطبية والاجتماعية بالإنجليزية.', url: 'https://archive.org/details/westafricancount0000jame' },
    { id: 'ia-blyden-1869', collectionId: 'internet-archive', kind: 'book', title: 'الزنج في التاريخ القديم (The Negro in Ancient History)', creator: 'إدوارد ويلموت بلايدن', date: '1869', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'محاضرة مبكرة للمفكر الليبيري من أصل غرب أفريقي.', url: 'https://archive.org/details/negroinancienthi00blyd_0' },
    { id: 'ia-johnson-yorubas-1921', collectionId: 'internet-archive', kind: 'book', title: 'تاريخ اليوروبا منذ أقدم العصور حتى بدء الحماية البريطانية (The History of the Yorubas)', creator: 'صمويل جونسون', date: '1921', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'مرجع تأسيسي لتاريخ اليوروبا بقلم مؤرخ يوروباوي.', url: 'https://archive.org/details/historyofyorubas00john' },
    { id: 'ia-tarikh-sudan-1900', collectionId: 'internet-archive', kind: 'book', title: 'تاريخ السودان (Tarikh es-Soudan)', creator: 'عبد الرحمن السعدي (مؤرخ تمبكتو، القرن 17)؛ ترجمة أوكتاف هودا الفرنسية', date: '1900', lang: 'فرنسية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'من أهم المدونات العربية لتاريخ مالي وتمبكتو ودولة أسكيا.', url: 'https://archive.org/details/tarikhessoudanpa00sadauoft' },
    { id: 'ia-tarikh-fattash-1913', collectionId: 'internet-archive', kind: 'book', title: 'تاريخ الفتاش في أخبار البلدان والجيوش وأكابر الناس (Tarikh el-Fettach)', creator: 'من مدونات تمبكتو الكبرى (القرن 16–17)؛ نسبتها طبعة 1913 إلى محمود كاتي وابنه، وتحقيق هودا وديلافوس', date: '1913', lang: 'عربية وفرنسية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'مدونة تمبكتو الثانية الكبرى لتاريخ غرب أفريقيا؛ النسبة إلى محمود كاتي هي نسبة الطبعة التقليدية وتختلف فيها الدراسات الحديثة.', url: 'https://archive.org/details/32882019262941-tarikhelfettach' },
    { id: 'gallica-blaeu-1640', collectionId: 'gallica', kind: 'map', title: '«وصف جديد لأفريقيا» (Africae nova descriptio)', creator: 'فيلم يانزون بلاو', date: '1640', lang: 'لاتينية', rights: GALLICA_RIGHTS, note: 'خريطة القارة من أطالس بلاو الهولندية في القرن 17.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b53196877d' },
    { id: 'gallica-arrowsmith-1802', collectionId: 'gallica', kind: 'map', title: 'خريطة «أفريقيا» الجدارية لآرون أروسميث', creator: 'آرون أروسميث', date: '1802', lang: 'إنجليزية', rights: GALLICA_RIGHTS, note: 'من مرجعيات الجغرافيا الإنجليزية للقارة مطلع القرن 19.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b53088763x' },
    { id: 'gallica-ptolemy-servet-1541', collectionId: 'gallica', kind: 'map', title: '«لوحة جديدة لجزء من أفريقيا» (Tabula nova partis Africae) من طبعة بطليموس اللاتينية', creator: 'كلاوديوس بطليموس (القرن 2)؛ طبعة ميغيل سيرفيت', date: '1541', lang: 'لاتينية', rights: GALLICA_RIGHTS, note: 'من طبعات ليون لجغرافيا بطليموس في عصر النهضة؛ تمثل المعرفة الكلاسيكية بأفريقيا قبل التحديثات البرتغالية، ومنها منبع النيل.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b8595166f' },
    { id: 'gallica-ortelius-1570', collectionId: 'gallica', kind: 'map', title: '«خريطة أفريقيا الجديدة» (Africae tabula nova)، أورتيليوس 1570', creator: 'أبراهام أورتيليوس', date: '1570', lang: 'لاتينية', rights: GALLICA_RIGHTS, note: 'خريطة القارة في «مسرح العالم» (Theatrum Orbis Terrarum) 1570، الذي يوصفه قسم الخرائط بمكتبة الكونغرس بأنه أول أطلس حديث بمعنى مجموعة لوحات موحّدة مع نص مرافق.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b8469364g' },
    { id: 'gallica-duval-1661', collectionId: 'gallica', kind: 'map', title: '«أفريقيا» لبيير دوفال، جغرافي الملك', creator: 'بيير دوفال', date: '1661', lang: 'فرنسية', rights: GALLICA_RIGHTS, note: 'من خرائط الأطالس الفرنسية الصغيرة في القرن 17، بتسميات داخلية كثيفة لدول الساحل والسنغال.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b8468531g' },
    { id: 'gallica-delisle-1700', collectionId: 'gallica', kind: 'map', title: '«أفريقيا» المرسومة على أرصاد الأكاديمية الملكية للعلوم', creator: 'غيوم دي ليل', date: '1700', lang: 'فرنسية', rights: GALLICA_RIGHTS, note: 'خريطة دي ليل للقارة المرسومة على أرصاد الأكاديمية الملكية للعلوم كما يقول عنوانها؛ تختلف عن نسخته المتأخرة (1772) المدرجة أعلاه.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b84698023' },
    { id: 'gallica-lapie-1817', collectionId: 'gallica', kind: 'map', title: '«أفريقيا» المهداة إلى الملك', creator: 'بيير لابي', date: '1817', lang: 'فرنسية', rights: GALLICA_RIGHTS, note: 'خريطة القارة المهداة إلى الملك، 1817؛ تُقرأ في سياق الجغرافيا الرسمية الفرنسية عشية التوسع في الداخل.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b53088796h' },
    { id: 'gallica-socgeo-1899', collectionId: 'gallica', kind: 'map', title: '«أفريقيا 1899» — خريطة الجمعية الجغرافية بباريس', creator: 'جول أندريه أرثر هانسن؛ الجمعية الجغرافية بباريس', date: '1899', lang: 'فرنسية', rights: GALLICA_RIGHTS, note: 'صدرت في ذروة التقسيم الاستعماري وتُظهر الحدود بعد مؤتمر برلين؛ وثيقة على مشروع التقسيم لا وصف محايد للقارة.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b53029614d' },
    { id: 'gallica-mercator-1578', collectionId: 'gallica', kind: 'map', title: '«أفريقيا، اللوحة الأولى» (Africae I tab.)', creator: 'جيرارد ميركاتور', date: '1578', lang: 'لاتينية', rights: GALLICA_RIGHTS, note: 'لوحة أفريقيا في أطلس ميركاتور، بثلاثة مشاهد على غاليكا (وجه وظهر)؛ تجمع بطليموس بتقارير الرحلات.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b53196880p' },
    { id: 'gallica-hondius-1631', collectionId: 'gallica', kind: 'map', title: '«خريطة أفريقيا الجديدة» (Africae nova tabula)، هونديوس 1631', creator: 'هنريكوس هونديوس', date: '1631', lang: 'لاتينية', rights: GALLICA_RIGHTS, note: 'من أطالس هونديوس الهولندية؛ إطارها بمناظر سفن وفيلة، وتُقرأ صورها النمطية في سياقها الأوروبي.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b531432691' },
    { id: 'gallica-homann-guinea-1743', collectionId: 'gallica', kind: 'map', title: '«غينيا الأصلية وأكثر بلاد النيجريتيا» (Guinea propria, nec non Nigritiae vel terrae nigrorum maxima pars)', creator: 'ورثة هومان، عن أصل لجان باتيست دانفيل', date: '1743', lang: 'لاتينية', rights: GALLICA_RIGHTS, note: 'خريطة غرب أفريقيا بحسب عنوانها؛ تسمياتها أوروبية قديمة (غينيا، نيجريتيا) وتُقرأ في هذا السياق.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b53052703f' },
    { id: 'gallica-blaeu-aethiopia-1635', collectionId: 'gallica', kind: 'map', title: '«إثيوبيا العليا أو الداخلية، المعروفة ببلاد الأحباش ومملكة القس يوحنا» (Aethiopia superior vel interior)', creator: 'ويليم يانزون بلاو ويوهان بلاو', date: '1635', lang: 'لاتينية', rights: GALLICA_RIGHTS, note: 'خريطة الحبشة في أطالس بلاو، تجمع أوصاف الرحالة البرتغاليين بصورة القس يوحنا الأسطورية؛ تُقرأ في سياقها الأوروبي.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b53143248r' },
    { id: 'gallica-barbaria-1686', collectionId: 'gallica', kind: 'map', title: '«برباريا وبلاد الجريد وليبيا وجزء من أرض السودان» (Barbaria, Biledulgerid o Libye et pars Nigritarum terra)', date: '1686', lang: 'لاتينية', rights: GALLICA_RIGHTS, note: 'خريطة المغرب وشمال أفريقيا في أواخر القرن 17؛ تستخدم التقسيم القديم (بربرية وبلاد الجريد) لا الحدود الحديثة.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b84916035' },
    { id: 'gallica-madagascar-grandidier-1884', collectionId: 'gallica', kind: 'map', title: '«مدغشقر» بحسب أعمال ألفريد غرانديدي', creator: 'ألفريد غرانديدي؛ رسم ألكسندر فيلمين', date: '1884', lang: 'فرنسية', rights: GALLICA_RIGHTS, note: 'خريطة مدغشقر بحسب أعمال ألفريد غرانديدي، رسمها ألكسندر فيلمين، 1884؛ تُقرأ في سياق التوسع الفرنسي في الجزيرة.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b53022847b' },
    { id: 'gallica-cape-1752', collectionId: 'gallica', kind: 'map', title: '«مخطط رأس الرجاء الصالح» (Plan du Cap de Bonne Espérance)', date: '1752', lang: 'فرنسية', rights: GALLICA_RIGHTS, note: 'مخطط موضعي للميناء والرأس في منتصف القرن 18 بمقياس محلي، لا خريطة إقليمية للجنوب الأفريقي.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b531685074' },
    { id: 'gallica-sanson-haute-ethiopie-1655', collectionId: 'gallica', kind: 'map', title: '«إثيوبيا العليا: مملكة الأحباش والنوبة والزنجبار» (Haute Ethiopie)', creator: 'نيكولا سانسون', date: '1655', lang: 'فرنسية', rights: GALLICA_RIGHTS, note: 'تقسيم داخلي لشرق أفريقيا في القرن 17، يعكس معرفة أوروبية غير مباشرة بالمنطقة.', url: 'https://gallica.bnf.fr/ark:/12148/btv1b8459538d' },
    { id: 'gallica-delisle-egypte-nubie-1707', collectionId: 'gallica', kind: 'map', title: '«خريطة مصر والنوبة والحبشة» (Carte de l’Egypte, de la Nubie, de l’Abyssinie)', creator: 'غيوم دي ليل؛ حفر ف. دي روزييه', date: '1707', lang: 'فرنسية', rights: GALLICA_RIGHTS, note: 'وادي النيل من الدلتا إلى الحبشة ضمن خريطة أوسع تشمل ممالك غرب أفريقيا والجزيرة العربية (بحسب وصف مكتبة الكونغرس لنسخة منها).', url: 'https://gallica.bnf.fr/ark:/12148/btv1b530529125' },
    { id: 'ia-bakri-1857', collectionId: 'internet-archive', kind: 'book', title: 'المغرب في ذكر بلاد إفريقية والمغرب، من كتاب المسالك والممالك', creator: 'أبو عبيد البكري (القرن 11)؛ نشر النص العربي دي سلان', date: '1857', lang: 'عربية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'من أقدم الأوصاف الجغرافية العربية المفصلة الباقية لشمال وغرب أفريقيا وطرقها.', url: 'https://archive.org/details/in.ernet.dli.2015.322975' },
    { id: 'ia-crowther-1859', collectionId: 'internet-archive', kind: 'book', title: 'الإنجيل على ضفاف النيجر: يوميات وإشعارات المبشرين الأفارقة المرافقين لبعثة النيجر (The Gospel on the Banks of the Niger)', creator: 'صمويل كروثر وجون كريستوفر تايلور', date: '1859', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'يوميات بقلم مبشرين أفارقة، منهم كروثر أول أسقف أفريقي في الكنيسة الأنجليكانية.', url: 'https://archive.org/details/gospelonbanksofn00crow' },
    { id: 'ia-reindorf-1895', collectionId: 'internet-archive', kind: 'book', title: 'تاريخ ساحل الذهب وأشانتي، مبني على التقاليد والوقائع التاريخية (History of the Gold Coast and Asante)', creator: 'كارل كريستيان رايندورف', date: '1895', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'تاريخ غانا بقلم قس ومؤرخ من شعب الغا، يعتمد الروايات المحلية.', url: 'https://archive.org/details/historyofgoldcoa00rein' },
    { id: 'ia-hayford-1911', collectionId: 'internet-archive', kind: 'book', title: 'إثيوبيا مطلقة القيود: دراسات في تحرر العرق (Ethiopia Unbound)', creator: 'جوزيف إفرايم كاسلي هايفورد', date: '1911', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'من نصوص النهضة الأفريقية المبكرة بقلم محامٍ ومفكر غاني.', url: 'https://archive.org/details/ethiopiaunbounds00hayf' },
    { id: 'ia-tantara-1908', collectionId: 'internet-archive', kind: 'book', title: 'تانتارا ني أندريانا إيتو مدغشقر: وثائق تاريخية من المخطوطات المالاغاشية (Tantara ny andriana eto Madagascar)', creator: 'فيكتورين مالزاك وفرانسوا كاليه؛ الأكاديمية المالاغاشية، أنتاناناريفو', date: '1908', lang: 'مالاغاشية (بعنوان فرنسي فرعي)', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق بحسب سجل أرشيف الإنترنت.', note: 'نصوص تاريخية منقولة عن مخطوطات مالاغاشية، بحسب عنوان الكتاب.', url: 'https://archive.org/details/tantaramyandria00antagoog' },
    { id: 'ia-hayford-1903', collectionId: 'internet-archive', kind: 'book', title: 'المؤسسات الأصلية في ساحل الذهب، مع ملاحظات على سياسة إمبراطورية سليمة (Gold Coast Native Institutions)', creator: 'جوزيف إفرايم كاسلي هايفورد', date: '1903', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'دراسة قانونية مبكرة بقلم محامٍ غاني عن مؤسسات الحكم المحلي، تسبق كتابه «إثيوبيا مطلقة القيود» (1911) المدرج أعلاه.', url: 'https://archive.org/details/cu31924024985586' },
    { id: 'ia-cugoano-1787', collectionId: 'internet-archive', kind: 'book', title: 'أفكار ومشاعر في شر تجارة العبيد والاتجار بالبشر (Thoughts and Sentiments on the Evil and Wicked Traffic of the Slavery and Commerce of the Human Species)', creator: 'أوتوباه كوجوانو', date: '1787', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'نص مناهض لتجارة العبيد بقلم كاتب من أصل أفريقي وُلد في غانا الحالية واختُطف في الثالثة عشرة (متحف لندن)؛ يطالب بإنهاء التجارة لا بتحسينها.', url: 'https://archive.org/details/thoughtssentimen00cugo' },
    { id: 'ia-sancho-1784', collectionId: 'internet-archive', kind: 'book', title: 'رسائل إغناطيوس سانشو الأفريقي، مع مذكرات عن حياته', creator: 'إغناطيوس سانشو؛ مقدمة جوزيف جيكل', date: '1784', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'رسائل كاتب وموسيقي من أصل أفريقي في لندن القرن 18؛ الطبعة الأولى 1782 وهذه طبعة 1784 في مجلد واحد.', url: 'https://archive.org/details/lettersoflateign00sanc_0' },
    { id: 'ia-campbell-1861', collectionId: 'internet-archive', kind: 'book', title: 'حج إلى وطني الأم: رحلة بين الإيبا واليوروبا في وسط أفريقيا 1859–1860 (A Pilgrimage to My Motherland)', creator: 'روبرت كامبل', date: '1861', lang: 'إنجليزية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'بقلم روبرت كامبل (1829–1884)، مولود في جامايكا، رافق مارتن ديلاني في بعثته إلى يوروبالاند 1859–1860 ثم استقر في لاغوس؛ شهادته من داخل مجتمعي الإيبا واليوروبا.', url: 'https://archive.org/details/pilgrimagetomymo00camp' },
    { id: 'ia-maqrizi-khitat-1911', collectionId: 'internet-archive', kind: 'book', title: 'المواعظ والاعتبار بذكر الخطط والآثار (الخطط المقريزية)، المجلد الأول — النص العربي', creator: 'أحمد بن علي المقريزي (ت. 1442)؛ نشره المعهد الفرنسي للآثار الشرقية بالقاهرة', date: '1911', lang: 'عربية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'أوسع وصف طبوغرافي وتاريخي لمصر في العصر المملوكي؛ النص للمقريزي وطبعة القاهرة 1911 هي تحقيق المعهد الفرنسي.', url: 'https://archive.org/details/MIFAO30' },
    { id: 'ia-ibn-jubayr-1852', collectionId: 'internet-archive', kind: 'book', title: 'رحلة ابن جبير — النص العربي', creator: 'محمد بن أحمد بن جبير (ت. 1217)؛ بتحقيق وليم رايت', date: '1852', lang: 'عربية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق.', note: 'يوميات رحلة من غرناطة إلى الحجاز مرورًا بمصر والبحر الأحمر؛ وصف معاصر لمصر في العصر الأيوبي.', url: 'https://archive.org/details/rilatalktibibnju00ibnjuoft' },
    { id: 'ia-maqrizi-abyssinia-1790', collectionId: 'internet-archive', kind: 'book', title: '«تاريخ ملوك الإسلام في الحبشة» للمقريزي، مع وصف أبو الفداء لبلاد السودان', creator: 'أحمد بن علي المقريزي (ت. 1442)', date: '1790', lang: 'عربية ولاتينية', rights: 'نسخة ممسوحة؛ العمل منقضي الحقوق (علامة الملك العام).', note: 'طبع في لايدن بنص عربي وترجمة لاتينية؛ من أوائل مداخل التاريخ الإثيوبي إلى الدراسات الأوروبية.', url: 'https://archive.org/details/bub_gb_ElbmhBsz_RQC' },
    { id: 'lens-pra-river-1890s', collectionId: 'africa-lens', kind: 'photo', title: '«رجل الطب يخاطب روح الفتيش نيابة عن نساء قرية على نهر برا» — ساحل الذهب', creator: 'مكتب المستعمرات البريطاني (CO 1069/34)', date: 'تسعينيات القرن 19', lang: 'إنجليزية', rights: 'رخصة الحكومة المفتوحة OGL v1.0.', note: 'التعليق هو الوصف الأصلي في الأرشيف، وغانا الحالية هي موضع الصورة.', url: 'https://commons.wikimedia.org/wiki/File:The_National_Archives_UK_-_CO_1069-34-87-1-001.jpg' },
];

export const atlasLibraryEntries: AtlasLibraryEntry[] = [
    /* ---------- خرائط ---------- */
    {
        id: 'afriterra', ar: 'مكتبة أفريتيرا الخرائطية', en: 'Afriterra — The Cartographic Free Library',
        group: 'maps', org: 'مؤسسة أفريتيرا (غير ربحية)',
        scope: 'مكتبة متخصصة كليًا في الخريطة الأفريقية: نحو 5000 خريطة تاريخية للقارة بدقة عالية مع تكبير تفصيلي (Pan & Zoom).',
        period: 'من القرن الخامس عشر إلى العشرين', lang: 'واجهة إنجليزية؛ الخرائط بلغات أوروبية عدة',
        access: 'view',
        accessNote: 'المعاينة والتكبير مجانيان على الموقع؛ شروط إعادة الاستخدام تختلف من خريطة لأخرى وتُذكر معها.',
        url: 'https://afriterra.org/',
    },
    {
        id: 'oldmapsonline', ar: 'خرائط قديمة أونلاين', en: 'Old Maps Online',
        group: 'maps', org: 'بوابة مشتركة بمشاركة مكتبات كبرى',
        scope: 'فهرس بحث جغرافي: تحدد المكان على خريطة العالم فيظهر لك كل الخرائط التاريخية المتاحة له من مكتبات متعددة، منها أقسام أفريقية كبيرة.',
        period: 'خرائط من قرون متعددة', lang: 'واجهة إنجليزية',
        access: 'view',
        accessNote: 'البوابة مجانية؛ التحميل وإعادة الاستخدام يتبعان سياسة المكتبة المالكة لكل خريطة.',
        url: 'https://www.oldmapsonline.org/',
    },
    {
        id: 'rumsey', ar: 'مجموعة ديفيد رمزي للخرائط التاريخية', en: 'David Rumsey Map Collection',
        group: 'maps', org: 'ديفيد رمزي، بالشراكة مع جامعة ستانفورد',
        scope: 'من أضخم مجموعات الخرائط المتاحة مجانًا بدقة عالية في العالم، وبها قسم واسع لخرائط أفريقيا التاريخية يمكن استعراضه بالبحث عن اسم الدولة أو المنطقة.',
        period: 'من القرن السادس عشر إلى العشرين', lang: 'إنجليزية',
        access: 'view',
        accessNote: 'المعاينة عالية الدقة مجانية؛ بعض المواد لها رخص إعادة استخدام محددة مذكورة مع كل خريطة. الموقع تفاعلي ويحتاج متصفحًا حديثًا.',
        url: 'https://www.davidrumsey.com/',
    },
    /* ---------- أرشيفات ---------- */
    {
        id: 'eap', ar: 'برنامج الأرشيفات المهددة بالاندثار', en: 'Endangered Archives Programme (EAP)',
        group: 'archives', org: 'المكتبة البريطانية، بتمويل من مؤسسة أركاديا',
        scope: 'يرقمن أرشيفات مهددة بالتلف حول العالم ويعيد نسخة إلى أصحابها محليًا. تغطيته الأفريقية واسعة: مخطوطات وسجلات وصور وصحف من دول عدة بينها مالي وإثيوبيا والسنغال.',
        period: 'مواد من قرون متعددة', lang: 'واجهة إنجليزية؛ المواد بلغاتها الأصلية',
        access: 'view',
        accessNote: 'المواد المرقمنة متاحة للاطلاع المجاني على الموقع، وتبقى ملكيتها لأصحابها الأصليين.',
        url: 'https://eap.bl.uk/',
    },
    {
        id: 'disa', ar: 'أرشيف الابتكار الرقمي لجنوب أفريقيا (ديزا)', en: 'Digital Innovation South Africa (DISA)',
        group: 'archives', org: 'جامعة كوازولو ناتال ومؤسسات جنوب أفريقية',
        scope: 'أرشيف رقمي لتاريخ جنوب أفريقيا وبخاصة كفاح التحرر ضد الفصل العنصري: وثائق وصحف ومنشورات الحركات.',
        access: 'view', countries: ['جنوب أفريقيا'],
        url: 'https://disa.ukzn.ac.za/',
    },
    {
        id: 'saha', ar: 'أرشيف تاريخ جنوب أفريقيا (ساها)', en: 'South African History Archive (SAHA)',
        group: 'archives', org: 'مؤسسة أرشيف مستقلة، جوهانسبرغ',
        scope: 'أرشيف مستقل يوثق حركات حقوق الإنسان ومقاومة الفصل العنصري: ملصقات وصور وأوراق منظمات، مع معروضات رقمية على الموقع.',
        access: 'mixed',
        accessNote: 'بعض المجموعات معروضة على الموقع وبعضها يُطلب من الأرشيف مباشرة.',
        countries: ['جنوب أفريقيا'],
        url: 'https://www.saha.org.za/',
    },
    {
        id: 'aaa-msu', ar: 'أرشيف الناشطين الأفارقة', en: 'African Activist Archive',
        group: 'archives', org: 'جامعة ولاية ميشيغان',
        scope: 'يوثق نشاط المتضامنين الأمريكيين مع أفريقيا من الخمسينيات إلى التسعينيات: منشورات وصور وشهادات حركات دعم التحرر ومناهضة الفصل العنصري.',
        period: 'الخمسينيات إلى التسعينيات', lang: 'إنجليزية',
        access: 'view',
        url: 'https://africanactivist.msu.edu/',
    },
    {
        id: 'overcoming-apartheid', ar: 'جنوب أفريقيا: تجاوز الفصل العنصري وبناء الديمقراطية', en: 'South Africa: Overcoming Apartheid, Building Democracy',
        group: 'archives', org: 'جامعة ولاية ميشيغان',
        scope: 'وحدات تعليمية ومقابلات مصورة مع مناضلين ضد الفصل العنصري، مرتبة زمنيًا وموضوعيًا.',
        access: 'view', countries: ['جنوب أفريقيا'],
        url: 'https://overcomingapartheid.msu.edu/',
    },
    {
        id: 'bmarchives', ar: 'أرشيف بعثة بازل', en: 'Basel Mission Archives (BM Archives)',
        group: 'archives', org: 'بعثة بازل / ميشن 21، سويسرا',
        scope: 'أرشيف بعثة تبشيرية سويسرية نشطة منذ 1815: صور وخرائط ومراسلات من غانا والكاميرون ونيجيريا وغيرها.',
        period: 'القرنان التاسع عشر والعشرون', lang: 'ألمانية وإنجليزية',
        access: 'registration',
        accessNote: 'التصفح الأساسي متاح، وبعض المواد أو التحميل قد يتطلب تسجيلًا مجانيًا.',
        context: 'مواد أُنتجت من منظور تبشيري أوروبي: توثق الحياة اليومية بثراء لكن بعين صنّاعها.',
        url: 'https://www.bmarchives.org/',
    },
    {
        id: 'vhmml', ar: 'مكتبة هيل الرقمية للمخطوطات', en: 'HMML — Virtual Hill Museum & Manuscript Library',
        group: 'archives', org: 'متحف ومكتبة هيل للمخطوطات',
        scope: 'من أكبر مشاريع رقمنة المخطوطات المهددة في العالم، وتشمل المخطوطات العربية في غرب أفريقيا (مشروع تمبكتو/سافاما في مالي) والمخطوطات الإثيوبية المسيحية.',
        period: 'مخطوطات من قرون متعددة', lang: 'واجهة إنجليزية؛ المخطوطات بالعربية والجعزية وغيرهما',
        access: 'registration',
        accessNote: 'قاعة الاطلاع الرقمية تتطلب حسابًا مجانيًا.',
        countries: ['مالي', 'إثيوبيا'],
        url: 'https://www.vhmml.org/',
    },
    {
        id: 'memoria-africa', ar: 'ذكريات أفريقيا والشرق', en: 'Memórias de África e do Oriente',
        group: 'archives', org: 'جامعة أفييرو بالتعاون مع أرشيفات برتغالية',
        scope: 'صور وأفلام من المستعمرات البرتغالية السابقة: موزمبيق وأنغولا وغينيا بيساو وساو تومي وبرينسيبي والرأس الأخضر.',
        period: 'الحقبة الاستعمارية البرتغالية', lang: 'برتغالية',
        access: 'view',
        context: 'مواد أُنتجت في الحقبة الاستعمارية وبعضها دعائي بطبيعته؛ تُقرأ في سياقها لا كسرد محايد.',
        countries: ['موزمبيق', 'أنغولا', 'غينيا بيساو', 'ساو تومي وبرينسيبي', 'الرأس الأخضر'],
        url: 'https://memoria-africa.ua.pt/',
    },
    {
        id: 'crl-camp', ar: 'فهرس مركز مكتبات البحوث — مشروع المواد الأفريقية التعاوني', en: 'CRL Catalog — Cooperative Africana Materials Project (CAMP)',
        group: 'archives', org: 'مركز مكتبات البحوث، شيكاغو',
        scope: 'مشروع تعاوني بين مكتبات لحفظ الصحف والوثائق والأرشيفات الأفريقية النادرة ميكروفيلميًا ورقميًا؛ فهرسه يفصّل المقتنيات دولةً دولة.',
        access: 'catalogue',
        accessNote: 'الفهرس مفتوح للجميع؛ الوصول الرقمي الكامل غالبًا عبر المكتبات الأعضاء.',
        url: 'https://catalog.crl.edu/',
    },
    {
        id: 'africa-lens', ar: 'أفريقيا عبر العدسة: صور مكتب المستعمرات البريطاني', en: 'Africa Through a Lens (Colonial Office CO 1069)',
        group: 'archives', org: 'الأرشيف الوطني البريطاني، بالنسخ على ويكيميديا كومنز',
        scope: 'صور سلسلة CO 1069 الرسمية بمكتب المستعمرات البريطاني: مشاهد من المستعمرات الأفريقية من القرن التاسع عشر إلى الستينيات، منشورة برخص مفتوحة.',
        period: 'القرن 19 إلى الستينيات', lang: 'إنجليزية',
        access: 'open',
        context: 'صور رسمية استعمارية تعكس زاوية الإدارة البريطانية واختياراتها.',
        url: 'https://commons.wikimedia.org/wiki/Category:Images_from_the_Africa_Through_a_Lens_project',
    },
    {
        id: 'qdl', ar: 'المكتبة الرقمية القطرية', en: 'Qatar Digital Library',
        group: 'archives', org: 'مكتبة قطر الوطنية بالشراكة مع المكتبة البريطانية',
        scope: 'سجلات مكتب الهند البريطاني وما يتصل بها من وثائق عن شرق أفريقيا: زنجبار وتجارة المحيط الهندي وقمع تجارة الرقيق والاستكشاف، بواجهة عربية كاملة.',
        period: 'القرنان 19 و20', lang: 'عربية وإنجليزية',
        access: 'open',
        context: 'سجلات إدارية إمبراطورية بريطانية تُقرأ بوصفها وثائق صانع قرار لا سردًا محايدًا.',
        countries: ['تنزانيا'],
        url: 'https://www.qdl.qa/en',
    },
    {
        id: 'wits-hp', ar: 'الأوراق التاريخية بجامعة ويتواترسراند', en: 'Historical Papers Research Archive, Wits University',
        group: 'archives', org: 'جامعة ويتواترسراند، جوهانسبرغ',
        scope: 'من أغنى أرشيفات جنوب أفريقيا: أوراق أحزاب ونقابات وشخصيات وصحف، وبعض المجموعات مرقمنة ومتاحة على الموقع.',
        access: 'mixed', countries: ['جنوب أفريقيا'],
        url: 'https://www.wits.ac.za/historicalpapers/',
    },
    /* ---------- كتب ودوريات ---------- */
    {
        id: 'loc-country-studies', ar: 'دراسات الدول — مكتبة الكونغرس', en: 'Country Studies — Library of Congress',
        group: 'books', org: 'قسم البحوث الفيدرالي بمكتبة الكونغرس',
        scope: 'ثمانون كتابًا إلكترونيًا مجانيًا عن دول العالم، منها دول أفريقية كثيرة: التاريخ والمجتمع والاقتصاد والسياسة والمؤسسات في كتاب واحد لكل دولة.',
        lang: 'إنجليزية',
        access: 'open',
        context: 'أُعدت الكتب بتمويل من الجيش الأمريكي أواخر القرن العشرين: مدخل عام مفيد لكنه يحمل زاوية صنّاعه وزمنه.',
        url: 'https://www.loc.gov/collections/country-studies/about-this-collection/',
    },
    {
        id: 'persee', ar: 'برسيه', en: 'Persée',
        group: 'books', org: 'منصة وطنية فرنسية للنشر العلمي المفتوح',
        scope: 'أعداد كاملة من دوريات علمية فرنسية مجانًا، بينها دوريات أفريقانية رئيسية مثل Cahiers d’Études africaines وJournal des Africanistes.',
        lang: 'فرنسية',
        access: 'open',
        url: 'https://www.persee.fr/',
    },
    {
        id: 'ajol', ar: 'المجلات الأفريقية على الإنترنت', en: 'African Journals Online (AJOL)',
        group: 'books', org: 'منظمة غير ربحية تعمل منذ 1998',
        scope: 'منصة تجمع دوريات محكّمة صادرة داخل أفريقيا من 40 دولة، أوضحها تمثيلًا نيجيريا وجنوب أفريقيا وكينيا وإثيوبيا؛ بعض المقالات مجاني وبعضها مدفوع حسب الدورية.',
        lang: 'إنجليزية أساسًا',
        access: 'mixed',
        url: 'https://www.ajol.info/',
    },
    {
        id: 'scielo-za', ar: 'سايلو جنوب أفريقيا', en: 'SciELO South Africa',
        group: 'books', org: 'مكتبة سايلو بالتعاون مع أكاديمية العلوم الجنوب أفريقية',
        scope: 'دوريات جنوب أفريقية محكّمة بوصول حر كامل النص في العلوم والطب والعلوم الاجتماعية.',
        access: 'open', countries: ['جنوب أفريقيا'],
        url: 'https://www.scielo.org.za/',
    },
    {
        id: 'abc', ar: 'تجمّع الكتب الأفريقية', en: 'African Books Collective',
        group: 'books', org: 'مبادرة يملكها ناشرون أفارقة مستقلون',
        scope: 'منصة توزيع لكتب ناشرين أفارقة: فهرس واسع بالإصدارات الأفريقية الحديثة في العلوم الاجتماعية والتاريخ والأدب.',
        lang: 'إنجليزية',
        access: 'catalogue',
        accessNote: 'الفهرسة والتصفح مجانيان؛ الكتب نفسها تُشترى أو تُطلب عبر المكتبات.',
        url: 'https://www.africanbookscollective.com/',
    },
    {
        id: 'codesria', ar: 'مجلس تنمية البحوث الاجتماعية في أفريقيا (كوديسريا)', en: 'CODESRIA',
        group: 'books', org: 'مجلس بحثي قاري مقره داكار',
        scope: 'من أعرق مؤسسات البحث الاجتماعي في القارة؛ ينشر كتبًا ودوريات عن قضايا أفريقيا، وكثير من إصداراته متاح مجانًا بصيغة PDF على موقعه.',
        lang: 'إنجليزية وفرنسية',
        access: 'mixed', countries: ['السنغال'],
        url: 'https://codesria.org/',
    },
    {
        id: 'africabib', ar: 'أفريكابيب', en: 'AfricaBib',
        group: 'books', org: 'مشروع ببليوغرافي مستقل',
        scope: 'قواعد ببليوغرافية مجانية متخصصة في الدراسات الأفريقية، مع قواعد فرعية لموضوعات مثل المرأة في أفريقيا والإسلام في أفريقيا والمياه.',
        access: 'open',
        url: 'https://www.africabib.org/',
    },
    /* ---------- مكتبات ومجموعات عامة ---------- */
    {
        id: 'gallica', ar: 'مكتبة غاليكا الرقمية', en: 'Gallica',
        group: 'general', org: 'المكتبة الوطنية الفرنسية (BnF)',
        scope: 'من أكبر المكتبات الرقمية في العالم: كتب وخرائط وصور وصحف، وبها مادة أفريقية ضخمة خاصة عن غرب وشمال أفريقيا الفرنكوفونية وحقبة الاستعمار الفرنسي.',
        period: 'من القرن الخامس عشر حتى اليوم', lang: 'فرنسية أساسًا',
        access: 'open',
        accessNote: 'الاطلاع مجاني، وتحميل كثير من المواد منقضية الحقوق متاح.',
        context: 'جزء كبير من المادة الأفريقية أُنتج في سياق استعماري فرنسي ويحتاج قراءة نقدية.',
        url: 'https://gallica.bnf.fr/',
    },
    {
        id: 'loc-africana', ar: 'المقتنيات الرقمية الأفريقية في مكتبة الكونغرس', en: 'Africana at the Library of Congress — Digital Collections',
        group: 'general', org: 'مكتبة الكونغرس الأمريكية',
        scope: 'دليل يجمع المجموعات الرقمية المتعلقة بأفريقيا في مكتبة الكونغرس: خرائط وصور ومخطوطات وتسجيلات وكتب.',
        lang: 'إنجليزية',
        access: 'open',
        url: 'https://guides.loc.gov/africana/digital',
    },
    {
        id: 'aodl', ar: 'المكتبة الرقمية الأفريقية على الإنترنت', en: 'African Online Digital Library (AODL)',
        group: 'general', org: 'جامعة ولاية ميشيغان بالشراكة مع مؤسسات أفريقية',
        scope: 'مجموعات متعددة الوسائط عن أفريقيا: تسجيلات صوتية وسرد شفهي وفيديو وصور ونصوص، أُنتجت بالشراكة مع جامعات ومؤسسات داخل القارة.',
        lang: 'إنجليزية أساسًا',
        access: 'view',
        url: 'https://aodl.org/collections/',
    },
    {
        id: 'basler', ar: 'ببليوغرافيا بازل الأفريقية', en: 'Basler Afrika Bibliographien',
        group: 'general', org: 'مركز ناميبيا للمصادر ومكتبة الجنوب الأفريقي، بازل',
        scope: 'مكتبة وأرشيف متخصصان في ناميبيا والجنوب الأفريقي: خرائط وملصقات وصور ومطبوعات نادرة مع فهرس إلكتروني.',
        period: 'القرن 19 حتى اليوم', lang: 'ألمانية وإنجليزية',
        access: 'view', countries: ['ناميبيا', 'جنوب أفريقيا'],
        url: 'https://map.baslerafrika.ch/library-holdings/',
    },
    {
        id: 'asc-leiden', ar: 'مركز الدراسات الأفريقية — لايدن', en: 'African Studies Centre Leiden',
        group: 'general', org: 'جامعة لايدن، هولندا',
        scope: 'من أقدم المراكز الأوروبية للدراسات الأفريقية: مكتبة بفهرس مفتوح وقاعدة ملخصات الدراسات الأفريقية ومجموعات رقمية منها الملصقات والصور.',
        lang: 'إنجليزية وهولندية',
        access: 'mixed',
        url: 'https://www.ascleiden.nl/',
    },
    {
        id: 'nai', ar: 'معهد الشمال الأفريقي — أوبسالا', en: 'The Nordic Africa Institute',
        group: 'general', org: 'معهد حكومي سويدي',
        scope: 'مركز بحثي ومكتبة متخصصة في أفريقيا المعاصرة؛ إصداراته البحثية متاحة مجانًا غالبًا، ومكتبته من أغنى المكتبات الأفريقية في أوروبا.',
        lang: 'إنجليزية',
        access: 'mixed',
        url: 'https://nai.uu.se/',
    },
    {
        id: 'sudan-memory', ar: 'ذاكرة السودان (Sudan Memory)', en: 'Sudan Memory',
        group: 'archives', org: 'شراكة بين الأرشيف الوطني السوداني ومؤسسات تراثية أهلية',
        scope: 'مشروع ترقيم انطلق في 2018 لإنقاذ مواد من مجموعات عامة وخاصة سودانية مهددة بالضياع: مخطوطات يعود بعضها للقرن 16، وصحفًا ومجلات وصورًا ووثائق من العهد المهدي، مع صفحة اطلاع لكل مادة بوصفها وبياناتها.',
        period: 'من القرن 16 حتى القرن 20', lang: 'عربية وإنجليزية', access: 'view',
        accessNote: 'المواد للاطلاع على الموقع؛ إعادة الاستخدام التجاري مقيدة حسب صفحة الحقوق في الموقع.',
        context: 'الأصول محفوظة لدى المؤسسات السودانية المالكة، والموقع يعرض النسخ الرقمية بالاتفاق معها.',
        countries: ['السودان'],
        url: 'https://www.sudanmemory.org/',
    },
    {
        id: 'internet-archive', ar: 'أرشيف الإنترنت: كلاسيكيات أفريقية الممسوحة', en: 'Internet Archive — scanned Africana classics',
        group: 'general', org: 'أرشيف الإنترنت بالشراكة مع مكتبات جامعية',
        scope: 'مكتبة رقمية عامة غير متخصصة، لكنها المستضيف القانوني لنسخ ممسوحة من كلاسيكيات منقضية الحقوق عن أفريقيا: كتب الرحلات والتراجم التاريخية، أصلها من مكتبات جامعية.',
        lang: 'حسب الكتاب', access: 'open',
        accessNote: 'الكتب منقضية الحقوق تُقرأ وتُحمَّل مجانًا؛ بعض العناوين الأحدث متاحة للاستعارة المقيدة فقط.',
        url: 'https://archive.org/',
    },
    {
        id: 'ifra', ar: 'المعهد الفرنسي للبحث في أفريقيا — نيجيريا', en: 'IFRA Nigeria',
        group: 'general', org: 'معهد بحثي في جامعة إبادان',
        scope: 'معهد متخصص في نيجيريا وغرب أفريقيا: ينشر دراسات ويحتفظ بمجموعات رقمية ومكتبة متخصصة.',
        lang: 'إنجليزية وفرنسية',
        access: 'view', countries: ['نيجيريا'],
        url: 'https://ifra-nigeria.org/',
    },
    {
        id: 'rmca', ar: 'مكتبة المتحف الملكي لوسط أفريقيا', en: 'Royal Museum for Central Africa — Libraries',
        group: 'general', org: 'المتحف الملكي لوسط أفريقيا، ترفورن (بلجيكا)',
        scope: 'مكتبة ومحفوظات متخصصة في وسط أفريقيا، خاصة الكونغو ورواندا وبوروندي: كتب وخرائط وصور ووثائق بفهارس إلكترونية.',
        lang: 'فرنسية وهولندية وإنجليزية',
        access: 'catalogue',
        accessNote: 'الفهرسة الإلكترونية متاحة؛ الاطلاع الكامل على كثير من المواد في قاعة الاطلاع.',
        context: 'جزء من المجموعات نشأ في الحقبة الاستعمارية البلجيكية.',
        countries: ['جمهورية الكونغو الديمقراطية', 'رواندا', 'بوروندي'],
        url: 'https://www.africamuseum.be/en/research/discover/collections_management/archives_and_documentation/libraries',
    },
];
