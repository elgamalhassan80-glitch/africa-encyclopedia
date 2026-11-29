import React from 'react';
import { Callout, Caption, Heading, Paragraph, TextLink } from '@instinct/files';
import m_elephant1960 from './photos/hunt/elephant_hunt_1960.jpg';
import m_lion1909 from './photos/hunt/lion_dead_1909.jpg';
import m_hippo from './photos/hunt/hippo_dead_crop.jpg';
import m_rhino1905 from './photos/hunt/rhino_hunt_1905.jpg';
import m_leopard from './photos/hunt/leopard_hunting.jpg';
import m_hemingway from './photos/hunt/hemingway_buffalo.jpg';
import m_buffalo from './photos/hunt/buffalo_trophy.jpg';
import m_buck from './photos/hunt/buck_shot.jpg';
import m_somaliland from './photos/hunt/somaliland_trophy_1899.jpg';
import m_buffaloTz from './photos/hunt/buffalo_tz_2016.jpg';
import m_blesbok from './photos/hunt/blesbok_2015.jpg';
import m_aim from './photos/hunt/aim_namibia_2015.jpg';
import m_jagd from './photos/hunt/jagd_namibia_2018.jpg';
import m_load from './photos/hunt/trophy_load_namibia.jpg';

type HPhoto = { img: string; note: string; credit: string; when: string; file: string };
type HVideo =
    | { kind: 'file'; src: string; poster: string; title: string; note: string; credit: string; license: string; source: string; when: string }
    | { kind: 'embed'; yt: string; title: string; note: string; credit: string; source: string; when: string; verified?: boolean };

const photos: HPhoto[] = [
    { img: m_elephant1960, when: '1960', note: 'ثلاثة من فريق الصيد على جسد فيل بعد إسقاطه، ومركبة السفاري في الخلف', credit: 'Zdravko Pečar · CC BY-SA 4.0', file: 'Elephant Hunt 1960.jpg' },
    { img: m_rhino1905, when: '1905', note: 'كارل جورج شيلينغز على جسد وحيد قرن أسقطه في شرق أفريقيا', credit: 'Wilhelm Orgeich · ملك عام', file: 'Carl Georg Schillings Nashornbulle Jagd.jpg' },
    { img: m_hemingway, when: '1953', note: 'إرنست همنغواي مع جاموس أفريقي بعد صيده', credit: 'مؤلف غير معروف · ملك عام', file: 'Ernest Hemingway poses with water buffalo, Africa, 1953.jpg' },
    { img: m_buffalo, when: 'حديث', note: 'صياد مع جاموس أفريقي (Cape buffalo) بعد صيده', credit: 'Janaefrosty · ملك عام', file: 'Abe Walsh with record-book Cape Buffalo.jpg' },
    { img: m_lion1909, when: '1909', note: 'حمل أسد قتله فريق رحلة ثيودور روزفلت في شرق أفريقيا، لقطة من فيلم الرحلة', credit: 'شركة الإنتاج · ملك عام', file: 'Hunting Big Game in Africa, film still of dead lion.jpg' },
    { img: m_hippo, when: 'نحو 1900–1910', note: 'جسد فرس نهر بعد صيده، تصوير مجسّم (ستيريو) في الكونغو', credit: 'مصور غير معروف · ملك عام (مكتبة الكونغرس)', file: 'Group of Africans with a dead hippopotamus LCCN2002706502.jpg' },
    { img: m_leopard, when: 'نحو 1931–1936', note: 'صياد مع فهد اصطاده، ويُرجّح أنه كازيميرز نواك', credit: 'كازيميرز نواك أو مؤلف غير معروف · ملك عام', file: 'Leopard hunting.jpg' },
    { img: m_buck, when: 'نحو 1910', note: 'صيدة على الطريق إلى فيتشومبي، الكونغو البلجيكي', credit: 'مصور غير معروف · ملك عام', file: 'Buck shot en route to Vitshumbi.jpg' },
    { img: m_somaliland, when: '1899', note: 'صياد بين جلود فهود وأسود بعد رحلة صيد في الصومال', credit: 'Le Sport universel illustré · ملك عام', file: 'Trophée de chasse au Somaliland, en 1899.jpg' },
    { img: m_buffaloTz, when: '2016', note: 'صياد يصوّب على جاموس أفريقي في تنزانيا، من فيلم القناة عن الرحلة', credit: 'FieldsportsChannel.tv · CC BY 2.0', file: 'Hunting Cape buffalo (Syncerus caffer) in Tanzania, 2016 01.png' },
    { img: m_aim, when: '2015', note: 'صياد محترف وعميله يتصوّبان في صيد ناميبيا', credit: 'Mikael Tham · CC BY 3.0', file: 'Professional hunter with client taking aim Namibia 01.png' },
    { img: m_blesbok, when: '2015', note: 'صياد مع بليسبوك بعد صيده في ناميبيا', credit: 'Mikael Tham · CC BY 3.0', file: 'Hunter with a killed blesbok in Namibia.png' },
    { img: m_jagd, when: '2018', note: 'صيد على مزرعة في ناميبيا: غزلان محمّلة على المركبة بعد الصيد', credit: 'Caspar Steenkamp · CC BY-SA 4.0', file: 'Professionelle Jagd in Namibia (2018).jpg' },
    { img: m_load, when: '2010', note: 'تحميل صيدة (نو أزرق) على مركبة السفاري بعد الصيد في ناميبيا', credit: 'Lord Mountbatten · ملك عام', file: 'Сафари в Намибии; загрузка трофея.JPG' },
];

