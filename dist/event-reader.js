"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.eventEvidence = eventEvidence;
exports.readEvent = readEvent;
const post = () => ({ kind: 'company post', points: 0 });
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const amount = /(?:[$€£]\s*\d[\d,.]*(?:\s*(?:billion|million|bn|[MBK]))?|\b\d[\d,.]*\s*(?:million|billion)\s+(?:dollars|euros|pounds))\b/i;
const round = /\bSeries\s+[A-Z]\b|\b(?:pre[- ]seed|seed|angel|growth|venture|[A-Z][\w-]*(?:\s+[A-Z][\w-]*)?)\s+round\b/;
function productFree(c, raw) {
    // Remove our storage wrapper before removing names quoted by the publisher.
    let text = raw.replace(/^"(.+)"(?=\s*(?:[?—]|\((?:posted|published)))/s, '$1');
    const pageText = (c.pages || []).flatMap(p => [p.title, p.description, ...p.blocks]).join('. ').slice(0, 40000);
    const products = [...pageText.matchAll(/\b(?:product (?:called|named)|our product is|introducing|announcing|meet)\s+["\u201c]?/gi)]
        .map(m => pageText.slice(m.index + m[0].length).match(/^[A-Z][\w-]*(?:\s+[A-Z][\w-]*){0,3}/)?.[0]).filter((name) => !!name);
    for (const name of products)
        text = text.replace(new RegExp(escape(name), 'g'), ' ');
    return text.replace(/["“][^"”\n]+["”]|[‘'][^’'\n]+[’']/g, ' ')
        .replace(/\b(?:[Ii]ntroducing|[Aa]nnouncing|[Mm]eet)\s+[A-Z][\w-]*(?:\s+[A-Z][\w-]*){0,3}/g, ' ')
        .replace(/\b(?:v\d+(?:\.\d+){1,4}|(?:version|release)\s+\d+(?:\.\d+){1,4}|\d+\.\d+\.\d+)(?:[-+][\w.]+)?\b/gi, ' ')
        .replace(/\((?:posted|published|last modified)[^)]*\)/gi, ' ');
}
// Reads the event grammar; callers must separately require an item/event date.
// Account aliases come only from typed identity or an accepted source record.
function eventEvidence(c, raw, filingSupport = false) {
    const aliases = [...new Set([c.name, c.wikidata?.legalName, ...(c.aliases || []), ...Object.values(c.aliasesBySource || {}).flat(), c.query && !c.query.includes('.') ? c.query : undefined, c.domain].filter((x) => !!x && x.length >= 2))];
    if (!aliases.length)
        return post();
    const who = `(?:${aliases.map(escape).join('|')})`;
    const subject = new RegExp(`\\b${who}\\b(?:\\s*,[^,]{0,70},)?\\s+(?:(?:has|have)\\s+)?(?:(?:just|recently|successfully)\\s+)?`, 'i');
    const sentences = productFree(c, raw).split(/(?<=[.!?;])\s+|\n/);
    for (const sentence of sentences) {
        if (/\b(?:not|never|rumou?red|reportedly|might|may have|could have|plans? to|expected to|will|would)\b/i.test(sentence))
            continue;
        const start = subject.exec(sentence), tail = start ? sentence.slice(start.index + start[0].length) : '';
        if (start && /^(?:raised\b|closed\s+(?:a|an|the|its)\b[^.;]{0,45}\bround\b|secured\s+(?:[$€£]\s*\d[\d,.]*\s*(?:million|billion|[MBK])?\s+(?:in\s+)?)?funding\b)/i.test(tail)) {
            const proof = sentence.match(amount)?.[0] || sentence.match(round)?.[0];
            const investor = /\b(?:led by|from|backed by)\s+[A-Z][\w-]*(?:\s+[A-Z][\w-]*){0,4}\b/.test(sentence);
            if (proof || investor || filingSupport)
                return { kind: 'funding', points: 20, proof, sentence };
        }
        if (start && /^(?:acquired\s+\S|was acquired by\s+\S|merged(?:\s+with)?\s+\S)/i.test(tail) || new RegExp(`\\b(?:acquired|merged with)\\s+${who}\\b`, 'i').test(sentence))
            return { kind: 'acquisition', points: 15, sentence };
        if (start && /^(?:appointed|named)\b[^.;]{0,100}\b(?:as\s+)?(?:chief\b|president\b)/i.test(tail))
            return { kind: 'leadership change', points: 10, sentence };
        if (start && /^opened\s+(?:an?|its|a new|its new)\s+office\s+in\s+[A-Z]/.test(tail))
            return { kind: 'expansion', points: 10, sentence };
        if (start && /^launched\s+(?:a|an|its|the|our)\s+\S/i.test(tail) && !/(?:webinar|report|white paper|podcast|guide|study|case study)/i.test(tail))
            return { kind: 'product launch', points: 5, sentence };
    }
    return post();
}
function readEvent(c, f, date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date))
        return post();
    if (f.source === 'SEC EDGAR') {
        if (/Item 3\.01\b/.test(f.value))
            return { kind: 'listing risk flag', points: 0 };
        if (/Item 4\.02\b/.test(f.value))
            return { kind: 'accounting risk flag', points: 0 };
        if (/\b(?:Form )?D(?:\/A)?\b/.test(f.value) && /offering|fund|raised/i.test(f.value))
            return { kind: 'funding', points: 20 };
        if (/Item 2\.01\b/.test(f.value))
            return { kind: 'acquisition', points: 15 };
        if (/Item 5\.02\b/.test(f.value))
            return { kind: 'leadership change', points: 10 };
        if (/Item 1\.01\b/.test(f.value))
            return { kind: 'material agreement', points: 10 };
        return { kind: f.field, points: 0 };
    }
    const filingSupport = [...(c.news || []), ...(c.facts || [])].some(n => n.source === 'SEC EDGAR' && /\b(?:Form D|8-K)\b/.test(n.value) && /funding|financing|offering|raised/i.test(n.value) && Math.abs(Date.parse(n.event_date || n.value.match(/filed (\d{4}-\d{2}-\d{2})/)?.[1] || '') - Date.parse(date)) <= 7 * 86400000);
    return eventEvidence(c, f.value, filingSupport);
}
//# sourceMappingURL=event-reader.js.map