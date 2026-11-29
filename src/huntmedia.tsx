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
        kind: 'embed', verified: true, yt: 'SXuV15uGHvs', title: 'الأسد — صيد أسد مع BoschNel Safaris',
        note: 'حلقة من قناة الشركة الرسمية على يوتيوب (شركة صيد مرخّصة في جنوب أفريقيا). المشاهدة داخل الموقع عبر مشغّل يوتيوب الرسمي.',
        credit: 'BoschNel Safaris', source: 'https://www.youtube.com/watch?v=SXuV15uGHvs', when: '2024',
    },
    {
        kind: 'embed', verified: true, yt: 'UMBFx1xz_6I', title: 'الجاموس الأفريقي — صيد جاموس مع BoschNel Safaris (حلقة كاملة 12:16)',
        note: 'حلقة كاملة من قناة الشركة الرسمية: تصويب على جاموس في الأدغال، ثم لقطة قرن الجاموس بعد الصيد.',
        credit: 'BoschNel Safaris', source: 'https://www.youtube.com/watch?v=UMBFx1xz_6I', when: '2025',
    },
    {
        kind: 'file', src: './hunt/leopard-hunt.mp4', poster: m_leopard,
        title: 'الفهد — سلخ فهد بعد صيده (ليس مشهد الصيد نفسه)',
        note: 'محاربون من أشونغمان في أكرا يسلخون فهدًا اصطادوه في الغابة. المقطع يوثّق ما بعد الصيد، لا لحظة الصيد.',
        credit: 'Ibn Shiraz', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:A_Leopard_Hunted_and_Skinned_By_Warriors_of_Ashongman_Accra,_Ghana.webm', when: '2021',
    },
    {
        kind: 'embed', verified: true, yt: 'b11XAcvWEdY', title: 'وحيد القرن — مقطع دعائي قصير (٢:٠٤) من صيد وحيد قرن أبيض مع Witkop Safaris',
        note: 'مقطع دعائي قصير من رحلة صيد، وليس الحلقة الكاملة: يظهر فيه وحيد القرن بعد الصيد وخلفه فريق الصيد. الفيلم من African Sun Productions ويُعرض عبر مشغّل يوتيوب الرسمي فقط.',
        credit: 'Witkop Safaris', source: 'https://www.youtube.com/watch?v=b11XAcvWEdY', when: '2023',
    },
    {
        kind: 'embed', verified: true, yt: 'Q97_eGKkYTc', title: 'فرس النهر — صيد فرس النهر مع Pedro Ampuero',
        note: 'من قناة الصياد المحترف Pedro Ampuero الرسمية على يوتيوب.',
        credit: 'Pedro Ampuero Hunting Adventures', source: 'https://www.youtube.com/watch?v=Q97_eGKkYTc', when: '2024',
    },
    {
        kind: 'embed', verified: true, yt: '37KDUTYw4sE', title: 'التمساح النيلي — صيد تمساح في الأنهار العميقة (١٩:٣٤)',
        note: 'فيلم من قناة Pedro Ampuero الرسمية: تحضير الطُعم على ضفة نهر كواندو في ناميبيا لصيد تمساح.',
        credit: 'Pedro Ampuero Hunting Adventures', source: 'https://www.youtube.com/watch?v=37KDUTYw4sE', when: '2025',
    },
];

export function HuntMedia() {
    const [open, setOpen] = React.useState(false);
    return <>
        <Heading sub="Real hunting photographs and videos">صور وفيديوهات صيد حقيقية</Heading>
        <Paragraph>هذا القسم يعرض صور صيد فعلية وصورًا بعد الصيد (١٤ صورة)، ومقاطع فيديو. الصور من أرشيفات مفتوحة (ملك عام) أو بترخيص حر. مقطعا الفيل والفهد محفوظان داخل الموقع بترخيص حر ومحققا الإطارات؛ وخمسة تضمينات يوتيوب (الأسد والجاموس ووحيد القرن وفرس النهر والتمساح) تحقّق تشغيلها وتحتاج إنترنت.</Paragraph>
        <Callout title="تنبيه قبل العرض" tone="warning">
            <p>الصور والفيديوهات هنا فيها مشاهد صيد حقيقية، وقد تكون صادمة، وبعضها يحتوي دمًا أو جسدًا ميتًا. لا شيء منها يظهر قبل ضغطتك، ولا يوجد تشغيل تلقائي.</p>
            {!open && <button type="button" className="hunt-open" onClick={() => setOpen(true)}>أظهر المحتوى الصريح (١٤ صورة و٧ مقاطع)</button>}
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
                <figcaption><span>{v.title} — {v.note}</span><small>{v.when} · {v.credit}{v.kind === 'file' ? ' · ' + v.license : (v.verified ? ' · يوتيوب — تحقق التشغيل، يحتاج إنترنت' : ' · قيد التحقق — يوتيوب')} · <TextLink href={v.source}>المصدر</TextLink></small></figcaption>
            </figure>)}</div>
            <Caption>مقطعا الفيل والفهد محفوظان داخل الموقع ويعملان دون إنترنت. تضمينات يوتيوب الخمسة (الأسد والجاموس ووحيد القرن وفرس النهر والتمساح) تُشاهَد عبر مشغّل يوتيوب الرسمي وتحتاج إنترنت، وليست ضمن الحزمة دون إنترنت.</Caption>
        </>}
    </>;
}