const videos: HVideo[] = [
    {
        kind: 'file', src: './hunt/elephant-hunt.mp4', poster: m_elephant1960,
        title: 'الفيل — مقطع من فيلم صيد (1970)',
        note: 'الصياد يتبع الأثر ثم يقترب من فيل بعد إسقاطه. من فيلم وثائقي صوّره وأنتجه Zdravko Pečar.',
        credit: 'Zdravko Pečar', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Zdravko_Pe%C4%8Dar_-_Elephant_Hunt.mpg', when: '1970',
    },
    {
        kind: 'embed', verified: true, yt: 'gI8kkZ3coXw', title: 'الفيل — صيد فيل حديث في منطقة زامبيزي (كابريفي سابقًا) مع Ndumo Safaris (٢٢:٥٤)',
        note: 'فيلم صيد كامل من قناة The Safari Film Company الرسمية (يناير ٢٠٢٦): تتبع فيل في منطقة زامبيزي بناميبيا والتصويب عليه. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'The Safari Film Company', source: 'https://www.youtube.com/watch?v=gI8kkZ3coXw', when: '2026',
    },
    {
        kind: 'embed', verified: true, yt: 'SXuV15uGHvs', title: 'الأسد — صيد أسد مع BoschNel Safaris',
        note: 'حلقة من قناة BoschNel Safaris الرسمية (أغسطس ٢٠٢٤): تتبع أسد ذكر على الأقدام، ثم التصويب عليه وهو حي في الأعشاب، وبعد الرمي يظهر الأسد مع الصيادين. تحققنا من المحتوى إطارًا بإطار. المشاهدة داخل الموقع عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'BoschNel Safaris', source: 'https://www.youtube.com/watch?v=SXuV15uGHvs', when: '2024',
    },
    {
        kind: 'embed', verified: true, yt: 'UMBFx1xz_6I', title: 'الجاموس الأفريقي — صيد جاموس مع BoschNel Safaris (حلقة كاملة 12:16)',
        note: 'حلقة كاملة من قناة BoschNel Safaris الرسمية (أغسطس ٢٠٢٥): تتبع جاموس الرأس والتصويب عليه بالمنظار وهو حي في الأعشاب، ثم مشهد الجاموس بعد الصيد مع الصيادين. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'BoschNel Safaris', source: 'https://www.youtube.com/watch?v=UMBFx1xz_6I', when: '2025',
    },
    {
        kind: 'embed', verified: true, yt: 'c3U2BOsRwxk', title: 'الفهد — صيد فهد فعلي في نياسا، موزمبيق (١٤:٤٠)',
        note: 'من قناة Huntersinc الرسمية (فبراير ٢٠٢٥): رحلة ٢٨ يومًا، طُعم ضربه ذكر كبير، وليلة الصيد حتى إسقاط الفهد. تحققنا من المحتوى إطارًا بإطار (شجرة الطُعم ومشهد ما بعد الرمي ليلًا). المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'Huntersinc', source: 'https://www.youtube.com/watch?v=c3U2BOsRwxk', when: '2025',
    },
    {
        kind: 'embed', verified: true, yt: '-YEmJEI5rIM', title: 'وحيد القرن — صيد وحيد قرن أبيض فعلي في زولولاند (٢٠:٥٠)',
        note: 'فيلم كامل من قناة African Safari Films الرسمية (أبريل ٢٠٢٤): صيد وحيد قرن أبيض مع Carlo Engelbrecht Safaris في زولولاند بجنوب أفريقيا، يظهر فيه التصويب بالمنظار على الحيوان. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'African Safari Films', source: 'https://www.youtube.com/watch?v=-YEmJEI5rIM', when: '2024',
    },
    {
        kind: 'embed', verified: true, yt: 'Q97_eGKkYTc', title: 'فرس النهر — صيد فرس النهر مع Pedro Ampuero',
        note: 'من قناة Pedro Ampuero الرسمية (نوفمبر ٢٠٢٥): تربص بقطيع فرس نهر في الماء والاقتراب حتى نحو ٦٠ مترًا، ثم الرمي واسترداد فرس النهر مع الصياد. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'Pedro Ampuero Hunting Adventures', source: 'https://www.youtube.com/watch?v=Q97_eGKkYTc', when: '2025',
    },
    {
        kind: 'embed', verified: true, yt: '37KDUTYw4sE', title: 'التمساح النيلي — صيد تمساح في الأنهار العميقة (١٩:٣٤)',
        note: 'فيلم من قناة Pedro Ampuero الرسمية (ديسمبر ٢٠٢٥): صيد تمساح كامل على ضفة نهر كواندو في ناميبيا، يظهر فيه التمساح حيًّا وحديث عن موضع الرمي، ثم الرمي واسترداد التمساح مع الفريق. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'Pedro Ampuero Hunting Adventures', source: 'https://www.youtube.com/watch?v=37KDUTYw4sE', when: '2025',
    },
    {
        kind: 'embed', verified: true, yt: 'EcmIYU2ERsE', title: 'طرائد السهول — صيد كودو وإمبالا وحمار وحش وهارتبيست في الكاب الشرقية (٢٣:٠١)',
        note: 'فيلم WILDBOUND: SOUTH AFRICA من قناة FORLOH الرسمية (مارس ٢٠٢٦): رحلة أب وابنه في الكاب الشرقية بجنوب أفريقيا، تظهر فيها عمليات صيد مكتملة لكودو أكبر وإمبالا وحمار وحش سهلي وهارتبيست أحمر، من التتبع إلى الرمي. تحققنا من النص الكامل للفيديو. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'FORLOH', source: 'https://www.youtube.com/watch?v=EcmIYU2ERsE', when: '2026',
    },
    {
        kind: 'embed', verified: true, yt: '26RVL6Aj58E', title: 'ناميبيا — صيد خنزير ثؤلولي وجمزبوك وإمبالا (٣٠:٣٧)',
        note: 'حلقة JAGD TOTAL (أبريل ٢٠٢٢): صيد خنزير ثؤلولي وجمزبوك وإمبالا في ناميبيا، تظهر فيها التصويبات على الحيوانات الحية والاسترداد بعد الرمي. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'JAGD TOTAL', source: 'https://www.youtube.com/watch?v=26RVL6Aj58E', when: '2022',
    },
    {
        kind: 'embed', verified: true, yt: 'AL72zpO3AcI', title: 'النيالا — صيد نيالا ذكر كبير في الكاب الشرقية بجنوب أفريقيا (٨:٠٨)',
        note: 'من قناة Side by Side Safaris (ديسمبر ٢٠٢٥): مطاردة نيالا ذكر في قاع نهر بالكاب الشرقية، تظهر فيها التتبع والتصويب بالمنظار على الحيوان الحي ثم الاسترداد بعد الرمي. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'Side by Side Safaris', source: 'https://www.youtube.com/watch?v=AL72zpO3AcI', when: '2025',
    },
    {
        kind: 'embed', verified: true, yt: 'vI0S85Wzbvo', title: 'السبرنغبوك — صيد سبرنغبوك في جراف-راينه بجنوب أفريقيا (٥:٤٢)',
        note: 'من قناة Aim Small Miss Small (يوليو ٢٠٢٤): رحلة صيد سبرنغبوك في جراف-راينه بالكاب الشرقية، تظهر فيها التصويبات بالمنظار على الحيوانات الحية مع تعليقات المسافة والريح على الشاشة، ثم الاسترداد؛ ويظهر في نهايتها أيضًا صيد أنثى كودو. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'Aim Small Miss Small', source: 'https://www.youtube.com/watch?v=vI0S85Wzbvo', when: '2024',
    },
    {
        kind: 'embed', verified: true, yt: 'KPZ47BwvecU', title: 'ظبي السيبل — صيد ثور سيبل كبير مع MeatEater (١:٥١)',
        note: 'مقطع قصير من قناة MeatEater الرسمية (أغسطس ٢٠٢٦): مطاردة ثور سيبل في الأعشاب الطويلة، تظهر فيها التصويبة بالمنظار على الثور الحي، ثم الرمي والاسترداد ولقطات قريبة للقرون المنحنية. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'MeatEater', source: 'https://www.youtube.com/watch?v=KPZ47BwvecU', when: '2026',
    },
    {
        kind: 'embed', verified: true, yt: 'trsb5h-rZ5o', title: 'ظبي الماء — صيد ظبي ماء ثور مع Kaiwhai Safaris (٥:٢٥)',
        note: 'من قناة Getaway To Africa TV Show - By Kaiwhai Safaris (فبراير ٢٠٢٤): ظبي ماء ثور حي في الأدغال مع علامة التصويب الحمراء ومسافة ٢٠٥ ياردات على الشاشة، ثم الرمي ولقطات قريبة لقرونه الحلقية بعد الصيد. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'Getaway To Africa TV Show - By Kaiwhai Safaris', source: 'https://www.youtube.com/watch?v=trsb5h-rZ5o', when: '2024',
    },
    {
        kind: 'embed', verified: true, yt: 'bS4muQ7-7jg', title: 'النو الأزرق — صيد نو أزرق في جنوب أفريقيا مع Chris Dorsey (١٥:١٥)',
        note: "من قناة Chris Dorsey's Outdoor World (مارس ٢٠٢٤): تتبع نو أزرق في جنوب أفريقيا والتصويب عليه وهو حي، ثم لقطة قريبة له بقرنيه بعد الصيد. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.",
        credit: "Chris Dorsey's Outdoor World", source: 'https://www.youtube.com/watch?v=bS4muQ7-7jg', when: '2024',
    },
    {
        kind: 'embed', verified: true, yt: '9Zu7EC7vCoo', title: 'الضبع المرقط — صيد ضبع مرقط ليلًا في كونينه، ناميبيا (٢٥:٥٢)',
        note: 'من قناة Kotzé Adventures (يونيو ٢٠٢٤): رصد ليلي على طُعم في منطقة كونينه بناميبيا، يظهر فيه الضبع المرقط حيًّا عند موقع الطُعم ومناظر منظار الرؤية الليلية أثناء الانتظار، ثم لقطاته بعد الصيد على الرمال الحمراء. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'Kotzé Adventures', source: 'https://www.youtube.com/watch?v=9Zu7EC7vCoo', when: '2024',
    },
    {
        kind: 'embed', verified: true, yt: '1VIdCOllgxw', title: 'الإيلاند — صيد إيلاند وكودو في جنوب أفريقيا (١٢:٥٢)',
        note: 'من قناة THE Hunting Channel (مارس ٢٠٢٤): تتبع إيلاند في صباح اليوم الأخير من الرحلة والتصويب عليه وهو حي بين الأشجار مع تعليمات الرمي على الكتف، ثم لقطات قريبة له بعد الصيد؛ ويظهر في الفيلم أيضًا صيد كودو. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'THE Hunting Channel', source: 'https://www.youtube.com/watch?v=1VIdCOllgxw', when: '2024',
    },
    {
        kind: 'embed', verified: true, yt: '_a5IFgrpYug', title: 'الزرافة — صيد زرافة وحمار وحش في جنوب أفريقيا (٨:٥٥)',
        note: 'من قناة THE Hunting Channel (أغسطس ٢٠٢٤): صيد زرافة وحمار وحش في جنوب أفريقيا لجلب طُعم لرحلة صيد أسد، تظهر فيه الزرافة حية بين الأشجار أثناء التصويب بالبندقية، ثم لقطاتها بعد الصيد مع الصيادين. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'THE Hunting Channel', source: 'https://www.youtube.com/watch?v=_a5IFgrpYug', when: '2024',
    },
    {
        kind: 'embed', verified: true, yt: '009AsvUuE_g', title: 'النو الأسود — صيد نو أسود مع KMG Hunting Safaris (٤:٢٩)',
        note: 'من قناة Percy\'s Fishing & Hunting Adventures (مايو ٢٠٢٣): تصويب من خلف ساتر نباتي على ثور نو أسود في جنوب أفريقيا، ثم لقطاته بعد الصيد عن قرب، وتظهر في الفيلم أيضًا مشاهد حية لقطيع النو الأسود. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: "Percy's Fishing & Hunting Adventures", source: 'https://www.youtube.com/watch?v=009AsvUuE_g', when: '2023',
    },
    {
        kind: 'embed', verified: true, yt: 'THWmWJM8JZE', title: 'ظبي الأحراش (البوشبوك) — صيد بوشبوك بالقوس التقليدي في ليمبوبو (١١:٤٣)',
        note: 'من قناة Bowmar Bowhunting (نوفمبر ٢٠١٩): صيد كبش بوشبوك بالقوس الطويل من مخبأ عند حوض ماء في ليمبوبو بجنوب أفريقيا، يظهر فيه البوشبوك حيًّا عند الماء أثناء تجهيز الرماية، ثم تتبع الأثر ولقطات الكبش بعد الصيد؛ وتتضمن لقطات الاسترداد مشاهد دموية صريحة. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'Bowmar Bowhunting', source: 'https://www.youtube.com/watch?v=THWmWJM8JZE', when: '2019',
    },
    {
        kind: 'embed', verified: true, yt: 'njeWZbo6WI8', title: 'البونتبوك — صيد بونتبوك ببندقية هوائية في جنوب أفريقيا (٢١:٣٠)',
        note: 'من قناة High Road Hunting (يونيو ٢٠٢٠): رحلة صيد ببندقية هوائية في جنوب أفريقيا يظهر فيها قطيع بونتبوك حيًّا أثناء التربص والاقتراب، ثم لقطات الكبش بعد الصيد عن قرب؛ ويتضمن الفيلم أيضًا صيد نو وقرد فرفت. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'High Road Hunting', source: 'https://www.youtube.com/watch?v=njeWZbo6WI8', when: '2020',
    },
    {
        kind: 'embed', verified: true, yt: 'ommmaHpqQH8', title: 'الدويكر الشائع — صيد دويكر شائع في جنوب أفريقيا (٥:٠١)',
        note: 'من قناة Outdoor Channel (مايو ٢٠٠٩، مقطع من برنامج Bushnell Adventures Abroad): تتبع دويكر شائع في جنوب أفريقيا ورصده حيًّا بين الأشجار أثناء الاقتراب، ثم لقطات الكبش بعد الصيد مع الصياد والمرشد. مقطع قديم قصير لكنه موثق بالكامل. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'Outdoor Channel', source: 'https://www.youtube.com/watch?v=ommmaHpqQH8', when: '2009',
    },
    {
        kind: 'embed', verified: true, yt: 'hK3ffDHRo7Y', title: 'الروان — صيد روان بالقوس والنشاب من مخبأ عند حوض ماء (٩:٣١)',
        note: 'من قناة Bone Cold Media (يناير ٢٠٢٥): صيد روان بالقوس والنشاب (كروسبو) من مخبأ عند حوض ماء في جنوب أفريقيا على بعد عشرين ياردة تقريبًا، يظهر فيه الروان حيًّا عند الماء أثناء الانتظار، ثم لقطات الحيوان بعد الصيد مع القوس. الفيلم من نوع «أفضل اللقطات» ويتضمن أيضًا مشاهد عامة لحياة برية أخرى غير مصطادة. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'Bone Cold Media', source: 'https://www.youtube.com/watch?v=hK3ffDHRo7Y', when: '2025',
    },
    {
        kind: 'embed', verified: true, yt: 'nOWq0zuAMUw', title: 'الكليبسبرينغر — صيد كليبسبرينغر في جبال الرأس الشرقي (١:٥٩)',
        note: 'من قناة Tollie’s African Safaris (نوفمبر ٢٠٢٣): صيد كليبسبرينغر بالبندقية في مرتفعات الرأس الشرقي الصخرية بجنوب أفريقيا، تظهر فيه مجموعة كليبسبرينغر حيًّا فوق الصخور أثناء التربص، ثم الرماية من وضعية الانبطاح ولقطات الحيوان بعد الصيد مع الصياد. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: "Tollie's African Safaris", source: 'https://www.youtube.com/watch?v=nOWq0zuAMUw', when: '2023',
    },    {
        kind: 'embed', verified: true, yt: '0reR6KfiwxY', title: 'اللتشوي — صيد لتشوي كافوي في سهول كافوي الفيضية بزامبيا (٢٠:٥٥)',
        note: 'من قناة Wintershoek Safaris (سبتمبر ٢٠٢٦): صيد لتشوي كافوي في سهول كافوي الفيضية بزامبيا، يظهر فيه القطيع حيًّا في المياه الضحلة (معطف بني محمر وعلامات سوداء على الأرجل وقرون قيثارية الشكل)، ثم التتبع والرماية واسترداد الكبش من المياه الضحلة. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'Wintershoek Safaris', source: 'https://www.youtube.com/watch?v=0reR6KfiwxY', when: '2026',
    },
    {
        kind: 'embed', verified: true, yt: 'YgK3VICfXJI', title: 'الأوريبي — صيد أوريبي بالقوس في جنوب أفريقيا (٨:٢٣)',
        note: 'من قناة Danie Geel - African Bowhunting Adventures (أكتوبر ٢٠٢٤): صيد أوريبي بالقوس، يظهر فيه أوريبيان حيًّا في الأعشاب الذهبية أثناء التربص، ثم الصياد مع الحيوان بعد الصيد (معطف بُنّي فاتح وقرون قصيرة مستقيمة). تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'Danie Geel - African Bowhunting Adventures', source: 'https://www.youtube.com/watch?v=YgK3VICfXJI', when: '2024',
    },
    {
        kind: 'embed', verified: true, yt: 'YUkyJDB8rlY', title: 'النيالة الجبلية وريدبوك بوهور — صيد في المرتفعات الإثيوبية (١٤:٤١)',
        note: 'من قناة Mark V Peterson Hunting (مايو ٢٠٢٣): صيد ثور نيالة جبلية في المرتفعات الإثيوبية، يظهر فيه الحيوان حيًّا (معطف داكن كثيف وبقع بيضاء وقرون حلزونية) ثم الاسترداد مع الصياد؛ وفي النصف الثاني صيد ريدبوك بوهور صباح اليوم التالي: مسح بالمنظار، ثم رماية من نحو ١٨٠ ياردة، ثم الصياد مع الحيوان المصطاد على سفح الجبل. تحققنا من المحتوى إطارًا بإطار. المشاهدة عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت.',
        credit: 'Mark V Peterson Hunting', source: 'https://www.youtube.com/watch?v=YUkyJDB8rlY', when: '2023',
    },
];


