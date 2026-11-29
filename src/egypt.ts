import imgPyramids from './photos/all-gizah-pyramids.jpg';
import imgAbuSimbel from './photos/abu-simbel.jpg';
import imgTut from './photos/tutanchamun-maske.jpg';
import imgNile from './photos/n_Nile.jpg';
import imgNileDelta from './photos/n_Nile_Delta.jpg';
import imgKarnak from './photos/egypt-karnak.jpg';
import imgMuseum from './photos/egyptian-museum.jpg';
import imgRasMohammed from './photos/egypt-ras-mohammed.jpg';
import imgWadiHitan from './photos/egypt-wadi-el-hitan.jpg';
import imgKatherine from './photos/egypt-saint-katherine.jpg';
import imgSiwa from './photos/egypt-siwa.jpg';
import imgCitadel from './photos/egypt-citadel.jpg';
import imgSultanHassan from './photos/egypt-sultan-hassan.jpg';
import imgAzhar from './photos/egypt-al-azhar.jpg';
import imgMuizz from './photos/egypt-muizz.jpg';
import imgLibrary from './photos/egypt-library-alexandria.jpg';
import imgZoo from './photos/egypt-giza-zoo.jpg';

export const egyptIntro = 'مصر: دولة في الركن الشمالي الشرقي من أفريقيا، يتبعها شبه جزيرة سيناء في آسيا، فهي دولة عابرة للقارات. مساحتها نحو 1.01 مليون كم²، وعدد سكانها نحو 108 ملايين نسمة في أغسطس 2025 حسب الجهاز المركزي للتعبئة العامة والإحصاء، وهي من أكبر دول القارة سكانًا. يجري فيها نهر النيل شريان الحضارة والزراعة منذ آلاف السنين. هذا القسم دفعة أولى مركزة: الآثار، المحميات الطبيعية، النيل، والقاهرة الإسلامية ومعالم أخرى، وليس تغطية كاملة لكل ما يتعلق بمصر.';

export const egyptRefs = [
    { label: 'يونسكو: Memphis and its Necropolis – the Pyramid Fields from Giza to Dahshur (1980)', href: 'https://whc.unesco.org/en/list/86' },
    { label: 'يونسكو: Ancient Thebes with its Necropolis (1979)', href: 'https://whc.unesco.org/en/list/87' },
    { label: 'يونسكو: Nubian Monuments from Abu Simbel to Philae (1979)', href: 'https://whc.unesco.org/en/list/88' },
    { label: 'يونسكو: Historic Cairo (1979)', href: 'https://whc.unesco.org/en/list/89' },
    { label: 'يونسكو: Saint Catherine Area (2002)', href: 'https://whc.unesco.org/en/list/954' },
    { label: 'يونسكو: Wadi Al-Hitan, Whale Valley (2005)', href: 'https://whc.unesco.org/en/list/1186' },
    { label: 'الأهرام (عن الجهاز المركزي للتعبئة العامة والإحصاء): سكان مصر يبلغون 108 ملايين (أغسطس 2025)', href: 'https://english.ahram.org.eg/NewsContent/1/64/551316/Egypt/Society/Egypts-population-reaches--million-CAPMAS.aspx' },
    { label: 'المتحف المصري الكبير: القناع الذهبي لتوت عنخ آمون (قاعات توت عنخ آمون)', href: 'https://gem.eg/en/collection/artefacts/the-golden-burial-mask-of-tutankhamun' },
];

export type EgyptEntry = { en: string; ar: string; body: string };

