"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.windowLabel = exports.insideWindow = exports.withSellerScope = exports.currentScope = exports.CLAIM_FACTS = void 0;
exports.factKind = factKind;
exports.evidenceGate = evidenceGate;
exports.claimFor = claimFor;
exports.sellerScope = sellerScope;
exports.verifiedHeadline = verifiedHeadline;
exports.companyDescriptions = companyDescriptions;
exports.peerGate = peerGate;
exports.suppliedScore = suppliedScore;
const node_async_hooks_1 = require("node:async_hooks");
const company_types_ts_1 = require("./company-types.js");
// The single claim-to-fact contract. Source labels alone never establish relevance.
exports.CLAIM_FACTS = {
    business: ['homepage description', 'pricing page', 'Wikidata instance', 'industry record'],
    product: ['homepage description', 'pricing page', 'Wikidata instance', 'industry record'],
    industry: ['homepage description', 'pricing page', 'Wikidata instance', 'industry record'],
    customer: ['homepage description', 'pricing page', 'customer statement'],
    pricing: ['homepage description', 'pricing page'],
    stage: ['dated funding round'],
    listing: ['exchange record'],
    hiring: ['dated job postings'],
    region: ['registered country'],
    employees: ['employee count'],
    founded: ['founding date'],
    technology: ['observed technology', 'explicit condition'],
    initiative: ['dated event'],
    trigger: ['dated event', 'dated job postings'],
    role: ['seller buyer function', 'seller role'],
    supplied: ['seller supplied score'],
    other: ['explicit condition'],
};
function factKind(f) {
    if (f.kind)
        return f.kind;
    const n = f.field.toLowerCase();
    if (n === 'homepage')
        return 'homepage description';
    if (/pricing page|^pricing$|billing model/.test(n))
        return 'pricing page';
    if (n === 'instance of')
        return 'Wikidata instance';
    if (/^industry$|sec industry code|infobox industry/.test(n))
        return 'industry record';
    if (/customer industr|industries served/.test(n))
        return 'customer statement';
    if (/stock exchange|^listing|regulated market|traded_as/.test(n))
        return 'exchange record';
    if (/funding stage|funding round/.test(n) && f.event_date)
        return 'dated funding round';
    if (/^country$|^headquarters$|registered country/.test(n) && /Wikidata|GLEIF|register|Companies House|SEC/i.test(f.source))
        return 'registered country';
    if (/^employees/.test(n))
        return 'employee count';
    if (n === 'founded')
        return 'founding date';
    if (/technology|job board in use/.test(n))
        return 'observed technology';
    if (/stated company condition/.test(n))
        return 'explicit condition';
    if (/open roles|hiring/.test(n) && f.event_date && /job board/i.test(f.source))
        return 'dated job postings';
    if (f.event_date && f.source !== 'Company sitemap')
        return 'dated event';
    return undefined;
}
function evidenceGate(claim, facts, supports = () => true) {
    const accepted = exports.CLAIM_FACTS[claim];
    const evidence = facts.filter(f => accepted.includes(factKind(f) || '') && !!f.value.trim() && supports(f));
    return { verified: evidence.length > 0, evidence, reason: `no evidence: missing ${accepted.join(' or ')} supporting this ${claim} claim${claim === 'stage' ? ' (the round needs its own date)' : ''}` };
}
function claimFor(criterion, values = []) {
    const n = criterion.toLowerCase();
    if (/\b(?:investment|initiative|readiness|partnership|adoption)\b/.test(n))
        return 'initiative';
    if (/listed|listing|public|ipo|exchange/.test(n) || values.some(v => /(?:listed|public) company/i.test(v)))
        return 'listing';
    if (/customer industr|industries served|who .*sell|their customers|its customers/.test(n))
        return 'customer';
    if (/pricing|billing|moneti[sz]|usage.based|credit.based/.test(n))
        return 'pricing';
    if (/business model|company type|type of (?:company|business)/.test(n))
        return 'business';
    if (/product type|product model|what .*sell|what .*make/.test(n))
        return 'product';
    if (/industry|industries|vertical|sector|segment|categor|niche/.test(n))
        return 'industry';
    if (/fund|series|stage|raised|investor|valuation|maturity|vc.backed|venture/.test(n))
        return 'stage';
    if (/hiring|hires? |open roles|positions|recruit|job |team growth|headcount growth|momentum|scaling/.test(n))
        return 'hiring';
    if (/region|countr|geo|location|headquarter|\bhq\b|based|market|footprint/.test(n))
        return 'region';
    if (/size|employee|headcount|staff|people/.test(n))
        return 'employees';
    if (/founded|age|years? old|inception/.test(n))
        return 'founded';
    if (/invest|spend|budget|commit|adopt|initiativ|deploy|partner|capacity|readiness/.test(n))
        return 'initiative';
    if (/tech|stack|using|uses|crm|erp/.test(n))
        return 'technology';
    return 'other';
}
const scopes = new node_async_hooks_1.AsyncLocalStorage();
const strings = (v) => typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(strings) : v && typeof v === 'object' ? Object.values(v).flatMap(strings) : [];
function sellerScope(input, now = new Date()) {
    const a = (input || {}), text = strings(input).join(' '), to = now.toISOString().slice(0, 10);
    const locations = (v) => Array.isArray(v) ? v.flatMap(locations) : v && typeof v === 'object' ? Object.entries(v).flatMap(([k, x]) => /country|countries|region|location|headquarter|geograph/i.test(k) ? strings(x) : k === 'values' && /country|region|location|headquarter|geograph/i.test(String(v.criterion || '')) ? strings(x) : locations(x)) : [];
    const identityLocations = [...locations(input), ...[...text.matchAll(/\b(?:country|countries|region|headquarters|based in|located in)\s*[:=]?\s+([^.;\n]+)/gi)].map(m => m[1])];
    let from = new Date(now.getTime() - 90 * 86400000).toISOString().slice(0, 10), label = 'default 90 days', explicit = false;
    const ago = text.match(/\b(?:last|past|previous)\s+(\d+)\s+(days?|weeks?|months?|years?)\b/i);
    const year = text.match(/\bin\s+(20\d{2})\b/i), since = text.match(/\bsince\s+([a-z]+)(?:\s+(20\d{2}))?\b/i);
    let end = to;
    if (ago) {
        const d = new Date(now);
        const n = Number(ago[1]);
        if (/month/i.test(ago[2]))
            d.setUTCMonth(d.getUTCMonth() - n);
        else if (/year/i.test(ago[2]))
            d.setUTCFullYear(d.getUTCFullYear() - n);
        else
            d.setUTCDate(d.getUTCDate() - n * (/week/i.test(ago[2]) ? 7 : 1));
        from = d.toISOString().slice(0, 10);
        label = ago[0];
        explicit = true;
    }
    else if (/\bthis year\b/i.test(text)) {
        from = `${now.getUTCFullYear()}-01-01`;
        label = 'this year';
        explicit = true;
    }
    else if (since && ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].includes(since[1].slice(0, 3).toLowerCase())) {
        const mo = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(since[1].slice(0, 3).toLowerCase());
        from = new Date(Date.UTC(Number(since[2] || now.getUTCFullYear()), mo, 1)).toISOString().slice(0, 10);
        label = since[0];
        explicit = true;
    }
    else if (year) {
        from = `${year[1]}-01-01`;
        end = `${year[1]}-12-31` < to ? `${year[1]}-12-31` : to;
        label = year[0];
        explicit = true;
    }
    return { from, to: end, label, explicit, product: [a.product_category, a.product_description, a.product].filter(x => typeof x === 'string').join(' '), role: typeof a.typical_champion === 'string' ? a.typical_champion : text.match(/(?:first contact|buyer role|champion|buyer)\s*[:=]\s*([^.;,]+)/i)?.[1]?.trim(), text, identityLocations };
}
const currentScope = () => scopes.getStore() || sellerScope({});
exports.currentScope = currentScope;
const withSellerScope = (input, work) => scopes.run(sellerScope(input), work);
exports.withSellerScope = withSellerScope;
const insideWindow = (d, scope = (0, exports.currentScope)()) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d >= scope.from && d <= scope.to;
exports.insideWindow = insideWindow;
const windowLabel = () => `${(0, exports.currentScope)().label} (${(0, exports.currentScope)().from} to ${(0, exports.currentScope)().to})`;
exports.windowLabel = windowLabel;
function verifiedHeadline(cells, criteria) {
    const filled = cells.filter(x => x.verified && !x.missing), critical = cells.filter((_, i) => criteria[i]?.importance !== 'nice_to_have');
    const enough = filled.length > 0 && (!critical.length || critical.filter(x => x.verified && !x.missing).length * 2 >= critical.length);
    const got = filled.reduce((n, x) => n + (x.points || 0), 0), max = cells.reduce((n, x) => n + x.weight, 0);
    const coverage = `${filled.length} of ${cells.length} criteria verified`;
    return { enough, got, max, coverage, text: enough ? `Score: ${got} of ${max}; ${coverage}` : `not scored: too few verified criteria; ${coverage}` };
}
function companyDescriptions(c) {
    return [...c.facts.filter(f => ['industry', 'instance of', 'infobox industry', 'SEC industry code'].includes(f.field)), ...c.pages.filter(p => ['home', 'pricing'].includes(p.kind)).map(p => ({ field: p.kind === 'home' ? 'homepage' : 'pricing page', value: [p.title, p.description, ...(p.kind === 'pricing' ? p.blocks : [])].join('. '), source: 'Company website', url: p.url, fetched_at: p.fetched_at }))];
}
const industryWords = ['software', 'dental', 'healthcare', 'logistics', 'banking', 'insurance', 'manufacturing', 'retail', 'telecom', 'education', 'restaurant', 'hospitality', 'energy', 'construction'];
function peerGate(seed, peer) {
    const a = companyDescriptions(seed), b = companyDescriptions(peer);
    const read = (c, fs) => {
        const text = [...fs, ...c.facts.filter(f => f.field === 'description')].map(f => f.value).join('. ').toLowerCase();
        const customers = [...text.matchAll(/\b(?:for|serving|sells? to)\s+([^.;]+)/g)].map(m => m[1]).join(' ');
        const side = /\bb2c\b|\bpersonal\b|\bfor (?:drivers|consumers|shoppers)\b|\b(?:consumers?|individuals|households|families|patients)\b/.test(text) ? 'consumer' : /\bb2b\b|\b(?:businesses|enterprises|companies|clinics|teams)\b/.test(text) ? 'business' : '';
        return { text, customers: industryWords.filter(w => new RegExp(`\\b${w}\\b`).test(customers)), side };
    };
    const x = read(seed, a), y = read(peer, b);
    const sharedIds = seed.wikidata?.industryIds.filter(q => peer.wikidata?.industryIds.includes(q)) || [];
    const shared = sharedIds.map(q => seed.wikidata.industries[seed.wikidata.industryIds.indexOf(q)]).filter(Boolean);
    const industryTerms = [...new Set(shared.flatMap(s => [s.toLowerCase().replace(/\s+industry$/, ''), ...industryWords.filter(w => s.toLowerCase().includes(w))]))];
    const vendor = [...y.text.matchAll(/\b(?:software|services|platform|tools|solutions)\b[^.;]{0,60}\b(?:for|serving|to)\s+([^.;]+)/g)].some(m => industryTerms.some(term => (` ${m[1]} `).includes(` ${term} `)));
    const business = !!peer.wikidata?.instanceIds?.some(q => company_types_ts_1.BUSINESS.has(q)) && !!peer.wikidata?.website;
    const sidesAgree = !x.side || !y.side || x.side === y.side;
    const customersAgree = !x.customers.length || !y.customers.length || x.customers.some(w => y.customers.includes(w));
    const pass = business && shared.length > 0 && evidenceGate('industry', a).verified && evidenceGate('industry', b).verified && sidesAgree && customersAgree && !vendor;
    const side = x.side && y.side ? `${x.side} buyers` : 'buyer side not checked';
    const reason = !business ? 'no evidence: company instance and official website required' : !shared.length ? 'no evidence: shared industry class required' : vendor ? 'vendor to the seed industry, not a peer' : !sidesAgree ? 'buyer side conflicts with the seed' : !customersAgree ? 'customer industry conflicts with the seed' : 'no evidence: cited industry facts required';
    return { verified: pass, facts: pass ? [...a, ...b, ...peer.facts.filter(f => ['description', 'country', 'official website'].includes(f.field))] : [], shared: pass ? `${side}; shared industry class ${shared.join(', ')}` : '', reason };
}
function suppliedScore(value, label) {
    if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 100)
        return undefined;
    const gate = evidenceGate('supplied', [{ field: label, kind: 'seller supplied score', value: String(value), source: 'Seller input', url: '', fetched_at: new Date().toISOString() }]);
    return gate.verified ? value : undefined;
}
//# sourceMappingURL=evidence-gate.js.map