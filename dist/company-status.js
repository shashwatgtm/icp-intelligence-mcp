"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.companyStatus = companyStatus;
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
function companyStatus(c) {
    const now = new Date().toISOString().slice(0, 10);
    for (const f of c.facts || []) {
        if (f.event_date && f.event_date > now)
            continue;
        if (f.field === 'company status') {
            const status = f.value.match(/INACTIVE|LAPSED|RETIRED|MERGED|ANNULLED|dissolved|replaced|winding down|ceased operations|shutting down|administration|liquidation|acquired/i)?.[0];
            if (status)
                return { status, fact: f };
        }
        if (f.source === 'GLEIF' && f.field === 'legal entity') {
            const status = f.value.match(/status\s+(INACTIVE|LAPSED|RETIRED|MERGED|ANNULLED)\b/i)?.[1];
            if (status)
                return { status, fact: f };
        }
    }
    const names = [c.name, c.wikidata?.legalName, ...(c.aliases || []), ...Object.values(c.aliasesBySource || {}).flat()].filter((x) => !!x);
    const who = names.length ? `(?:we|our company|${names.map(escape).join('|')})` : '(?:we|our company)';
    const action = '(winding down|wind down|ceased operations|shutting down|in administration|in liquidation|acquired by\\s+[A-Z][\\w& -]{1,70})';
    const self = new RegExp(`(?:^|\\b)${who}(?:\\s+(?:is|are|has|have|was|were|now|being))*(?:\\s*[-–—:]\\s*|\\s+)${action}`, 'i');
    const bare = new RegExp(`^(?:we are |we have |we have now |now |company )?${action}`, 'i');
    const texts = (c.pages || []).filter(p => p.kind === 'home').flatMap(p => [p.title, p.description, ...p.blocks].map(text => ({ text, url: p.url, at: p.fetched_at, source: 'Company website' })))
        .concat((c.news || []).filter(n => /^Company (?:newsroom|blog|page|feed)/.test(n.source)).map(n => ({ text: n.value.replace(/^"/, '').split('"')[0], url: n.url, at: n.fetched_at, source: n.source })));
    for (const row of texts) {
        if (/\b(?:not|never|avoid|prevent|help|customer|partner|client)\b[^.;]{0,60}(?:wind|ceased|shutting|administration|liquidation|acquired)/i.test(row.text))
            continue;
        const match = self.exec(row.text) || bare.exec(row.text);
        if (!match)
            continue;
        const found = match[1];
        if (/acquired by/i.test(found) && !/[Aa]cquired [Bb]y\s+(?![Aa]n?\b|[Tt]he\b)[A-Z][\w&-]+/.test(found))
            continue;
        const status = /acquired by/i.test(found) ? 'acquired' : found.replace(/^in /, '').replace(/^wind down$/, 'winding down');
        return { status, fact: { field: 'company status', value: status, source: row.source, url: row.url, fetched_at: row.at } };
    }
}
//# sourceMappingURL=company-status.js.map