"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LOOKUP_DESCRIPTIONS = exports.CUSTOMER_DOMAIN = exports.ACCOUNT_DOMAIN = exports.LOOKUP_INPUTS = exports.LOOKUP_TOOLS = exports.lookupsEnabled = void 0;
exports.heartRead = heartRead;
exports.lookupSection = lookupSection;
// Uniqueness rebuild (4 Dec 2026, SPEC-ICP.md): what each kept ICP tool looks up at call time, and the section it prints.
// The section comes first in the answer, so the looked up facts visibly change what the seller reads. Typed input sections
// follow unchanged. HEART (the owner's framework: Hero Making, Expert Authority, Anxiety Reduction, Relationship, Trust) only
// labels which public signal supports which letter; Relationship is never read from public data, it is asked from the seller.
const lookup_ts_1 = require("./lookup.js");
// The offline test suite sets this global (tests/setup-lookup-off.mjs) so no test reaches the network; runtime reads no environment.
const lookupsEnabled = () => !globalThis.__HELIX_LOOKUP_OFF__;
exports.lookupsEnabled = lookupsEnabled;
exports.LOOKUP_TOOLS = ['buyer_group_analyzer', 'icp_deep_dive', 'icp_scoring_model', 'account_prioritization', 'lookalike_signal_generator', 'icp_gap_analysis'];
const DOMAIN = (what) => ({ type: 'string', description: `Optional: the ${what}'s own website domain, for example "browserstack.com". Used to look up public company facts at call time (its own website pages, Wikidata, GLEIF). Company facts only. Format is text.` });
const NAME = (what) => ({ type: 'string', description: `Optional: the ${what}'s company name as registered or commonly written, for example "CloudSEK". Used to look up public company facts at call time. Format is text.` });
// New optional inputs per tool (added to the input schema before the input guard reads it).
exports.LOOKUP_INPUTS = {
    buyer_group_analyzer: { target_company: NAME('target account'), target_domain: DOMAIN('target account') },
    icp_deep_dive: { seller_domain: DOMAIN('seller (your company)') },
    icp_scoring_model: { seller_domain: DOMAIN('seller (your company)'), test_accounts: { type: 'array', maxItems: 5, items: { type: 'string', description: 'A real company website domain. Format is text.' }, description: 'Optional: up to 5 real company website domains to score with this model using facts looked up at call time (Wikidata, GLEIF, homepage technology). Format is a JSON array. For example, ["shipsy.ai","delhivery.com"].' } },
    account_prioritization: {},
    lookalike_signal_generator: { best_customer_domain: DOMAIN('best customer'), best_customer_name: NAME('best customer') },
    icp_gap_analysis: { seller_domain: DOMAIN('seller (your company)') },
};
// The account list items take an optional domain too.
exports.ACCOUNT_DOMAIN = { type: 'string', description: "Optional: the account's own website domain, used to look up public signals at call time (its news pages, Wikidata, GLEIF, GDELT news). Format is text." };
exports.CUSTOMER_DOMAIN = { type: 'string', description: "Optional: this customer's website domain, used to look up its public firmographics at call time (Wikidata, GLEIF). Format is text." };
exports.LOOKUP_DESCRIPTIONS = {
    buyer_group_analyzer: ' Looks up the named target company at call time (its own careers, security, supplier and news pages; Wikidata parent, subsidiaries, listing and country; the GLEIF legal entity record) and ties each buying role to a cited company fact with its link and fetch date, then reads that evidence per role with Helix\'s HEART x JTBD framework (Hero Making, Expert Authority, Anxiety Reduction, Relationship, Trust; the job each role hires the purchase for); MISSING where a source has nothing. Role titles only, never personal data.',
    icp_deep_dive: ' Looks up your own public customer evidence at call time (the customers, case study and industries pages of your website, plus Wikidata) and compares it with the customers you typed, each fact cited with its link and fetch date.',
    icp_scoring_model: ' Scores up to 5 real companies with your model using facts looked up at call time (Wikidata country, industry, employees and listing; GLEIF legal entity; technology seen on their homepage), each cited; a criterion with no public fact shows MISSING and is never scored as 0.',
    account_prioritization: ' For accounts given with a website domain, looks up public signals at call time (news pages, GDELT news from the last 90 days, Wikidata, GLEIF) and shows each dated trigger with its link next to your typed scores.',
    lookalike_signal_generator: ' Looks up your best customer at call time (Wikidata industry, country, size and parent; technology seen on its homepage) and lists real lookalike companies from Wikidata with the same industry and country, each with its link.',
    icp_gap_analysis: ' Looks up your public customer evidence at call time (your website customers, case study and industries pages) and shows where it differs from the ICP you wrote, cited with links and fetch dates.',
};
const str = (v) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
const head = (title, cs) => `## ${title}\n\n**What we looked up** (at call time, public company facts only):\n${(0, lookup_ts_1.sourcesBlock)(cs)}\n`;
const quote = (c, kinds, max = 4) => c.pages.filter(p => kinds.includes(p.kind)).flatMap(p => p.blocks.slice(0, max).map(b => `> ${(0, lookup_ts_1.e)(b)}\n> ${(0, lookup_ts_1.cite)({ source: `${c.name || c.domain} ${p.kind} page`, url: p.url, fetched_at: p.fetched_at })}`)).join('\n\n');
const has = (c, kind) => c.pages.find(p => p.kind === kind);
const fact = (c, field) => c.facts.find(f => f.field === field);
const line = (text, f) => `- ${text}${f ? ` (${(0, lookup_ts_1.cite)(f)})` : ''}`;
const MISSING_LINE = (what) => `- ${what}: MISSING (no public source found at call time).`;
// --------------------------------------------------------------------------------------------- buyer_group_analyzer
async function buyerGroup(a) {
    const name = str(a.target_company), domain = str(a.target_domain);
    if (!name && !domain)
        return { text: '## Target company lookup\n\nNo target company or domain given, so nothing was looked up. Add target_company or target_domain to tie each buying role to cited facts about that company.\n', found: 0, companies: 0 };
    const c = await (0, lookup_ts_1.companyLookup)(name, domain, { pages: ['careers', 'security', 'suppliers', 'news', 'investors', 'about'], maxPages: 4, news: true, edgar: true });
    const w = c.wikidata;
    const out = [];
    const wd = c.sources.find(s => s.source === 'Wikidata' && s.status === 'found');
    const wdRef = wd ? { source: 'Wikidata', url: wd.url, fetched_at: wd.at } : undefined;
    if (w?.listed.length)
        out.push(line(`**Listed on ${(0, lookup_ts_1.e)(w.listed.join(', '))}**: a material vendor contract may need finance and risk sign off under board approved limits (an audit or risk committee view is likely); ask for the delegation of authority. HEART: Expert Authority (E), for the economic buyer.`, wdRef));
    if (w?.parent.length)
        out.push(line(`**Part of ${(0, lookup_ts_1.e)(w.parent.join(', '))}**: check whether group IT, security or procurement must approve, and which entity signs. HEART: Expert Authority (E), for the economic buyer.`, wdRef));
    if (w?.subsidiaries.length)
        out.push(line(`**${w.subsidiaries.length} subsidiaries listed** (for example ${(0, lookup_ts_1.e)(w.subsidiaries.slice(0, 4).join(', '))}): confirm the buying entity and whether one deal can cover the group.`, wdRef));
    const le = fact(c, 'legal entity');
    if (le)
        out.push(line(`**Contracting entity on record:** ${(0, lookup_ts_1.e)(le.value)}.`, le));
    const sup = has(c, 'suppliers');
    if (sup)
        out.push(line(`**Supplier or procurement page found** (${(0, lookup_ts_1.e)(sup.title || sup.url)}): a formal vendor onboarding step exists; plan the procurement owner into the buying group from the first call.`, { source: 'Company website', url: sup.url, fetched_at: sup.fetched_at }));
    const sec = has(c, 'security');
    if (sec)
        out.push(line(`**Security or trust page found** (${(0, lookup_ts_1.e)(sec.title || sec.url)}): a security review owner is likely (the technical evaluator or a CISO office). HEART: Trust (T), for the technical evaluator.`, { source: 'Company website', url: sec.url, fetched_at: sec.fetched_at }));
    const car = has(c, 'careers');
    if (car) {
        const roleWords = /(security|procurement|purchasing|finance|risk|compliance|legal|data|IT |information technology|engineering|operations|revenue|sales|marketing|customer success|quality)/i;
        const hits = car.blocks.filter(b => roleWords.test(b)).slice(0, 3);
        out.push(line(hits.length ? `**Careers page** mentions functions that may sit in the buying group: ${hits.map(h => `"${(0, lookup_ts_1.e)(h.slice(0, 120))}"`).join('; ')}.` : `**Careers page found** but no function names in the text read; check open roles by hand.`, { source: 'Company website', url: car.url, fetched_at: car.fetched_at }));
    }
    const emp = fact(c, 'employees');
    if (emp)
        out.push(line(`**Employees reported:** ${(0, lookup_ts_1.e)(emp.value)}. Compare with the company size you typed${str(a.target_company_size) ? ` (${(0, lookup_ts_1.e)(str(a.target_company_size))})` : ''}.`, emp));
    for (const n of c.news.slice(0, 4)) {
        const lens = n.field === 'outage or breach' || n.field === 'regulation' || n.field === 'layoffs' ? 'Anxiety Reduction (A): lead with risk and proof for end users and the economic buyer' : n.field === 'funding' || n.field === 'expansion' || n.field === 'product launch' || n.field === 'acquisition' ? 'Hero Making (H): a growth moment your champion can own' : n.field === 'leadership change' ? 'Expert Authority (E): re-confirm the economic buyer and the champion\'s standing' : 'context for discovery';
        out.push(line(`**News, ${(0, lookup_ts_1.e)(n.field)}:** ${(0, lookup_ts_1.e)(n.value)}. HEART: ${lens}.`, n));
    }
    if (!out.length)
        out.push(MISSING_LINE('Company facts that change the buying group'));
    const text = `${head(`Buying group signals at ${(0, lookup_ts_1.e)(c.name || name || c.domain)}`, [c])}\n${out.join('\n')}\n\n${heartRead(c, str(a.product_category) || '')}\nHEART Relationship (R) is not read from public data: ask your champion who they already work with in each role.\n\n**Company facts used:**\n${(0, lookup_ts_1.factsTable)(c)}\n`;
    return { text, found: (0, lookup_ts_1.found)([c]), companies: 1 };
}
function heartRead(c, product) {
    const sig = { H: [], E: [], T: [], A: [] };
    const ref = (f) => ({ source: f.source, url: f.url, fetched_at: f.fetched_at });
    for (const n of c.news) {
        if (['funding', 'expansion', 'product launch', 'acquisition', 'partnership', 'results'].includes(n.field))
            sig.H.push({ text: `${n.field} news`, ref: ref(n) });
        if (['outage or breach', 'regulation', 'layoffs'].includes(n.field))
            sig.A.push({ text: `${n.field} news`, ref: ref(n) });
        if (n.field === 'leadership change')
            sig.E.push({ text: 'leadership change news', ref: ref(n) });
    }
    for (const f of c.facts) {
        if (f.field === 'stock exchange')
            sig.E.push({ text: `listed (${f.value})`, ref: ref(f) });
        if (f.field === 'latest annual report (10-K)' || f.field === 'fiscal year end')
            sig.E.push({ text: `${f.field}: ${f.value}`, ref: ref(f) });
        if (f.field === 'parent organisation')
            sig.E.push({ text: `part of ${f.value}`, ref: ref(f) });
        if (f.field === 'legal entity')
            sig.E.push({ text: 'contracting entity on record', ref: ref(f) });
        if (f.field === 'employees')
            sig.H.push({ text: `employees reported ${f.value}`, ref: ref(f) });
    }
    const site = (p) => ({ source: 'Company website', url: p.url, fetched_at: p.fetched_at });
    const sec = has(c, 'security');
    if (sec)
        sig.T.push({ text: 'security or trust page', ref: site(sec) });
    const sup = has(c, 'suppliers');
    if (sup)
        sig.E.push({ text: 'supplier onboarding page', ref: site(sup) });
    const car = has(c, 'careers');
    if (car && car.blocks.some(b => /security|engineering|IT |information technology|data|platform|architect/i.test(b)))
        sig.T.push({ text: 'careers page names technical functions', ref: site(car) });
    if (car && car.blocks.some(b => /operations|support|service|analyst|associate|agent/i.test(b)))
        sig.A.push({ text: 'careers page names front line functions', ref: site(car) });
    if (c.tech.length)
        sig.T.push({ text: `technology seen on homepage: ${c.tech.slice(0, 5).map(t => t.value).join(', ')}`, ref: ref(c.tech[0]) });
    const what = product || 'what you sell';
    const rows = [
        ['Champion', 'H, Hero Making', `be seen to deliver a visible win with ${what} this year`, 'H'],
        ['Economic buyer', 'E, Expert Authority', `approve spend on ${what} that holds up to finance, audit and group review`, 'E'],
        ['Technical evaluator', 'T, Trust', `prove ${what} fits the current stack, security and data rules`, 'T'],
        ['End user', 'A, Anxiety Reduction', 'get the daily work done without new risk or extra steps', 'A'],
    ];
    const body = rows.map(([role, letter, job, k]) => {
        const l = sig[k];
        const status = !l.length ? 'MISSING' : l.length >= 2 ? 'evidence found' : 'thin';
        const ev = !l.length ? 'No public signal found: ask in discovery.' : l.slice(0, 3).map(x => { const u = (0, lookup_ts_1.safeUrl)(x.ref.url); return `${(0, lookup_ts_1.e)(x.text)} (${u ? `[${(0, lookup_ts_1.e)(x.ref.source)}](${u})` : (0, lookup_ts_1.e)(x.ref.source)}, ${x.ref.fetched_at.slice(0, 16).replace('T', ' ')} UTC)`; }).join('; ');
        return `| ${role} | ${letter} | ${(0, lookup_ts_1.e)(job)} | ${status} | ${ev.replace(/\|/g, '/')} |`;
    });
    body.push('| Coach | R, Relationship | help the deal go the way the organisation needs | ask the seller | Never read from public data: ask your champion who they already work with. |');
    return `**HEART x JTBD read by buying role** (public evidence counted per letter; no composite score):\n\n| Role | HEART letter | Job this role hires the purchase for (JTBD) | Evidence | Cited public signals |\n|---|---|---|---|---|\n${body.join('\n')}\n`;
}
// ------------------------------------------------------------------------------- seller customer evidence (deep dive, gap)
const VERTICALS = [
    ['logistics tech', /logistic|supply chain|shipping|freight|transport|delivery|warehous|courier|3pl/i], ['fintech', /fintech|bank|payment|lending|insur|financial services|wealth|credit/i],
    ['SaaS', /\bsaas\b|software as a service|cloud software/i], ['vertical SaaS', /construction|real estate|healthcare software|hospitality|restaurant|legal tech|edtech|education/i],
    ['AI native', /\bai\b|artificial intelligence|machine learning|genai|llm/i], ['ITeS', /\bites\b|outsourc|bpo|it services|managed services|consulting/i],
    ['telecom', /telecom|telco|mobile operator|carrier|5g|isp\b/i], ['software', /software|developer|devops|platform/i], ['cybersecurity', /security|cyber|threat|identity|fraud/i],
    ['retail and ecommerce', /retail|e-?commerce|consumer|marketplace|d2c|cpg|fmcg/i], ['manufacturing', /manufactur|industrial|automotive|factory/i], ['travel', /travel|airline|aviation|hotel|mobility/i],
    ['media', /media|publishing|entertainment|gaming/i], ['public sector', /government|public sector|municipal/i], ['energy', /energy|utilit|oil|gas|renewable/i],
];
function customerEvidence(c) {
    const industries = new Map();
    for (const p of c.pages.filter(p => ['customers', 'industries', 'solutions', 'home'].includes(p.kind))) {
        // The homepage counts only for its title and description; customer, industry and solution pages count in full.
        for (const b of [p.title, p.description, ...(p.kind === 'home' ? [] : p.blocks)])
            for (const [v, re] of VERTICALS) {
                const m = b.match(re);
                if (!m)
                    continue;
                const l = industries.get(v) || [];
                if (!l.some(x => x.url === p.url))
                    l.push({ url: p.url, word: m[0] });
                industries.set(v, l);
            }
    }
    return { industries, quotes: quote(c, ['customers', 'industries'], 5) };
}
async function sellerEvidence(a, title, compare, compareLabel) {
    const name = str(a.company), domain = str(a.seller_domain);
    if (!name && !domain)
        return { text: `## ${title}\n\nNo company name or seller_domain given, so your public customer evidence was not looked up. Add seller_domain to compare your ICP with the customers your own website shows.\n`, found: 0, companies: 0 };
    const c = await (0, lookup_ts_1.companyLookup)(name, domain, { pages: ['customers', 'industries', 'solutions'], maxPages: 3 });
    const ev = customerEvidence(c);
    const shown = [...ev.industries.keys()];
    const typed = compare.map(x => x.toLowerCase());
    const matchTyped = (v) => typed.some(t => t && (t.includes(v.toLowerCase()) || v.toLowerCase().includes(t) || (VERTICALS.find(([n]) => n === v)?.[1].test(t) ?? false)));
    const lines = [];
    if (!c.pages.length)
        lines.push(MISSING_LINE('Customer and industry pages on your website'));
    else {
        lines.push(`- **Industry words found on your own pages** (word matched, then the page; check each before you rely on it): ${shown.length ? shown.map(v => { const x = ev.industries.get(v)[0]; return `${(0, lookup_ts_1.e)(v)} ("${(0, lookup_ts_1.e)(x.word)}" on [this page](${(0, lookup_ts_1.safeUrl)(x.url)}))`; }).join(', ') : 'none matched in the pages read'}.`);
        if (typed.length) {
            const both = shown.filter(matchTyped), siteOnly = shown.filter(v => !matchTyped(v));
            const typedOnly = compare.filter(t => !shown.some(v => (VERTICALS.find(([n]) => n === v)?.[1].test(t)) || t.toLowerCase().includes(v.toLowerCase())));
            lines.push(`- **In both your ${(0, lookup_ts_1.e)(compareLabel)} and your website:** ${both.length ? (0, lookup_ts_1.e)(both.join(', ')) : 'none'}.`);
            lines.push(`- **On your website but not in your ${(0, lookup_ts_1.e)(compareLabel)}:** ${siteOnly.length ? (0, lookup_ts_1.e)(siteOnly.join(', ')) + ' (either a segment your ICP leaves out, or website copy that attracts the wrong buyers)' : 'none'}.`);
            lines.push(`- **In your ${(0, lookup_ts_1.e)(compareLabel)} but not on your website:** ${typedOnly.length ? (0, lookup_ts_1.e)(typedOnly.join(', ')) + ' (buyers here find no proof on your site: add a case study or industry page)' : 'none'}.`);
        }
        const tl = c.pages.map(p => `${p.kind}: ${p.title || p.url}`).slice(0, 4);
        lines.push(`- **Pages read:** ${(0, lookup_ts_1.e)(tl.join('; '))}.`);
    }
    const text = `${head(title, [c])}\n${lines.join('\n')}\n\n${ev.quotes ? `**What your pages say** (verbatim):\n\n${ev.quotes}\n\n` : ''}**Company facts:**\n${(0, lookup_ts_1.factsTable)(c)}\n`;
    return { text, found: (0, lookup_ts_1.found)([c]), companies: 1 };
}
// ------------------------------------------------------------------------------------------------ icp_scoring_model
async function scoring(a) {
    const doms = (Array.isArray(a.test_accounts) ? a.test_accounts : []).map(str).filter(Boolean).slice(0, 5);
    if (!doms.length)
        return sellerEvidence(a, 'Your public customer evidence (to test the model on)', [], 'criteria');
    const crit = (Array.isArray(a.scoring_criteria) ? a.scoring_criteria : []);
    const cs = await Promise.all(doms.map(d => (0, lookup_ts_1.companyLookup)(undefined, d, { pages: [], maxPages: 0 })));
    const rows = [];
    for (const c of cs) {
        const w = c.wikidata;
        const cells = crit.map(k => {
            const n = String(k.criterion || '').toLowerCase();
            const vals = (k.values || []).map(String);
            let fv, shown = '';
            if (/region|countr|geo|market|location/.test(n)) {
                fv = fact(c, 'country') || fact(c, 'legal entity');
                shown = fv?.value || '';
            }
            else if (/size|employee|headcount|staff/.test(n)) {
                fv = fact(c, 'employees');
                shown = fv?.value || '';
            }
            else if (/industr|vertical|sector|segment/.test(n)) {
                fv = fact(c, 'industry');
                shown = fv?.value || '';
            }
            else if (/listed|public|ipo/.test(n)) {
                fv = fact(c, 'stock exchange');
                shown = fv?.value || 'not listed on Wikidata';
            }
            else if (/tech|stack|uses|crm|tool|platform|tms|erp/.test(n)) {
                const t = c.tech.map(x => x.value);
                fv = c.tech[0];
                shown = t.length ? t.join(', ') : '';
            }
            if (!shown)
                return `${(0, lookup_ts_1.e)(k.criterion)}: MISSING`;
            const hit = vals.find(v => { const vl = v.toLowerCase(); const sl = shown.toLowerCase(); return vl.length > 2 && (sl.includes(vl) || vl.split(/[ ,]+/).some(wd => wd.length > 3 && sl.includes(wd))); });
            return `${(0, lookup_ts_1.e)(k.criterion)}: ${(0, lookup_ts_1.e)(shown)}${hit ? ` (matches "${(0, lookup_ts_1.e)(hit)}")` : ' (no listed value matched: score by hand)'}${fv && (0, lookup_ts_1.safeUrl)(fv.url) ? ` [source](${(0, lookup_ts_1.safeUrl)(fv.url)})` : ''}`;
        });
        const missing = cells.filter(x => x.endsWith('MISSING')).length;
        rows.push(`| ${(0, lookup_ts_1.e)(c.name || c.domain)} | ${cells.join('<br>') || 'no criteria given'} | ${missing ? `${missing} of ${crit.length} MISSING: incomplete, not low` : 'all criteria have a public fact'} |`);
        void w;
    }
    const text = `${head('Your model applied to real companies (facts looked up at call time)', cs)}\n| Company | Criterion: looked up fact | Completeness |\n|---|---|---|\n${rows.join('\n')}\n\nA criterion with no public fact is MISSING and is never scored as 0. Confirm matches before you rely on them.\n\n${cs.map(c => `**${(0, lookup_ts_1.e)(c.name || c.domain)}:**\n${(0, lookup_ts_1.factsTable)(c)}`).join('\n\n')}\n`;
    return { text, found: (0, lookup_ts_1.found)(cs), companies: cs.length };
}
// ---------------------------------------------------------------------------------------------- account_prioritization
async function accounts(a) {
    const list = (Array.isArray(a.accounts) ? a.accounts : []);
    const withDomain = list.filter(x => str(x?.domain)).slice(0, 8);
    if (!withDomain.length)
        return { text: '## Public signals per account\n\nNo account was given with a website domain, so no public signals were looked up. Add a domain to each account to see dated triggers (news, filings) next to your typed scores.\n', found: 0, companies: 0 };
    const cs = await Promise.all(withDomain.map(x => (0, lookup_ts_1.companyLookup)(str(x.name), x.domain, { pages: ['news'], maxPages: 1, news: true, edgar: true })));
    const rows = cs.map((c, i) => {
        const triggers = [...c.news.slice(0, 3).map(n => `${(0, lookup_ts_1.e)(n.field)}: ${(0, lookup_ts_1.e)(n.value)} [link](${(0, lookup_ts_1.safeUrl)(n.url)})`),
            ...c.pages.filter(p => p.kind === 'news').flatMap(p => (p.dates.length ? [`newsroom dates seen: ${(0, lookup_ts_1.e)(p.dates.slice(0, 3).join(', '))} [page](${(0, lookup_ts_1.safeUrl)(p.url)})`] : p.blocks.slice(0, 1).map(b => `newsroom: "${(0, lookup_ts_1.e)(b.slice(0, 120))}" [page](${(0, lookup_ts_1.safeUrl)(p.url)})`))),
            ...c.facts.filter(f => f.field === 'latest filing').map(f => `${(0, lookup_ts_1.e)(f.field)}: ${(0, lookup_ts_1.e)(f.value)} [EDGAR](${(0, lookup_ts_1.safeUrl)(f.url)})`)];
        return `| ${(0, lookup_ts_1.e)(withDomain[i].name || c.name || c.domain)} | ${triggers.length ? triggers.join('<br>') : 'MISSING: no dated public signal found'} | ${c.news.length ? 'yes' : 'no'} |`;
    });
    const text = `${head('Public signals per account (looked up at call time)', cs)}\n| Account | Dated public signals | News trigger in the last 90 days |\n|---|---|---|\n${rows.join('\n')}\n\nThese signals are shown next to your typed intent score, not mixed into it. Where an account has a fresh trigger and a low typed intent, check the intent score first.\n`;
    return { text, found: (0, lookup_ts_1.found)(cs), companies: cs.length };
}
// ------------------------------------------------------------------------------------------ lookalike_signal_generator
async function lookalike(a) {
    const name = str(a.best_customer_name), domain = str(a.best_customer_domain);
    if (!name && !domain)
        return { text: '## Best customer lookup\n\nNo best_customer_domain or best_customer_name given, so nothing was looked up. Add your best customer\'s website domain to build signals from its public facts and get a list of real lookalike companies.\n', found: 0, companies: 0 };
    const c = await (0, lookup_ts_1.companyLookup)(name, domain, { pages: [], maxPages: 0 });
    const lines = [];
    const w = c.wikidata;
    if (w?.industries.length)
        lines.push(line(`Industry signal: **${(0, lookup_ts_1.e)(w.industries.join(', '))}**`, fact(c, 'industry')));
    if (w?.countries.length)
        lines.push(line(`Country signal: **${(0, lookup_ts_1.e)(w.countries.join(', '))}**`, fact(c, 'country')));
    if (w?.employees)
        lines.push(line(`Size signal: **${(0, lookup_ts_1.e)(w.employees)} employees**; look for companies of a similar size band`, fact(c, 'employees')));
    if (c.tech.length)
        lines.push(line(`Technology signal (seen on its homepage): **${(0, lookup_ts_1.e)(c.tech.map(t => t.value).join(', '))}**; companies running the same tools are a technographic lookalike`, c.tech[0]));
    if (!lines.length)
        lines.push(MISSING_LINE('Firmographic and technology signals for this customer'));
    let looks = '';
    if (w?.industryIds.length && w.countryIds.length) {
        const q = `SELECT ?item ?itemLabel ?site WHERE { ?item wdt:P452 wd:${w.industryIds[0]}; wdt:P17 wd:${w.countryIds[0]}; wdt:P856 ?site; wdt:P31 ?t. VALUES ?t { wd:Q4830453 wd:Q783794 wd:Q6881511 wd:Q891723 wd:Q1058914 wd:Q18388277 wd:Q167037 wd:Q1589009 } FILTER(?item != wd:${w.id}) SERVICE wikibase:label { bd:serviceParam wikibase:language "en". } } LIMIT 25`;
        const at = new Date().toISOString();
        const got = await (0, lookup_ts_1.getText)(`https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(q)}`, { timeoutMs: 5000, headers: { Accept: 'application/sparql-results+json' } });
        let rows = [];
        try {
            rows = (JSON.parse(got.text).results.bindings || []).map((b) => ({ label: b.itemLabel?.value, site: b.site?.value, id: String(b.item?.value || '').split('/').pop() })).filter((r) => r.label && !/^Q\d+$/.test(r.label));
        }
        catch { /* MISSING below */ }
        const seen = new Set();
        rows = rows.filter(r => !seen.has(r.label) && seen.add(r.label)).slice(0, 10);
        c.sources.push({ source: 'Wikidata lookalike query', status: got.ok ? (rows.length ? 'found' : 'not found') : 'unavailable', detail: got.ok ? `${rows.length} companies with the same industry and country` : (got.error || `HTTP ${got.status}`), at });
        looks = rows.length ? `\n**Real lookalike companies** (same industry and country on Wikidata, queried ${at.slice(0, 16).replace('T', ' ')} UTC; check fit before outreach):\n${rows.map(r => `- ${(0, lookup_ts_1.e)(r.label)}: ${(0, lookup_ts_1.e)(r.site.replace(/^https?:\/\//, '').replace(/\/$/, ''))} ([Wikidata](https://www.wikidata.org/wiki/${r.id}))`).join('\n')}\n` : '\n**Real lookalike companies:** MISSING (the Wikidata query returned none or did not answer in time).\n';
    }
    const text = `${head(`Lookalike signals from ${(0, lookup_ts_1.e)(c.name || name || c.domain)}`, [c])}\n${lines.join('\n')}\n${looks}\n**Company facts:**\n${(0, lookup_ts_1.factsTable)(c)}\n`;
    return { text, found: (0, lookup_ts_1.found)([c]) + (looks.includes('Wikidata](') ? 1 : 0), companies: 1 };
}
async function lookupSection(tool, args) {
    const a = args || {};
    try {
        switch (tool) {
            case 'buyer_group_analyzer': return await buyerGroup(a);
            case 'icp_deep_dive': {
                const custs = (Array.isArray(a.customers) ? a.customers : []);
                return await sellerEvidence(a, 'Your public customer evidence (looked up at call time)', custs.map(x => String(x?.industry || '')).filter(Boolean), 'best customers');
            }
            case 'icp_gap_analysis': {
                const icpText = String(a.ideal_icp || '');
                const inds = VERTICALS.filter(([, re]) => re.test(icpText)).map(([n]) => n);
                return await sellerEvidence(a, 'Your written ICP against your public customer evidence', inds, 'ICP industries');
            }
            case 'icp_scoring_model': return await scoring(a);
            case 'account_prioritization': return await accounts(a);
            case 'lookalike_signal_generator': return await lookalike(a);
            default: return null;
        }
    }
    catch (err) {
        return { text: `## Lookup\n\nThe public data lookup did not complete (${(0, lookup_ts_1.e)(err instanceof Error ? err.message : 'error')}). The rest of this answer uses your typed input only.\n`, found: 0, companies: 0 };
    }
}
//# sourceMappingURL=lookup-tools.js.map