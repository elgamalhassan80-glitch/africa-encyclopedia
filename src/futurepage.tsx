import * as React from 'react';
import { Group, Heading, Paragraph, Caption, TextLink } from './kit';
import { futureEntries, futureIntro, futureNote } from './future';
import { SectionPhotos } from './sectionphotoview';
import auPhoto from './photos/au-conference-centre.jpg';

export function FuturePage() {
    return <>
        <Group label="التكامل القاري ومساراته" heading="مستقبل العلاقات بين دول القارة">
            <Paragraph>{futureIntro}</Paragraph>
            <figure className="cp-fig">
                <img src={auPhoto} alt="مركز مؤتمرات الاتحاد الأفريقي في أديس أبابا" loading="lazy" />
                <figcaption>مركز مؤتمرات الاتحاد الأفريقي، أديس أبابا. تصوير أندرو مور، رخصة CC BY-SA 2.0، عبر ويكيميديا كومنز.</figcaption>
            </figure>
        </Group>
        <Group label={futureEntries.length + ' ملفات'} heading="الملفات">
            {futureEntries.map(e => <div className="fauna-order" key={e.id}>
                <Heading sub={e.en}>{e.ar}</Heading>
                {e.body.map((p, i) => <Paragraph key={i}>{p}</Paragraph>)}
                <Paragraph>{e.sources.map((s, i) => <React.Fragment key={s.href}>{i > 0 && ' · '}<TextLink href={s.href}>{s.label}</TextLink></React.Fragment>)}</Paragraph>
            </div>)}
        </Group>
        <Group label="صور" heading="صور من الطاقة والمال المحمول والتقنية">
            <SectionPhotos k="future" />
        </Group>
        <Caption>{futureNote}</Caption>
    </>;
}
