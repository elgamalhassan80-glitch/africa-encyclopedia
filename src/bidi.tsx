import * as React from 'react';

/* One rule for the whole site: a Latin run sitting inside Arabic text is wrapped in a bidi
   isolate (FSI ... PDI) so its brackets, colons and trailing punctuation stay attached to it.
   Without this, a bracket opened on a Latin word and closed after Arabic splits in two, which
   is a visible defect on cards and source lines. The transform is idempotent (already isolated
   text is left alone) and only rewrites text-node values, so React's tree is untouched. */
const AR = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;
const LAT = /[A-Za-z]/;
const FSI = '\u2068';
const PDI = '\u2069';
const SPLIT = /([\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+)/;

function isolate(s: string): string {
    if (s.indexOf(FSI) !== -1) return s;
    if (!LAT.test(s)) return s;
    if (!AR.test(s) && !/\s/.test(s)) return s;
    const parts = s.split(SPLIT);
    let changed = false;
    const out = parts.map((seg) => {
        if (!seg || AR.test(seg) || !LAT.test(seg)) return seg;
        const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(seg);
        if (!m || !m[2]) return seg;
        changed = true;
        return m[1] + FSI + m[2] + PDI + m[3];
    });
    return changed ? out.join('') : s;
}

function pass(root: Node) {
    const doc = root.ownerDocument || (root as Document);
    const win = doc.defaultView;
    if (!win) return;
    const walker = doc.createTreeWalker(root, win.NodeFilter.SHOW_TEXT, {
        acceptNode(n: Node) {
            const t = n.nodeValue;
            if (!t || t.length < 2 || !LAT.test(t)) return win.NodeFilter.FILTER_REJECT;
            const p = n.parentElement;
            if (!p) return win.NodeFilter.FILTER_REJECT;
            const tag = p.tagName;
            if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'TITLE') return win.NodeFilter.FILTER_REJECT;
            /* scope, by component not by element type: the atlas source list (SrcLine, p.atlas-src) is
               left exactly as it is. Its dense citation runs read worse with isolates, and that is a
               separate known defect, not something this rule is allowed to change. */
            if (p.closest('.atlas-src')) return win.NodeFilter.FILTER_REJECT;
            if (win.getComputedStyle(p).direction !== 'rtl') return win.NodeFilter.FILTER_REJECT;
            return win.NodeFilter.FILTER_ACCEPT;
        },
    });
    const todo: Text[] = [];
    let n: Node | null;
    while ((n = walker.nextNode())) todo.push(n as Text);
    for (const t of todo) {
        const next = isolate(t.nodeValue || '');
        if (next !== t.nodeValue) t.nodeValue = next;
    }
}

export function BidiIsolate() {
    React.useEffect(() => {
        let queued = 0;
        const run = () => {
            queued = 0;
            pass(document.body);
        };
        const kick = () => {
            if (queued) return;
            queued = window.setTimeout(run, 60);
        };
        run();
        const mo = new MutationObserver((recs) => {
            for (const r of recs) {
                if (r.type === 'characterData' || r.type === 'childList') { kick(); return; }
            }
        });
        mo.observe(document.body, { childList: true, subtree: true, characterData: true });
        window.addEventListener('africa-lang-changed', kick);
        return () => { mo.disconnect(); window.removeEventListener('africa-lang-changed', kick); if (queued) clearTimeout(queued); };
    }, []);
    return null;
}
