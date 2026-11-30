import * as React from 'react';
import { Group, Heading, Paragraph, Caption, Callout, Facts, TextLink } from './kit';
import { atlasLibraryEntries, atlasLibraryItems, atlasLibraryIntro, atlasLibraryNote, GROUP_LABEL, ACCESS_LABEL, ITEM_KIND_LABEL, ITEM_ACCESS_LABEL, LibGroup, AtlasLibraryEntry } from './atlaslibrary';

const ORDER: LibGroup[] = ['maps', 'archives', 'books', 'general'];

function EntryCard({ e }: { e: AtlasLibraryEntry }) {
    const facts: { label: string; value: React.ReactNode }[] = [
        { label: 'المؤسسة', value: e.org },
        { label: 'الوصول', value: ACCESS_LABEL[e.access] },
    ];
    if (e.period) facts.push({ label: 'الفترة', value: e.period });
    if (e.lang) facts.push({ label: 'اللغة', value: e.lang });
    if (e.countries && e.countries.length) facts.push({ label: 'دول ذات صلة', value: e.countries.join('، ') });
    return <div className="fauna-order" key={e.id}>
        <Heading sub={e.en}>{e.ar}</Heading>
        <Paragraph>{e.scope}</Paragraph>
        <Facts items={facts} />
        {e.accessNote && <Caption>{e.accessNote}</Caption>}
        {e.context && <Callout tone="warning" title="سياق القراءة">{e.context}</Callout>}
        <Paragraph><TextLink href={e.url}>فتح المصدر</TextLink></Paragraph>
        {(() => {
            const items = atlasLibraryItems.filter(i => i.collectionId === e.id);
            if (!items.length) return null;
            return <>
                <p className="fauna-label">مواد محددة من هذه المجموعة</p>
                <ul className="fauna-sp">{items.map(i => <li key={i.id}>
                    <strong>{ITEM_KIND_LABEL[i.kind]}: </strong>{i.title}.
                    {i.creator ? ' ' + i.creator + '، ' : ' '}{i.date}{i.lang ? '، ' + i.lang : ''}.
                    {i.rights ? ' ' + i.rights : ''}{i.note ? ' ' + i.note : ''}{' '}<em>الوصول: {ITEM_ACCESS_LABEL[i.access || 'unverified']}.</em>{i.accessChecked ? <>{' '}<span>(فُحص بتاريخ {i.accessChecked}: </span><TextLink href={i.accessUrl || i.url}>صفحة الفحص</TextLink><span>)</span></> : null}{' '}
                    <TextLink href={i.url}>صفحة المادة</TextLink>
                </li>)}</ul>
            </>;
        })()}
    </div>;
}

export function AtlasLibraryPage() {
    return <>
        <Group label="خرائط وأرشيفات وكتب متخصصة" heading="أطلس أفريقيا">
            <Paragraph>{atlasLibraryIntro}</Paragraph>
            <Callout title="خرائط الدول الحالية">
                لكل دولة بطاقة مستقلة بخريطتها وحدودها وبياناتها في <a href="#/atlas">أطلس الدول</a>، وخرائط الحقبة الاستعمارية الممسوحة في قسم <a href="#/colonial">الخرائط الاستعمارية</a>. هذا القسم مكتبة المصادر الخارجية المتخصصة.
            </Callout>
        </Group>
        {ORDER.map(g => {
            const items = atlasLibraryEntries.filter(e => e.group === g);
            if (!items.length) return null;
            return <Group key={g} label={items.length + ' مصدرًا موثقًا'} heading={GROUP_LABEL[g].ar}>
                <Paragraph>{GROUP_LABEL[g].intro}</Paragraph>
                {items.map(e => <EntryCard key={e.id} e={e} />)}
            </Group>;
        })}
        <Caption>{atlasLibraryNote}</Caption>
    </>;
}