export const egyptGroups: { heading: string; sub: string; items: EgyptEntry[] }[] = [
    {
        heading: 'الآثار والحضارة', sub: 'Antiquities',
        items: [
            { en: 'Giza Pyramids', ar: 'أهرامات الجيزة', body: 'أهرامات خوفو وخفرع ومنكورع على هضبة الجيزة، ضمن موقع «ممفيس ومقابرها» المسجل في قائمة التراث العالمي سنة 1979. هرم خوفو أقدم عجائب الدنيا السبع والوحيدة الباقية، وكان أطول بناء في العالم لأكثر من 3,800 سنة.' },
            { en: 'Abu Simbel', ar: 'معبد أبو سمبل', body: 'معبدان منحوتان في الصخر بناهما رمسيس الثاني في القرن الثالث عشر قبل الميلاد بجنوب مصر. نُقلا في الستينيات في مشروع إنقاذ دولي بقيادة اليونسكو قبل قيام السد العالي، ويقعان ضمن موقع «الآثار النوبية من أبو سمبل إلى فيلة».' },
            { en: 'Tutankhamun Mask', ar: 'قناع توت عنخ آمون', body: 'القناع الذهبي للملك الشاب توت عنخ آمون (الأسرة الثامنة عشرة، نحو 1323 ق.م)، من أشهر القطع الأثرية في العالم. ظل في المتحف المصري بالتحرير نحو قرن، ثم انتقل مع مقتنيات الملك في أكتوبر 2025 إلى المتحف المصري الكبير بالجيزة حيث يُعرض الآن في قاعات توت عنخ آمون.' },
            { en: 'Karnak', ar: 'معبد الكرنك', body: 'مجمع معابد الأقصر الأكبر، بُني على نحو ألفي سنة من عهد الدولة الوسطى إلى العصر البطلمي، وقاعته الأعمدية الكبرى من أشهر آثار العالم. يقع ضمن موقع «طيبة القديمة ومقابرها».' },
            { en: 'Egyptian Museum', ar: 'المتحف المصري بالتحرير', body: 'افتُتح سنة 1902 ويضم أكبر مجموعة آثار فرعونية في العالم. ظل يضم مقتنيات مقبرة توت عنخ آمون حتى انتقالها سنة 2025 إلى المتحف المصري الكبير، وما زالت قاعاته تستقبل الزوار بباقي مقتنياته.' },
        ],
    },
    {
        heading: 'المحميات الطبيعية', sub: 'Natural reserves',
        items: [
            { en: 'Ras Mohammed', ar: 'محمية رأس محمد', body: 'أول محمية طبيعية في مصر (أُعلنت سنة 1983)، عند رأس شبه جزيرة سيناء بين خليجَي السويس والعقبة، وتشتهر بالشعاب المرجانية والحياة البحرية في البحر الأحمر.' },
            { en: 'Wadi El-Hitan', ar: 'وادي الحيتان', body: '«وادي الحيتان» في الصحراء الغربية: موقع تراث عالمي منذ 2005، يحفظ هياكل حيتان بدائية بأطراف خلفية تُظهر انتقال الحيتان من البر إلى البحر قبل نحو 40 مليون سنة، ويصفه موقع اليونسكو بأنه أهم موقع في العالم لهذه المرحلة من تطور الحيتان.' },
            { en: 'Saint Katherine', ar: 'منطقة سانت كاترين', body: 'دير سانت كاترين عند سفح جبل موسى في جنوب سيناء، من أقدم الأديرة العاملة في العالم (القرن السادس الميلادي)، والمنطقة كلها مسجلة تراثًا عالميًا منذ 2002.' },
            { en: 'Siwa', ar: 'واحة سيوة', body: 'واحة معزولة في الصحراء الغربية قرب الحدود الليبية، بها معبد آمون الذي زاره الإسكندر الأكبر، وعيون طبيعية مثل «حمام كليوباترا»، وثقافة أمازيغية سيوية مميزة.' },
        ],
    },
    {
        heading: 'النيل', sub: 'The Nile',
        items: [
            { en: 'Nile', ar: 'نهر النيل', body: 'يُعد تقليديًا أطول أنهار العالم (نحو 6,650 كم)، ومصر هي «مصبّ» حوض النيل الذي تجمعه روافد من إثيوبيا وبحيرة فيكتوريا؛ مزيد من التفاصيل وصراعات المياه في قسم «صراعات الأنهار».' },
            { en: 'Nile Delta', ar: 'دلتا النيل', body: 'دلتا واسعة بين فرعي رشيد ودمياط، من أكثر أراضي القارة خصوبة وأكثرها كثافة سكانية، وتحاذيها من الشمال بحيرات ساحلية شديدة الأهمية للطيور المهاجرة.' },
        ],
    },
    {
        heading: 'القاهرة الإسلامية', sub: 'Islamic Cairo',
        items: [
            { en: 'Cairo Citadel', ar: 'قلعة صلاح الدين', body: 'قلعة على جبل المقطم بناها صلاح الدين الأيوبي ابتداءً من سنة 1176م، وظلت مقرًا للحكم قرونًا، وتضم مسجد محمد علي البازلركي الطراز (القرن التاسع عشر). تقع ضمن موقع «القاهرة التاريخية» المسجل في التراث العالمي سنة 1979.' },
            { en: 'Sultan Hassan', ar: 'مسجد ومدرسة السلطان حسن', body: 'من أعظم عمائر العصر المملوكي (1356–1363م)، مقابل مسجد الرفاعي في ميدان صلاح الدين بالقاهرة التاريخية.' },
            { en: 'Al-Azhar', ar: 'الأزهر الشريف', body: 'أسسه الفاطميون مسجدًا سنة 970–972م مع تأسيس القاهرة نفسها، وتحول إلى جامع علم يُوصف بأنه من أقدم مؤسسات التعليم العالي المستمرة في العالم، وما زال المرجعية الدينية السنية الأولى في مصر.' },
            { en: 'Muizz Street', ar: 'شارع المعز لدين الله', body: 'الشريط التاريخي الأصلي للقاهرة الفاطمية، يضم أكبر تجمع للعمائر الإسلامية المتوسطة في القاهرة التاريخية المسجلة في التراث العالمي.' },
        ],
    },
    {
        heading: 'مكتبات وحدائق', sub: 'Institutions',
        items: [
            { en: 'Library of Alexandria', ar: 'مكتبة الإسكندرية الحديثة', body: 'افتُتحت سنة 2002 إحياءً لمكتبة الإسكندرية القديمة، وتضم ملايين الكتب ومتاحف ومكتبة رقمية، بشراكة مع اليونسكو ودول عديدة.' },
            { en: 'Giza Zoo', ar: 'حديقة حيوان الجيزة', body: 'افتُتحت سنة 1891 في عهد الخديوي إسماعيل، وكانت من أبرز حدائق الحيوان في المنطقة في القرن العشرين، وتضم معالم تاريخية مثل كشك الشاي وجسورها المعلقة.' },
        ],
    },
];

