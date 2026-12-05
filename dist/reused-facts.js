"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.employeeFacts = employeeFacts;
exports.structuredFundingStage = structuredFundingStage;
exports.fundingFacts = fundingFacts;
function employeeFacts(c) {
    const facts = c.facts.filter(f => (/^employees/.test(f.field) && (/^\s*\d/.test(f.value) || /register/.test(f.field))) && (!/Wikidata|Wikipedia/.test(f.source) || !!f.event_date || /\b(?:as of|in) 20\d{2}\b/.test(f.value)));
    for (const p of c.pages)
        for (const text of [p.title, p.description, ...p.blocks]) {
            if (!text || /\b(?:for|companies with|businesses with)\b[^.;]{0,60}\bemployees?\b/i.test(text) || /\b(?:customers?|clients?|partners?|users?|members?)\b[^.;]{0,60}\b(?:employees?|staff|team)\b/i.test(text))
                continue;
            const match = text.match(/\b(\d[\d,]*(?:\s*(?:to|[-–—])\s*\d[\d,]*)?)\s+(?:full[- ]time\s+)?employees?\b/i)
                || text.match(/\b(?:we (?:employ|have)|our (?:team|workforce|headcount)(?: of| is|:)?|team of)\s+(\d[\d,]*(?:\s*(?:to|[-–—])\s*\d[\d,]*)?)(?:\s+(?:people|staff|employees))?\b/i);
            if (!match)
                continue;
            // A lower/upper bound or approximation is not an exact count or closed band.
            if (/\b(?:over|under|more than|fewer than|less than|about|around|approximately|nearly|at least|up to)\s*$/i.test(text.slice(0, match.index)))
                continue;
            const year = text.match(/\b(?:as of|in)\s+(20\d{2})\b/i)?.[1];
            facts.push({ field: 'employees (company page)', kind: 'company employee statement', value: `${match[1]}${year ? ` (as of ${year})` : ' (company statement; no as-of year given)'}`, source: 'Company website', url: p.url, fetched_at: p.fetched_at, event_date: year });
        }
    const stamp = (f) => f.event_date || f.value.match(/(?:as of|in) (20\d{2})/)?.[1] || f.fetched_at;
    return facts.sort((a, b) => stamp(b).localeCompare(stamp(a)));
}
function structuredFundingStage(text) {
    const m = text.match(/\bseries\s+([a-z])\b/i);
    if (m)
        return `Series ${m[1].toUpperCase()}`;
    if (/\bpre[- ]seed\b/i.test(text))
        return 'Pre-seed';
    if (/\bseed (?:round|funding|capital)\b/i.test(text))
        return 'Seed';
}
function fundingFacts(c) {
    return c.facts.filter(f => /funding (?:stage|round)/i.test(f.field) && !!f.event_date).flatMap(f => {
        const stage = structuredFundingStage(f.value);
        return stage ? [{ stage, text: f.value, date: f.event_date, url: f.url, source: f.source, at: f.fetched_at }] : [];
    });
}
//# sourceMappingURL=reused-facts.js.map