export function HuntMedia() {
    const [open, setOpen] = React.useState(false);
    return <>
        <Heading sub="Real hunting photographs and videos">صور وفيديوهات صيد حقيقية</Heading>
        <Paragraph>هذا القسم يعرض صور صيد فعلية وصورًا بعد الصيد (١٤ صورة)، ومقاطع فيديو لصيد فعلي لكل واحد من السبعة الخطيرين، إضافة إلى تسعة عشر فيلمًا لصيد طرائد السهول والضواري (كودو وإمبالا وحمار وحش وهارتبيست وجمزبوك وخنزير ثؤلولي ونيالا وسبرنغبوك وظبي السيبل وظبي الماء والنو الأزرق والضبع المرقط والإيلاند والزرافة والنو الأسود وظبي الأحراش والبونتبوك والدويكر الشائع والروان والكليبسبرينغر واللتشوي والأوريبي والنيالة الجبلية وريدبوك بوهور). الصور من أرشيفات مفتوحة (ملك عام) أو بترخيص حر. مقطع الفيل (١٩٧٠) محفوظ داخل الموقع بترخيص حر ومحقق الإطارات؛ وستًا وعشرين تضمينة يوتيوب (الفيل ٢٠٢٦ والأسد ٢٠٢٤ والفهد ٢٠٢٥ والجاموس ٢٠٢٥ ووحيد القرن ٢٠٢٤ وفرس النهر ٢٠٢٥ والتمساح ٢٠٢٥ وطرائد السهول ٢٠٢٦ وناميبيا ٢٠٢٢ والنيالا ٢٠٢٥ والسبرنغبوك ٢٠٢٤ والسيبل ٢٠٢٦ وظبي الماء ٢٠٢٤ والنو الأزرق ٢٠٢٤ والضبع المرقط ٢٠٢٤ والإيلاند ٢٠٢٤ والزرافة ٢٠٢٤ والنو الأسود ٢٠٢٣ والبوشبوك ٢٠١٩ والبونتبوك ٢٠٢٠ والدويكر الشائع ٢٠٠٩ والروان ٢٠٢٥ والكليبسبرينغر ٢٠٢٣ واللتشوي ٢٠٢٦ والأوريبي ٢٠٢٤ والنيالة الجبلية ٢٠٢٣ وريدبوك بوهور ٢٠٢٣) تحقّقنا من تشغيلها ومحتواها إطارًا بإطار، وتحتاج إنترنت.</Paragraph>
        <Callout title="تنبيه قبل العرض" tone="warning">
            <p>الصور والفيديوهات هنا فيها مشاهد صيد حقيقية، وقد تكون صادمة، وبعضها يحتوي دمًا أو جسدًا ميتًا. لا شيء منها يظهر قبل ضغطتك، ولا يوجد تشغيل تلقائي.</p>
            {!open && <button type="button" className="hunt-open" onClick={() => setOpen(true)}>أظهر المحتوى الصريح (١٤ صورة و٢٧ مقطعًا)</button>}
            {open && <button type="button" className="hunt-open" onClick={() => setOpen(false)}>إخفاء المحتوى الصريح</button>}
        </Callout>
        {open && <>
            <Heading sub="Hunting photographs">الصور</Heading>
            <div className="cp-grid">{photos.map(p => <figure className="cp-fig" key={p.file}>
                <img src={p.img} alt={p.note} loading="lazy" />
                <figcaption><span>{p.note}</span><small>{p.when} · صورة: {p.credit} · <TextLink href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file)}>المصدر</TextLink></small></figcaption>
            </figure>)}</div>
            <Heading sub="Hunting videos">الفيديوهات</Heading>
            <div className="cp-grid">{videos.map(v => <figure className="cp-fig" key={v.title}>
                {v.kind === 'file'
                    ? <video controls preload="none" poster={v.poster} src={v.src} style={{ width: '100%', borderRadius: 8 }} />
                    : (v.verified
                        ? <div className="hunt-embed"><iframe src={'https://www.youtube-nocookie.com/embed/' + v.yt} title={v.title} loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /></div>
                        : <div className="hunt-pending">هذا المقطع مرشّح من قناة رسمية على يوتيوب ولم يُتحقق بعد من تشغيله ومحتواه كاملًا؛ لا يُنشر داخل الموقع قبل اكتمال التحقق.</div>)}
                <figcaption><span>{v.title} — {v.note}</span><small>{v.kind === 'embed' ? 'سنة نشر الفيديو ' + v.when : v.when} · {v.credit}{v.kind === 'file' ? ' · ' + v.license : (v.verified ? ' · يوتيوب — تحقق التشغيل، يحتاج إنترنت' : ' · قيد التحقق — يوتيوب')} · <TextLink href={v.source}>المصدر</TextLink></small></figcaption>
            </figure>)}</div>
            <Caption>مقطع الفيل (١٩٧٠) محفوظ داخل الموقع ويعمل دون إنترنت. تضمينات يوتيوب الست والعشرين (الفيل ٢٠٢٦ والأسد والفهد والجاموس ووحيد القرن وفرس النهر والتمساح وطرائد السهول وناميبيا والنيالا والسبرنغبوك والسيبل وظبي الماء والنو الأزرق والضبع المرقط والإيلاند والزرافة والنو الأسود والبوشبوك والبونتبوك والدويكر الشائع والروان والكليبسبرينغر واللتشوي والأوريبي والنيالة الجبلية وريدبوك بوهور) تُشاهَد عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت، وليست ضمن الحزمة دون إنترنت. الروابط نفسها موجودة أيضًا داخل بطاقة كل حيوان من السبعة الخطيرين.</Caption>
        </>}
    </>;
}