export const egyptPhotos: Record<string, { img: string; note: string; credit: string; file: string }> = {
    'Giza Pyramids': { img: imgPyramids, note: '', credit: 'Ricardo Liberato · CC BY-SA 2.0', file: 'All_Gizah_Pyramids.jpg' },
    'Abu Simbel': { img: imgAbuSimbel, note: '', credit: 'Arian Zwegers · CC BY 2.0', file: '' },
    'Tutankhamun Mask': { img: imgTut, note: '', credit: 'MykReeve · CC BY-SA 3.0', file: 'Tutanchamun_Maske.jpg' },
    'Karnak': { img: imgKarnak, note: '', credit: 'Ovedc · CC BY-SA 4.0', file: 'By_ovedc_-_Karnak_temple_complex_-_29.jpg' },
    'Egyptian Museum': { img: imgMuseum, note: '', credit: 'Diego Delso · CC BY-SA 3.0', file: 'Facade_of_the_Egyptian_Museum,_Tahrir_Square,_Cairo,_Egypt1.jpg' },
    'Ras Mohammed': { img: imgRasMohammed, note: 'ساحل المحمية على البحر الأحمر', credit: 'Валерий Дед (Valeriy Ded) · CC BY 3.0', file: 'Ras_Mohamed_National_Park_-_panoramio.jpg' },
    'Wadi El-Hitan': { img: imgWadiHitan, note: 'هيكل حوت دورودون {Dorudon} في موقعه', credit: 'Christoph Rohner · CC BY-SA 3.0', file: 'Dorudon_atrox_fossil_at_Wadi_El-Hitan,_Egypt,_March_2008.jpg' },
    'Saint Katherine': { img: imgKatherine, note: '', credit: 'Berthold Werner · CC BY-SA 3.0', file: 'Katharinenkloster_Sinai_BW_2.jpg' },
    'Siwa': { img: imgSiwa, note: '«حمام كليوباترا» في الواحة', credit: 'Vyacheslav Argenberg · CC BY 4.0', file: "Siwa_Oasis,_Cleopatra's_Bath,_Egypt.jpg" },
    'Nile': { img: imgNile, note: '', credit: 'Fiktube · CC BY-SA 4.0', file: 'Beautiful_nature_along_Nile_River_01.jpg' },
    'Nile Delta': { img: imgNileDelta, note: 'صورة أقمار صناعية (لاندسات) بألوان زائفة', credit: 'NASA · Public domain', file: 'Nile_delta_landsat_false_color.jpg' },
    'Cairo Citadel': { img: imgCitadel, note: '', credit: 'Jorge Láscar · CC BY 2.0', file: 'Cairo_Citadel_(14609337708).jpg' },
    'Sultan Hassan': { img: imgSultanHassan, note: '', credit: 'Berthold Werner · CC BY 3.0', file: 'Kairo_Sultan_Hassan_Moschee_BW_1.jpg' },
    'Al-Azhar': { img: imgAzhar, note: 'فناء الجامع الأزهر', credit: 'CumaliOnal · CC BY-SA 4.0', file: 'Architectural_views_and_courtyard_details_of_the_Al-Azhar_Mosque_in_Cairo_01.jpg' },
    'Muizz Street': { img: imgMuizz, note: 'حارة عند تقاطع شارع المعز', credit: 'Marsupium · CC BY 4.0', file: 'Al_Qasby_Alley_at_the_corner_with_Muizz_Street_01.jpg' },
    'Library of Alexandria': { img: imgLibrary, note: '', credit: 'Hassan Hamdy wahidy · Public domain', file: 'Bibliotheca_Alexandrina_GLAM_EGY_01.jpg' },
    'Giza Zoo': { img: imgZoo, note: '', credit: 'Hatem Moushir · CC BY-SA 3.0', file: 'Giza_Zoo_by_Hatem_Moushir_201.JPG' },
};
