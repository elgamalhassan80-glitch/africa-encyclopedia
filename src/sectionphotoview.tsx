import * as React from 'react';
import { Heading, Caption, TextLink } from './kit';
import { sectionPhotos } from './sectionphotos';

export function SectionPhotos({ k }: { k: string }) {
    const g = sectionPhotos[k];
    if (!g) return null;
    return <>
        <Heading sub="Photos and maps with credits">{g.heading}</Heading>
        <div className="cp-grid">{g.items.map(p => <figure className={'cp-fig' + (p.contain ? ' cp-contain' : '')} key={p.id}>
            <img src={p.img} alt={p.note} loading="lazy" />
            <figcaption><span>{p.note}</span><small>صورة: {p.credit} · <TextLink href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file.replace(/ /g, '_'))}>المصدر</TextLink></small></figcaption>
        </figure>)}</div>
        <Caption>{g.items.length} صورة. التعليق يصف ما يظهر في الصورة أو ما يذكره مصدرها فقط، ولا يعني أن القسم مغطى بالكامل.</Caption>
    </>;
}
