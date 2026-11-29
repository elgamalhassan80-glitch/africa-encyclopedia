import React from 'react';
import { HashRouter, Routes as RRRoutes, Route as RRRoute, NavLink as RRNavLink } from 'react-router-dom';
import './kit.css';

export const FileRouter = ({ children }: { children: React.ReactNode }) => <HashRouter>{children}</HashRouter>;
export const Routes = RRRoutes;
export const Route = RRRoute;
export function NavLink({ to, end, children }: { to: string; end?: boolean; children: React.ReactNode }) {
    return <RRNavLink to={to} end={end}>{children}</RRNavLink>;
}
export function FileCard({ children, lang, dir }: { children: React.ReactNode; lang?: string; dir?: 'rtl' | 'ltr' }) {
    return <main className="kit-card" lang={lang} dir={dir}>{children}</main>;
}
export function Header({ title, fact, intro }: { title: string; fact?: string; intro?: string }) {
    return <header className="kit-header">
        {fact && <p className="kit-fact">{fact}</p>}
        <h1>{title}</h1>
        {intro && <p className="kit-intro">{intro}</p>}
    </header>;
}
export function Cartouche({ children, size = 'md', light = false }: {
    children: React.ReactNode;
    size?: 'sm' | 'md' | 'lg';
    light?: boolean;
}) {
    return <span className={'kit-cartouche is-' + size + (light ? ' is-light' : '')}>{children}</span>;
}

export function Group({ label, heading, children, cartouche = true, headingSize = 'md' }: {
    label?: string;
    heading?: string;
    children?: React.ReactNode;
    cartouche?: boolean;
    headingSize?: 'sm' | 'md' | 'lg';
}) {
    return <section className="kit-group">
        {label && <p className="kit-label">{label}</p>}
        {heading && (cartouche
            ? <div className="kit-cartouche-wrap">
                  <h2 className={'kit-cartouche is-' + headingSize}>{heading}</h2>
              </div>
            : <h2>{heading}</h2>)}
        {children}
    </section>;
}
export const Heading = ({ sub, children }: { sub?: string; children?: React.ReactNode }) =>
    <div className="kit-heading"><h3>{children}</h3>{sub && <p className="kit-sub" dir="auto">{sub}</p>}</div>;
export const Paragraph = ({ children }: { children?: React.ReactNode }) => <p className="kit-p">{children}</p>;
export const Caption = ({ children }: { children?: React.ReactNode }) => <p className="kit-caption">{children}</p>;
export const TextLink = ({ href, children }: { href: string; children?: React.ReactNode }) =>
    <a className="kit-link" href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
export function Callout({ title, tone, children }: { title?: string; tone?: string; children?: React.ReactNode }) {
    return <aside className={'kit-callout' + (tone === 'warning' ? ' is-warning' : '')}>{title && <strong>{title}</strong>}<div>{children}</div></aside>;
}
export const Closing = ({ children }: { children?: React.ReactNode }) => <footer className="kit-closing">{children}</footer>;
export function Facts({ items }: { items: { label: string; value: React.ReactNode }[] }) {
    return <dl className="kit-facts">{items.map((f, i) => <div key={i}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}</dl>;
}
type Photo = { src: string; alt: string; fit?: 'cover' | 'contain'; position?: string; background?: string };
export function Photos({ label, items }: { label?: string; items: Photo[] }) {
    return <figure className="kit-photos" aria-label={label}>{items.map((p, i) =>
        <img key={i} src={p.src} alt={p.alt} loading="lazy" style={{ objectFit: p.fit, objectPosition: p.position, background: p.background }} />)}</figure>;
}
export function Row({ title, children }: { title?: string; children?: React.ReactNode }) { return <div className="kit-row"><b>{title}</b>{children}</div>; }
export const Rows = ({ children }: { children?: React.ReactNode }) => <div className="kit-rows">{children}</div>;
export const RecommendationGrid = ({ children }: { children?: React.ReactNode }) => <div className="kit-grid">{children}</div>;
export function RecommendationCard({ number, title, eyebrow, photos, photoCredit, links, children }: {
    number: number; title: string; eyebrow?: string; photos?: Photo[]; photoCredit?: string; links?: { label: string; href: string }[]; children?: React.ReactNode }) {
    return <article className="kit-rec">
        {photos && photos[0] && <img className="kit-rec-img" src={photos[0].src} alt={photos[0].alt} loading="lazy" style={{ objectFit: photos[0].fit || 'cover', objectPosition: photos[0].position }} />}
        {photoCredit && <p className="kit-credit">{photoCredit}</p>}
        <div className="kit-rec-body">
            <p className="kit-eyebrow"><span>{number}</span>{eyebrow}</p>
            <h3>{title}</h3>
            {children}
            {links && <p className="kit-links">{links.map(l => <a key={l.href} className="kit-link" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>)}</p>}
        </div>
    </article>;
}
