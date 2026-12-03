"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lookQuery = exports.LOOKUP_DESCRIPTIONS = exports.LOOKUP_INSTRUCTIONS = exports.DESCRIPTION_FIXES = exports.ACCOUNT_DOMAIN = exports.LOOKUP_INPUTS = exports.LOOKUP_TOOLS = exports.lookupsEnabled = void 0;
exports.heartRead = heartRead;
exports.scoreCriterion = scoreCriterion;
exports.lookupSection = lookupSection;
exports.overLongField = overLongField;
exports.trimToCore = trimToCore;
// Uniqueness rebuild (4 Dec 2026, SPEC-ICP.md; round 2 after the Revenue red team round 1): what each kept ICP tool looks up at
// call time, and the short section it prints. Every line in a lookup section is built from a cited, dated fact or is not
// printed; when facts are found, the typed input answer below is cut to its core (index.ts). HEART (the owner's framework:
// Hero Making, Expert Authority, Anxiety Reduction, Relationship, Trust) labels which public signal supports which letter;
// Relationship is never read from public data, it is asked from the seller.
const lookup_ts_1 = require("./lookup.js");
const rw_icp_ts_1 = require("./rw-icp.js");
// The offline test suite sets this global (tests/setup-lookup-off.mjs) so no test reaches the network; runtime reads no environment.
const lookupsEnabled = () => !globalThis.__HELIX_LOOKUP_OFF__;
exports.lookupsEnabled = lookupsEnabled;
exports.LOOKUP_TOOLS = ['buyer_group_analyzer', 'icp_deep_dive', 'icp_scoring_model', 'account_prioritization', 'lookalike_signal_generator', 'icp_gap_analysis'];
const DOMAIN = (what) => ({ type: 'string', maxLength: 300, description: `The ${what}'s own website domain (this or the company name is needed; the domain is the surer tie), for example "browserstack.com". Used to look up public company facts at call time. Private, local and numeric addresses are refused. Format is text.` });
const NAME = (what) => ({ type: 'string', maxLength: 200, description: `The ${what}'s company name (this or the website domain is needed) as registered or commonly written, for example "CloudSEK". Used to look up public company facts at call time; when several companies share the name and no domain is given, the answer lists them and asks which one. Format is text.` });
// New optional inputs per tool (added to the input schema before the input guard reads it).
exports.LOOKUP_INPUTS = {
    buyer_group_analyzer: { target_company: NAME('target account'), target_domain: DOMAIN('target account') },
    icp_deep_dive: { seller_domain: DOMAIN('seller (your company)') },
    icp_scoring_model: { seller_domain: DOMAIN('seller (your company)'), test_accounts: { type: 'array', maxItems: 5, items: { type: 'string', maxLength: 300, description: 'A real company website domain. Format is text.' }, description: 'Up to 5 real company website domains to score (or give seller_domain to check your own customer evidence). Each criterion of your model is filled from a dated public fact about that company, looked up at call time, and a score and tier are computed from the facts. Format is a JSON array. For example, ["shipsy.ai","delhivery.com"].' } },
    account_prioritization: {},
    lookalike_signal_generator: { best_customer_domain: DOMAIN('best customer'), best_customer_name: NAME('best customer') },
    icp_gap_analysis: { seller_domain: DOMAIN('seller (your company)') },
};
// The account list items take an optional domain too.
exports.ACCOUNT_DOMAIN = { type: 'string', maxLength: 300, description: "The account's own website domain (needed to rank it), used to look up dated public signals at call time: its newsroom page dates and SEC filings (8-K, 6-K, late filing notices) in the last 90 days, Wikidata and GLEIF. Format is text." };
// Sentences in the existing descriptions that a lookup would contradict, replaced for the kept tools.
exports.DESCRIPTION_FIXES = {
    icp_deep_dive: [['It works only from what you give and looks nothing up.', 'Its patterns use only the customers you give; given seller_domain or company, it also looks up your own public customer pages, as below.']],
    lookalike_signal_generator: [['It writes criteria, not data: it finds no companies or contacts.', 'It finds no contacts. Given a best customer, it looks up that company and lists real lookalike companies, as below.']],
    account_prioritization: [['Missing account scores default to 50.', 'A missing score is left open and shown as a possible range, never filled in.']],
};
const SOURCES_NOTE = ' Registry records (GLEIF legal entity, SEC EDGAR) are printed only when tied to the company by an id on its Wikidata entity, its US ticker, or its registered name in the same country as the company found through its website; a name alone is never enough, and a miss shows MISSING. Listing status comes from SEC EDGAR, not Wikidata. Every fact carries its link and UTC fetch time; employee counts carry their as of year. Role titles only, never personal data: text naming a person is dropped.';
// Server instructions for the directory build (initialize): what each tool fetches and what it needs.
exports.LOOKUP_INSTRUCTIONS = 'Helix ICP Intelligence looks up public company facts at call time from free sources: the company website (robots.txt respected), Wikidata, GLEIF and SEC EDGAR. Each of the six tools needs a real company: buyer_group_analyzer target_domain or target_company; icp_deep_dive and icp_gap_analysis seller_domain or company; icp_scoring_model test_accounts (domains) or seller_domain; account_prioritization accounts with a domain; lookalike_signal_generator best_customer_domain or best_customer_name. Without one the tool asks for it. Prefer the website domain: registry records are printed only when tied to the company (an id on its Wikidata entity, its ticker, or its registered name in the same country), and an ambiguous name returns the candidates to choose from. Every fact carries its source link and fetch time; missing data shows MISSING and is never estimated. No personal data is looked up or printed.';
exports.LOOKUP_DESCRIPTIONS = {
    buyer_group_analyzer: ' Looks up the named target company at call time (its own careers, security, supplier, news and investor pages; Wikidata parent, subsidiaries, listing and country; the GLEIF legal entity; SEC EDGAR listing, fiscal year and dated filings: 8-K, 6-K and late filing notices, for US and foreign filers) and ties each buying role to a cited fact, then reads that evidence per role with Helix\'s HEART x JTBD framework (Hero Making, Expert Authority, Anxiety Reduction, Relationship, Trust; the job each role hires the purchase for).' + SOURCES_NOTE,
    icp_deep_dive: ' Looks up your own public customer evidence at call time (the customers, case study, industries and solutions pages of your website, plus Wikidata) and compares the industries it names with the customers you typed.' + SOURCES_NOTE,
    icp_scoring_model: ' For up to 5 real companies in test_accounts, fills each criterion of your model from a dated public fact looked up at call time (Wikidata country, industry, dated employee count and founding year; SEC EDGAR listing and industry code; GLEIF legal entity; technology seen on their homepage), computes a score and tier for each company from those facts and ranks the companies; a criterion with no fact shows MISSING and is left out of the score, never scored as 0. Funding stage has no free source and always shows MISSING.' + SOURCES_NOTE,
    account_prioritization: ' For accounts given with a website domain, looks up dated public signals at call time (newsroom page dates; SEC 8-K, 6-K and late filing notices in the last 90 days; Wikidata; GLEIF) and ranks the accounts by those dated triggers, then by your typed fit_score, each trigger with its link.' + SOURCES_NOTE,
    lookalike_signal_generator: ' Looks up your best customer at call time (Wikidata industry, country and dated size; technology seen on its homepage) and lists real lookalike companies from a Wikidata query on the same industry (in its country, or worldwide when the country gives too few), each with its link; when the customer has no industry on Wikidata, the industries you typed are matched to Wikidata first, and when nothing matches the list shows MISSING with the reason.' + SOURCES_NOTE,
    icp_gap_analysis: ' Looks up your public customer evidence at call time (your website customers, case study, industries and solutions pages) and shows where the industries it names differ from the ICP you wrote.' + SOURCES_NOTE,
};
const str = (v) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
const head = (title, cs) => `## ${title}\n\n**Looked up at call time** (public company facts only):\n${(0, lookup_ts_1.sourcesBlock)(cs)}\n`;
const has = (c, kind) => c.pages.find(p => p.kind === kind);
const fact = (c, field) => c.facts.find(f => f.field === field || f.field.startsWith(field + ' ('));
const line = (text, f) => `- ${text}${f ? ` (${(0, lookup_ts_1.cite)(f)})` : ''}`;
const MISSING_LINE = (what) => `- ${what}: MISSING (no public source found at call time).`;
const pageRef = (p) => ({ source: 'Company website', url: p.url, fetched_at: p.fetched_at });
const pageName = (p) => (0, lookup_ts_1.e)(p.title && !(0, lookup_ts_1.namesPerson)(p.title) ? p.title : p.url);
const today = () => new Date().toISOString().slice(0, 10);
const inWindow = (d) => /^\d{4}-\d{2}-\d{2}/.test(d) && d.slice(0, 10) >= (0, lookup_ts_1.windowStart)() && d.slice(0, 10) <= today();
const metaOf = (tool, cs) => ({
    tool, as_of: new Date().toISOString(), facts_found: (0, lookup_ts_1.found)(cs),
    companies: cs.map(c => ({ query: c.query, domain: c.domain, status: c.refused && !c.facts.length ? 'refused' : c.ambiguous?.length ? 'ambiguous' : (0, lookup_ts_1.found)([c]) ? 'resolved' : 'not found', ties: c.ties,
        candidates: c.ambiguous?.map(a => ({ label: a.label, source: a.source, url: a.url })), sources: c.sources.map(s => ({ source: s.source, status: s.status, detail: s.detail, fetched_at: s.at, url: s.url })), facts: (0, lookup_ts_1.found)([c]) })),
});
const result = (tool, text, cs, extra = 0) => ({ text, found: (0, lookup_ts_1.found)(cs) + extra, companies: cs.length, meta: { ...metaOf(tool, cs), facts_found: (0, lookup_ts_1.found)(cs) + extra } });
// A refused input or an ambiguous name stops the lookup: the seller is told why, or asked which company they mean.
function stopped(tool, title, c) {
    // The refused value itself is never echoed back.
    if (c.refused && !c.facts.length && !c.pages.length)
        return result(tool, `## Company lookup\n\nNot looked up: ${(0, lookup_ts_1.e)(c.refused)}.\n`, [c]);
    if (c.ambiguous?.length) {
        const list = c.ambiguous.map(a => `- ${(0, lookup_ts_1.e)(a.label)}${a.description ? `: ${(0, lookup_ts_1.e)(a.description)}` : ''}${a.website ? ` (${(0, lookup_ts_1.e)(a.website.replace(/^https?:\/\//, '').replace(/\/$/, ''))})` : ''} ([${(0, lookup_ts_1.e)(a.source)}](${(0, lookup_ts_1.safeUrl)(a.url)}))`).join('\n');
        return result(tool, `## ${title}\n\n**Which company do you mean?** Several companies answer to "${(0, lookup_ts_1.e)(c.query)}", so no facts were printed for any of them:\n${list}\n\nCall again with the company's website domain to look up the right one.\n`, [c]);
    }
    return null;
}
// --------------------------------------------------------------------------------------------- buyer_group_analyzer
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// The next fiscal year end after today, from the "DD/MM" an SEC filer reports (never guessed for anyone else).
function nextYearEnd(v) {
    const m = v.match(/^(\d{2})\/(\d{2})/);
    if (!m)
        return undefined;
    const d = Number(m[1]), mo = Number(m[2]) - 1, now = new Date();
    let y = now.getUTCFullYear();
    if (Date.UTC(y, mo, d) < now.getTime())
        y++;
    const s = new Date(Date.UTC(y, mo, d + 1));
    return { end: `${d} ${MONTHS[mo]} ${y}`, start: `${s.getUTCDate()} ${MONTHS[s.getUTCMonth()]} ${s.getUTCFullYear()}` };
}
async function buyerGroup(a) {
    const T = 'buyer_group_analyzer';
    const name = str(a.target_company), domain = str(a.target_domain);
    if (!name && !domain)
        return { text: '## Which company is the target account?\n\nThis tool maps the buying group from public facts about a real company, looked up at call time. Call again with target_domain (the company website, for example "vanta.com") or target_company.\n', found: 0, companies: 0 };
    const c = await (0, lookup_ts_1.companyLookup)(name, domain, { pages: ['careers', 'security', 'suppliers', 'news', 'investors'], maxPages: 4, edgar: true });
    const title = `Buying group signals at ${(0, lookup_ts_1.e)(c.name || name || c.domain)}`;
    const stop = stopped(T, title, c);
    if (stop)
        return stop;
    const w = c.wikidata;
    const out = [], first = [];
    const wd = c.sources.find(s => s.source === 'Wikidata' && s.status === 'found');
    const wdRef = wd ? { source: 'Wikidata', url: wd.url, fetched_at: wd.at } : undefined;
    const deal = str(a.deal_size);
    if (w?.listed.length)
        out.push(line(`**Listed on ${(0, lookup_ts_1.e)(w.listed.join(', '))}**: a listed company signs material contracts under board approved limits; ask your champion for the delegation of authority${deal ? ` for a ${(0, lookup_ts_1.e)(deal)} contract` : ''}. HEART E, economic buyer.`, fact(c, 'listing (SEC EDGAR)') || fact(c, 'stock exchange') || wdRef));
    const ls = fact(c, 'listing status');
    if (ls)
        out.push(line(`**Listing:** ${(0, lookup_ts_1.e)(ls.value)}. Treat it as privately held when you map approvals.`, ls));
    if (w?.parent.length)
        out.push(line(`**Part of ${(0, lookup_ts_1.e)(w.parent.join(', '))}**: ask whether group IT, security or procurement must approve, and which entity signs. HEART E, economic buyer.`, fact(c, 'parent organisation') || wdRef));
    if (w?.subsidiaries.length)
        out.push(line(`**${w.subsidiaries.length} subsidiaries on Wikidata** (for example ${(0, lookup_ts_1.e)(w.subsidiaries.slice(0, 3).join(', '))}): confirm which entity buys and whether one contract can cover the group.`, fact(c, 'subsidiaries') || wdRef));
    const le = fact(c, 'legal entity');
    if (le)
        out.push(line(`**Contracting entity on record:** ${(0, lookup_ts_1.e)(le.value)}. Put this name on the order form and the security questionnaire.`, le));
    const fy = fact(c, 'fiscal year end');
    const ny = fy ? nextYearEnd(fy.value) : undefined;
    if (fy && ny) {
        out.push(line(`**Fiscal year ends ${(0, lookup_ts_1.e)(ny.end)}** (as filed with the SEC): a purchase outside this year's budget waits for the budget of the year starting ${(0, lookup_ts_1.e)(ny.start)}. HEART E, economic buyer.`, fy));
        first.push(`Ask the economic buyer when the budget for the year starting ${(0, lookup_ts_1.e)(ny.start)} is approved, and get the deal into it.`);
    }
    for (const n of c.news.slice(0, 3)) {
        // What to do with the filing, from its stated item or form only (no reading of what the filing means).
        const lens = n.field === 'leadership change' ? 'Item 5.02 reports a director or officer departure or election: check who changed before you map the economic buyer (HEART E)' : n.field === 'acquisition' ? 'an acquisition, disposal or merger filing: check which business it covers before the first call (HEART E)' : n.field === 'results' ? 'quote the figures the company itself reported (HEART H, champion)' : n.field === 'layoffs' ? 'Item 2.05 reports exit or disposal costs: read the filing before you pitch (HEART A)' : n.field === 'material agreement' ? 'Item 1.01 reports a material agreement: read what it covers' : n.field === 'late filing notice' ? 'the company notified the SEC that a report will be late: ask about the reporting timetable before you plan approvals (HEART E)' : 'read the filing before the first call';
        out.push(line(`**${(0, lookup_ts_1.e)(n.value)}**: ${lens}.`, n));
        if (n.field === 'leadership change')
            first.push('Check the Item 5.02 filing for who changed, then confirm who holds budget authority.');
    }
    const sup = has(c, 'suppliers');
    if (sup) {
        out.push(line(`**Supplier or procurement page** (${pageName(sup)}): vendor onboarding is a formal step; bring procurement in from the first call.`, pageRef(sup)));
        first.push(`Start vendor onboarding early: ${(0, lookup_ts_1.safeUrl)(sup.url)}.`);
    }
    const sec = has(c, 'security');
    if (sec) {
        out.push(line(`**Security or trust page** (${pageName(sec)}): a security review owner exists; plan the technical evaluator's review. HEART T.`, pageRef(sec)));
        first.push('Send your security pack before the technical evaluator asks for it.');
    }
    const car = has(c, 'careers');
    if (car) {
        // Only short lines that read as job titles count (a function word and a role word), never product copy.
        const hits = car.blocks.filter(b => b.length <= 90 && /(security|procurement|purchasing|finance|risk|compliance|legal|data|information technology|engineering|operations|quality)/i.test(b) && /\b(engineer|manager|analyst|specialist|director|lead|architect|officer|counsel|accountant|administrator|consultant|head)\b/i.test(b)).slice(0, 2);
        if (hits.length)
            out.push(line(`**Careers page** names functions that may sit in the buying group: ${hits.map(h => `"${(0, lookup_ts_1.e)(h.slice(0, 110))}"`).join('; ')}.`, pageRef(car)));
    }
    const news = has(c, 'news');
    const recent = news ? news.dates.filter(inWindow) : [];
    if (news && recent.length)
        out.push(line(`**Newsroom:** ${recent.length} dated item${recent.length > 1 ? 's' : ''} in the 90 days from ${(0, lookup_ts_1.windowStart)()} (latest ${(0, lookup_ts_1.e)(recent.sort().reverse()[0])}): read them before the first call.`, pageRef(news)));
    const emp = fact(c, 'employees');
    if (emp && w?.employeesDated)
        out.push(line(`**Employees:** ${(0, lookup_ts_1.e)(emp.value)}${str(a.target_company_size) ? `; you typed ${(0, lookup_ts_1.e)(str(a.target_company_size))}` : ''}.`, emp));
    if (!out.length)
        out.push(MISSING_LINE('Company facts that change the buying group'));
    const facts = (0, lookup_ts_1.factsTable)(c, ['legal entity', 'country', 'headquarters', 'employees', 'stock exchange (as listed on Wikidata)', 'listing status', 'parent organisation', 'subsidiaries', 'SEC registrant', 'fiscal year end', 'latest annual report']);
    const text = `${head(title, [c])}\n${out.join('\n')}\n${first.length ? `\n**Do first:**\n${first.slice(0, 3).map(x => `- ${x}`).join('\n')}\n` : ''}\n${heartRead(c, str(a.product_category) || '')}\n**Company facts used:**\n${facts}\n`;
    return result(T, text, [c]);
}
function heartRead(c, product) {
    const sig = { H: [], E: [], T: [], A: [] };
    const ref = (f) => ({ source: f.source, url: f.url, fetched_at: f.fetched_at });
    for (const n of c.news) {
        if (['acquisition', 'results'].includes(n.field))
            sig.H.push({ text: n.value, ref: ref(n) });
        if (['acquisition', 'layoffs'].includes(n.field))
            sig.A.push({ text: n.value, ref: ref(n) });
        if (['leadership change', 'late filing notice'].includes(n.field))
            sig.E.push({ text: n.value, ref: ref(n) });
    }
    for (const f of c.facts) {
        if (f.field.startsWith('stock exchange'))
            sig.E.push({ text: `listed (${f.value})`, ref: ref(f) });
        if (f.field === 'latest annual report' || f.field === 'fiscal year end')
            sig.E.push({ text: `${f.field}: ${f.value}`, ref: ref(f) });
        if (f.field === 'parent organisation')
            sig.E.push({ text: `part of ${f.value}`, ref: ref(f) });
        if (f.field === 'legal entity')
            sig.E.push({ text: 'contracting entity on record', ref: ref(f) });
        if (f.field === 'employees' && c.wikidata?.employeesDated)
            sig.H.push({ text: `employees ${f.value}`, ref: ref(f) });
    }
    const sec = has(c, 'security');
    if (sec)
        sig.T.push({ text: 'security or trust page', ref: pageRef(sec) });
    const sup = has(c, 'suppliers');
    if (sup)
        sig.E.push({ text: 'supplier onboarding page', ref: pageRef(sup) });
    const car = has(c, 'careers');
    if (car && car.blocks.some(b => /security|engineering|information technology|data|architect/i.test(b)))
        sig.T.push({ text: 'careers page names technical functions', ref: pageRef(car) });
    if (car && car.blocks.some(b => /operations|support|service|analyst|associate|agent/i.test(b)))
        sig.A.push({ text: 'careers page names front line functions', ref: pageRef(car) });
    const news = has(c, 'news');
    if (news && news.dates.some(inWindow))
        sig.H.push({ text: 'newsroom items in the last 90 days', ref: pageRef(news) });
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
// Typed ICP text is read with the broad word lists; the seller's own pages only with specific industry words (a generic word
// such as "platform", "delivery" or "security" on a software vendor's page says nothing about who it sells to).
const VERTICALS = [
    ['logistics tech', /logistic|supply chain|shipping|freight|transport|delivery|warehous|courier|3pl/i], ['fintech', /fintech|bank|payment|lending|insur|financial services|wealth|credit/i],
    ['SaaS', /\bsaas\b|software as a service|cloud software/i], ['vertical SaaS', /construction|real estate|healthcare software|hospitality|restaurant|legal tech|edtech|education/i],
    ['AI native', /\bai\b|artificial intelligence|machine learning|genai|llm/i], ['ITeS', /\bites\b|outsourc|bpo|it services|managed services|consulting/i],
    ['telecom', /telecom|telco|mobile operator|carrier|5g|isp\b/i], ['software', /software|developer|devops|platform/i], ['cybersecurity', /security|cyber|threat|identity|fraud/i],
    ['retail and ecommerce', /retail|e-?commerce|consumer|marketplace|d2c|cpg|fmcg/i], ['manufacturing', /manufactur|industrial|automotive|factory/i], ['travel', /travel|airline|aviation|hotel|mobility/i],
    ['media', /media|publishing|entertainment|gaming/i], ['public sector', /government|public sector|municipal/i], ['energy', /energy|utilit|oil|gas|renewable/i],
];
const PAGE_VERTICALS = [
    ['logistics tech', /\b(logistics|supply chain|freight|3PL|warehousing|courier|shipping (?:company|companies|lines?))\b/i],
    ['fintech', /\b(fintech|banks?|banking|insurers?|insurance|payments? (?:company|companies|providers?)|lending|financial services|wealth management|asset management)\b/i],
    ['SaaS', /\b(SaaS|software companies)\b/], ['retail and ecommerce', /\b(retail(?:ers)?|e-?commerce|marketplaces?|D2C|CPG|FMCG|consumer brands?)\b/i],
    ['healthcare', /\b(healthcare|hospitals?|pharma(?:ceuticals?)?|life sciences|medtech)\b/i], ['telecom', /\b(telecoms?|telcos?|mobile operators?)\b/i],
    ['manufacturing', /\b(manufactur(?:ing|ers?)|industrial|automotive)\b/i], ['travel', /\b(travel|airlines?|aviation|hospitality|hotels?)\b/i],
    ['media', /\b(media (?:companies|company)|publishers?|publishing|broadcast(?:ers|ing)?|gaming studios?)\b/i], ['public sector', /\b(government|public sector|municipal(?:ities)?)\b/i],
    ['energy', /\b(energy companies|utilities|oil and gas|renewables?)\b/i], ['education', /\b(universit(?:y|ies)|schools|edtech|higher education)\b/i],
    ['cybersecurity', /\b(cybersecurity companies|security operations centres?|SOC teams)\b/i], ['ITeS', /\b(BPO|IT services companies|outsourcing providers?)\b/i],
];
function customerEvidence(c) {
    const industries = new Map();
    for (const p of c.pages.filter(p => ['customers', 'industries', 'solutions', 'home'].includes(p.kind))) {
        // The homepage counts only for its title and description; customer, industry and solution pages count in full.
        for (const b of [p.title, p.description, ...(p.kind === 'home' ? [] : p.blocks)])
            for (const [v, re] of PAGE_VERTICALS) {
                const m = b.match(re);
                if (!m)
                    continue;
                const x = industries.get(v);
                if (x)
                    x.n++;
                else
                    industries.set(v, { url: p.url, word: m[0], n: 1 });
            }
    }
    const qs = c.pages.filter(p => ['customers', 'industries'].includes(p.kind)).flatMap(p => p.blocks.slice(0, 2).map(b => `> ${(0, lookup_ts_1.e)(b)}\n> ${(0, lookup_ts_1.cite)({ source: `${c.name || c.domain} ${p.kind} page`, url: p.url, fetched_at: p.fetched_at })}`)).slice(0, 2);
    return { industries, quotes: qs.join('\n\n') };
}
async function sellerEvidence(tool, a, title, compare, compareLabel) {
    const name = str(a.company), domain = str(a.seller_domain);
    if (!name && !domain)
        return { text: `## Which company is yours?\n\nThis tool compares your ICP with the customer evidence on your own website, looked up at call time. Call again with seller_domain (your website, for example "browserstack.com") or company${tool === 'icp_scoring_model' ? ', or with test_accounts (up to 5 company domains) to score real companies against your model' : ''}.\n`, found: 0, companies: 0 };
    const c = await (0, lookup_ts_1.companyLookup)(name, domain, { pages: ['customers', 'industries', 'solutions'], maxPages: 3 });
    const stop = stopped(tool, title, c);
    if (stop)
        return stop;
    const ev = customerEvidence(c);
    const shown = [...ev.industries.keys()];
    const typed = compare.map(x => x.toLowerCase()).filter(Boolean);
    const matchTyped = (v) => typed.some(t => t.includes(v.toLowerCase()) || v.toLowerCase().includes(t) || (VERTICALS.find(([n]) => n === v)?.[1].test(t) ?? false) || (PAGE_VERTICALS.find(([n]) => n === v)?.[1].test(t) ?? false));
    const lines = [];
    const read = c.pages.filter(p => p.kind !== 'home');
    if (!read.length)
        lines.push(MISSING_LINE('Customer, industry and solution pages linked from your homepage'));
    else {
        lines.push(`- **Industries your own pages name** (word, times seen, first page): ${shown.length ? shown.map(v => { const x = ev.industries.get(v); return `${(0, lookup_ts_1.e)(v)} ("${(0, lookup_ts_1.e)(x.word)}", ${x.n}x, [page](${(0, lookup_ts_1.safeUrl)(x.url)}))`; }).join('; ') : 'none named in the pages read'}.`);
        if (typed.length) {
            const both = shown.filter(matchTyped), siteOnly = shown.filter(v => !matchTyped(v));
            const typedOnly = compare.filter(t => t && !shown.some(v => matchTyped(v) && (t.toLowerCase().includes(v.toLowerCase()) || (PAGE_VERTICALS.find(([n]) => n === v)?.[1].test(t) ?? false) || (VERTICALS.find(([n]) => n === v)?.[1].test(t) ?? false))));
            if (both.length)
                lines.push(`- **Named both in your ${(0, lookup_ts_1.e)(compareLabel)} and on your pages:** ${(0, lookup_ts_1.e)(both.join(', '))}: your proof matches who you sell to here.`);
            if (siteOnly.length)
                lines.push(`- **On your pages, not in your ${(0, lookup_ts_1.e)(compareLabel)}:** ${(0, lookup_ts_1.e)(siteOnly.join(', '))}: either a segment your ICP leaves out, or copy that draws buyers you do not want.`);
            if (typedOnly.length)
                lines.push(`- **In your ${(0, lookup_ts_1.e)(compareLabel)}, not on your pages:** ${(0, lookup_ts_1.e)([...new Set(typedOnly)].join(', '))}: buyers here find no proof on your site; add a case study or an industry page.`);
        }
        lines.push(`- **Pages read:** ${read.map(p => `${(0, lookup_ts_1.e)(p.kind)} ([${pageName(p)}](${(0, lookup_ts_1.safeUrl)(p.url)}), ${p.fetched_at.slice(0, 16).replace('T', ' ')} UTC)`).join('; ')}.`);
    }
    const text = `${head(title, [c])}\n${lines.join('\n')}\n${ev.quotes ? `\n**What your pages say** (verbatim, person names removed):\n\n${ev.quotes}\n` : ''}${c.facts.length ? `\n**Company facts:**\n${(0, lookup_ts_1.factsTable)(c, ['legal entity', 'country', 'industry', 'employees', 'founded'])}\n` : ''}`;
    return result(tool, text, [c]);
}
// ------------------------------------------------------------------------------------------------ icp_scoring_model
// Round 3 (ICP red team round 1): the model is applied to each real company and a score is computed from the facts, or the
// answer says plainly why it cannot be. Weights are the example weights by importance (critical 25, important 15, nice to have
// 10). The values of a criterion are read best first: the first matching value scores the full weight and each later value one
// even step less, so the last value you listed still scores above 0 (you listed it as a fit). A value that reads as a
// disqualifier (no, none, a competing or in-house product) scores 0. A criterion with no public fact is MISSING: it is left out
// of the score, never counted as 0. A tier is given only when facts cover at least 60% of the weight.
const WEIGHT = { critical: 25, important: 15, nice_to_have: 10 };
const DISQUALIFY = /^(?:not|no|non|none|without|never)\b|\b(?:competitor|competing|rival|in-house|homegrown|own (?:product|tool|platform|solution))\b/i;
const REGION = [
    [/\b(north america|usa?|united states|americas)\b/i, /^United States|^Canada|^Mexico/], [/\b(uk|united kingdom|britain|england)\b/i, /^United Kingdom/],
    [/\b(europe|eu|emea)\b/i, /^(United Kingdom|Germany|France|Spain|Italy|Netherlands|Kingdom of the Netherlands|Sweden|Norway|Denmark|Finland|Ireland|Belgium|Austria|Switzerland|Poland|Portugal|Estonia|Czech Republic|Greece|Luxembourg)$/],
    [/\b(southeast asia|sea|asean)\b/i, /^(Singapore|Indonesia|Malaysia|Thailand|Philippines|Vietnam)$/], [/\b(middle east|gcc|mena|gulf)\b/i, /^(United Arab Emirates|Saudi Arabia|Qatar|Kuwait|Bahrain|Oman|Jordan|Egypt|Israel)$/],
    [/\b(africa)\b/i, /^(Nigeria|Kenya|South Africa|Egypt|Ghana|Rwanda|Morocco)$/], [/\b(apac|asia pacific|asia)\b/i, /^(India|Singapore|Indonesia|Malaysia|Thailand|Philippines|Vietnam|Japan|Australia|New Zealand|South Korea|Hong Kong|People's Republic of China)$/],
];
const FAMILY = [
    ['software', /\b(software|saas|computer programming|prepackaged software|developer tools?|devops|cloud computing)\b/i], ['it services', /\b(it services|information technology|consulting|outsourc\w*|computer programming services|digital transformation)\b/i],
    ['fintech', /\b(fintech|financial (?:services|technology)|payments?|mobile payment|banks?|banking|lending|credit|insurance|insurtech|buy now pay later)\b/i], ['logistics', /\b(logistics|supply chain|shipping|freight|courier|delivery|transport\w*|warehous\w*|3pl)\b/i],
    ['retail and ecommerce', /\b(retail\w*|e-?commerce|d2c|direct to consumer|marketplace|consumer goods|cpg|fmcg)\b/i], ['ai', /\b(artificial intelligence|machine learning|generative ai|ai[- ]native|large language model|llm)\b/i],
    ['security', /\b(cyber ?security|information security|application security|software supply chain security|identity)\b/i], ['telecom', /\b(telecom\w*|telco|mobile operator|communications? platform|cpaas|sms)\b/i],
    ['construction', /\b(construction|contractors?|field service|building services|hvac)\b/i], ['restaurant and hospitality', /\b(restaurants?|hospitality|food ?service|point of sale|pos)\b/i],
    ['healthcare', /\b(health ?care|hospital|pharma\w*|medical|life sciences)\b/i], ['manufacturing', /\b(manufactur\w*|industrial|automotive)\b/i], ['media', /\b(media|publishing|entertainment|gaming)\b/i],
];
const families = (t) => new Set(FAMILY.filter(([, re]) => re.test(t)).map(([n]) => n));
const nums = (t) => (t.replace(/,/g, '').match(/\d+(?:\.\d+)?\s*[kK]?/g) || []).map(x => /k$/i.test(x.trim()) ? parseFloat(x) * 1000 : parseFloat(x));
function sizeFits(n, v) {
    const ns = nums(v);
    if (!ns.length)
        return false;
    if (/\+|or more|above|over|at least|more than/i.test(v))
        return n >= ns[0];
    if (/^\s*(<|under|below|less than|fewer than|up to)/i.test(v))
        return n < ns[0] || (/up to/i.test(v) && n <= ns[0]);
    if (ns.length >= 2)
        return n >= ns[0] && n <= ns[1];
    return false;
}
function scoreCriterion(c, k) {
    const criterion = String(k.criterion || 'criterion'), n = criterion.toLowerCase();
    const weight = WEIGHT[String(k.importance || 'important')] ?? 15;
    const vals = (k.values || []).map(String).filter(Boolean);
    const cell = { criterion, weight };
    // The same points per value as the scoring matrix in the typed answer (named lists score each value in full, ordered lists in steps).
    const pf = (0, rw_icp_ts_1.pointsFor)(criterion, vals, weight, true);
    const pts = (i) => pf.points[i] ?? 0;
    const pick = (test) => { const i = vals.findIndex(test); if (i >= 0) {
        cell.points = pts(i);
        cell.matched = vals[i];
    }
    else
        cell.points = 0; };
    const techNamed = lookup_ts_1.TECH_NAMES.filter(t => new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test([criterion, ...vals].join(' ')));
    if (/fund|series|stage|raised|investor|valuation/.test(n)) {
        cell.missing = 'no free public source for funding stage';
        return cell;
    }
    if (techNamed.length) {
        const seen = c.tech.map(t => t.value).filter(t => techNamed.includes(t));
        if (!seen.length) {
            cell.missing = `${techNamed.join(', ')} not seen on the homepage (absence there is not proof)`;
            return cell;
        }
        cell.fact = c.tech.find(t => seen.includes(t.value));
        cell.shown = `${seen.join(', ')} seen on the homepage`;
        pick(v => seen.some(s => v.toLowerCase().includes(s.toLowerCase())));
        if (!cell.matched && vals.length === 1 && !DISQUALIFY.test(vals[0])) {
            cell.points = weight;
            cell.matched = vals[0];
        }
        return cell;
    }
    if (/region|countr|geo|location|headquarter|\bhq\b|based|market/.test(n)) {
        const f = fact(c, 'country');
        if (!f) {
            cell.missing = 'no country on Wikidata';
            return cell;
        }
        cell.fact = f;
        cell.shown = `country ${f.value}`;
        const ctry = c.wikidata?.countries || [];
        if (!vals.some(v => REGION.some(([word]) => word.test(v)) || /^[A-Z][a-z]+/.test(v.trim()) && !/^(yes|no|none)$/i.test(v.trim()))) {
            cell.missing = 'the values you listed name no country or region to compare';
            return cell;
        }
        pick(v => ctry.some(x => v.toLowerCase().includes(x.toLowerCase())) || REGION.some(([word, set]) => word.test(v) && ctry.some(x => set.test(x))));
        return cell;
    }
    if (/size|employee|headcount|staff|people/.test(n)) {
        const f = fact(c, 'employees');
        if (!f || !c.wikidata?.employeesDated) {
            cell.missing = f ? `only an undated or old count (${f.value})` : 'no employee count on Wikidata';
            return cell;
        }
        if (!vals.some(v => nums(v).length)) {
            cell.missing = 'the values you listed give no number to compare';
            return cell;
        }
        const count = nums(f.value)[0];
        cell.fact = f;
        cell.shown = `employees ${f.value}`;
        pick(v => count !== undefined && sizeFits(count, v));
        return cell;
    }
    if (/listed|public|ipo|exchange/.test(n)) {
        const f = fact(c, 'listing (SEC EDGAR)') || fact(c, 'listing status') || fact(c, 'stock exchange');
        if (!f) {
            cell.missing = 'no listing record tied to this company';
            return cell;
        }
        const listed = f.field !== 'listing status';
        cell.fact = f;
        cell.shown = listed ? `listed: ${f.value}` : f.value;
        pick(v => listed ? /\b(listed|public|yes|ipo)\b/i.test(v) && !/\bnot\b|private|un ?listed/i.test(v) : /\b(private|not listed|unlisted|no)\b/i.test(v));
        return cell;
    }
    if (/founded|age|years? old|inception/.test(n)) {
        const f = fact(c, 'founded');
        if (!f) {
            cell.missing = 'no founding year on Wikidata';
            return cell;
        }
        if (!vals.some(v => nums(v).some(x => x > 1800))) {
            cell.missing = 'the values you listed give no year to compare';
            return cell;
        }
        const y = Number(f.value);
        cell.fact = f;
        cell.shown = `founded ${f.value}`;
        pick(v => { const ns = nums(v).filter(x => x > 1800); return ns.length ? (/after|since|or later|newer/i.test(v) ? y >= ns[0] : /before|or earlier|older/i.test(v) ? y <= ns[0] : ns.length >= 2 ? y >= ns[0] && y <= ns[1] : y === ns[0]) : false; });
        return cell;
    }
    if (/industr|vertical|sector|categor/.test(n)) {
        const f = fact(c, 'industry') || fact(c, 'SEC industry code');
        if (!f) {
            cell.missing = 'no industry on Wikidata or EDGAR';
            return cell;
        }
        const text = [fact(c, 'industry')?.value, fact(c, 'SEC industry code')?.value, fact(c, 'description')?.value].filter(Boolean).join('; ');
        const have = families(text);
        cell.fact = f;
        cell.shown = text;
        if (!vals.some(v => families(v).size || text.toLowerCase().includes(v.toLowerCase()))) {
            cell.missing = 'the values you listed name no industry this tool can compare';
            delete cell.fact;
            return cell;
        }
        pick(v => { const want = families(v); return [...want].some(x => have.has(x)) || text.toLowerCase().includes(v.toLowerCase()); });
        return cell;
    }
    cell.missing = 'no public source this tool reads for this criterion';
    return cell;
}
async function scoring(a) {
    const T = 'icp_scoring_model';
    const doms = (Array.isArray(a.test_accounts) ? a.test_accounts : []).map(str).filter(Boolean).slice(0, 5);
    if (!doms.length)
        return sellerEvidence(T, a, 'Your public customer evidence (to test the model on)', [], 'criteria');
    const crit = (Array.isArray(a.scoring_criteria) ? a.scoring_criteria : []);
    const cs = await Promise.all(doms.map(d => (0, lookup_ts_1.companyLookup)(undefined, d, { pages: [], maxPages: 0 })));
    const blocks = [];
    const ranked = [];
    for (const c of cs) {
        const label = (0, lookup_ts_1.e)(c.name || c.domain || c.query || 'account');
        if (c.refused) {
            blocks.push(`**${label}:** not looked up: ${(0, lookup_ts_1.e)(c.refused)}.`);
            continue;
        }
        if (!crit.length) {
            blocks.push(`**${label}:** no scoring_criteria given, so nothing can be scored. Facts found: ${c.facts.length ? c.facts.slice(0, 4).map(f => `${(0, lookup_ts_1.e)(f.field)} ${(0, lookup_ts_1.e)(f.value)}`).join('; ') : 'none'}.`);
            continue;
        }
        const cells = crit.map(k => scoreCriterion(c, k));
        const filled = cells.filter(x => !x.missing), total = cells.reduce((s, x) => s + x.weight, 0);
        const got = filled.reduce((s, x) => s + (x.points || 0), 0), max = filled.reduce((s, x) => s + x.weight, 0);
        const cover = total ? max / total : 0, pct = max ? Math.round(100 * got / max) : 0;
        const tier = cover < 0.6 ? 'no tier' : pct >= 80 ? 'A' : pct >= 60 ? 'B' : pct >= 40 ? 'C' : 'D';
        const rows = cells.map(x => `| ${(0, lookup_ts_1.e)(x.criterion)} | ${x.weight} | ${x.missing ? `MISSING: ${(0, lookup_ts_1.e)(x.missing)}` : `${(0, lookup_ts_1.e)(String(x.shown).slice(0, 140))}${x.fact ? ` (${(0, lookup_ts_1.cite)(x.fact)})` : ''}`} | ${x.missing ? 'left out' : x.matched ? `${x.points} (matches "${(0, lookup_ts_1.e)(x.matched)}")` : '0 (no value you listed matches this fact; check)'} |`);
        const verdict = !max ? `**No score:** none of the ${cells.length} criteria has a public fact, so ${label} cannot be scored from public data. Score it from discovery.`
            : cover < 0.6 ? `**Partial score: ${got} of ${max}** on the ${filled.length} of ${cells.length} criteria with a public fact (${Math.round(cover * 100)}% of the weight). No tier: facts cover less than 60% of the weight, and MISSING is not 0.`
                : `**Score: ${got} of ${max} (${pct}%), tier ${tier}**, on the ${filled.length} of ${cells.length} criteria with a public fact (${Math.round(cover * 100)}% of the weight)${filled.length < cells.length ? '; the rest are MISSING and left out, not scored 0' : ''}.`;
        if (max)
            ranked.push({ label, pct, got, max, tier });
        blocks.push(`**${label}**\n\n| Criterion | Weight | Public fact | Points |\n|---|---|---|---|\n${rows.join('\n')}\n\n${verdict}`);
    }
    const order = ranked.length > 1 ? `\n**Ranking from public facts:** ${ranked.sort((x, y) => y.pct - x.pct || y.max - x.max).map((r, i) => `${i + 1}. ${r.label} (${r.got} of ${r.max}, ${r.tier === 'no tier' ? 'no tier' : `tier ${r.tier}`})`).join('; ')}.\n` : '';
    const text = `${head('Your model applied to real companies', cs)}\nWeights are the example weights by importance (critical 25, important 15, nice to have 10), not calculated from your data. Each matching value scores the points shown for it in the scoring matrix below; a criterion with no public fact is left out, not scored 0.\n\n${blocks.join('\n\n')}\n${order}`;
    return result(T, text, cs);
}
// ---------------------------------------------------------------------------------------------- account_prioritization
// Round 3: the accounts are ranked from the dated public triggers (SEC filings and newsroom dates in the 90 day window), then by
// the fit score you typed; an account with neither is listed last and said to be unranked.
async function accounts(a) {
    const T = 'account_prioritization';
    const list = (Array.isArray(a.accounts) ? a.accounts : []);
    const withDomain = list.filter(x => str(x?.domain)).slice(0, 8);
    if (!withDomain.length)
        return { text: '## Which accounts?\n\nThis tool ranks accounts from dated public signals looked up at call time. Call again with a domain on each account (for example {"name": "Endava", "domain": "endava.com", "fit_score": 70}).\n', found: 0, companies: 0 };
    const cs = await Promise.all(withDomain.map(x => (0, lookup_ts_1.companyLookup)(str(x.name), x.domain, { pages: ['news'], maxPages: 1 })));
    const from = (0, lookup_ts_1.windowStart)(), to = today();
    const rowsData = cs.map((c, i) => {
        const label = (0, lookup_ts_1.e)(withDomain[i].name || c.name || c.domain);
        const fit = typeof withDomain[i].fit_score === 'number' ? withDomain[i].fit_score : undefined;
        if (c.refused && !c.facts.length)
            return { label, n: -1, latest: '', fit, cells: `not looked up: ${(0, lookup_ts_1.e)(c.refused)}`, older: 'MISSING' };
        const news = c.pages.find(p => p.kind === 'news');
        const recent = news ? news.dates.filter(inWindow).sort().reverse() : [];
        const filings = c.news.filter(n => { const d = n.value.match(/filed (\d{4}-\d{2}-\d{2})/)?.[1]; return !d || (d >= from && d <= to); });
        const dates = [...filings.map(n => n.value.match(/filed (\d{4}-\d{2}-\d{2})/)?.[1] || ''), ...recent].filter(Boolean).sort().reverse();
        const triggers = [...filings.slice(0, 4).map(n => `${(0, lookup_ts_1.e)(n.value)} [EDGAR](${(0, lookup_ts_1.safeUrl)(n.url)})`),
            ...(news && recent.length ? [`newsroom: ${recent.length} dated item${recent.length > 1 ? 's' : ''}, latest ${(0, lookup_ts_1.e)(recent[0])} [page](${(0, lookup_ts_1.safeUrl)(news.url)})`] : [])];
        const older = [...(news && news.dates.length && !recent.length ? [`newsroom: latest dated item ${(0, lookup_ts_1.e)(news.dates.sort().reverse()[0])}, outside the window [page](${(0, lookup_ts_1.safeUrl)(news.url)})`] : []),
            ...c.facts.filter(f => ['latest annual report', 'listing (SEC EDGAR)', 'listing status'].includes(f.field)).map(f => `${(0, lookup_ts_1.e)(f.field)}: ${(0, lookup_ts_1.e)(f.value)} [EDGAR](${(0, lookup_ts_1.safeUrl)(f.url)})`)];
        return { label, n: triggers.length, latest: dates[0] || '', fit, cells: triggers.length ? triggers.join('<br>') : 'none found', older: older.length ? older.join('<br>') : 'MISSING' };
    });
    const sorted = [...rowsData].sort((x, y) => y.n - x.n || y.latest.localeCompare(x.latest) || (y.fit ?? -1) - (x.fit ?? -1));
    const rankable = sorted.filter(r => r.n > 0 || r.fit !== undefined);
    const rows = sorted.map(r => `| ${r.n > 0 || r.fit !== undefined ? rankable.indexOf(r) + 1 : 'not ranked'} | ${r.label} | ${r.cells} | ${r.fit !== undefined ? r.fit : 'not typed'} | ${r.older} |`);
    const why = !rankable.length ? `\n**No ranking:** no account has a dated trigger from ${from} to ${to}, and no fit_score was typed, so the public facts cannot order these accounts. Add fit scores, or check the accounts' own news before ranking.\n`
        : `\n**How this is ranked:** first by the number of dated triggers in the window, then by the latest trigger date, then by your typed fit_score. ${sorted[0].n > 0 ? `**Start with ${sorted[0].label}**: ${sorted[0].n} dated trigger${sorted[0].n > 1 ? 's' : ''}, latest ${(0, lookup_ts_1.e)(sorted[0].latest)}.` : ''}\n`;
    const text = `${head('Accounts ranked from public signals', cs)}\n| Rank | Account | Dated triggers from ${from} to ${to} (90 days) | Your fit_score | Older dated facts |\n|---|---|---|---|---|\n${rows.join('\n')}\n${why}`;
    return result(T, text, cs);
}
// ------------------------------------------------------------------------------------------ lookalike_signal_generator
// Round 3: lookalikes come from one Wikidata query on the customer's industries (up to 3) in its country, and worldwide when the
// country gives too few; with no industry on Wikidata, the industries you typed are matched to Wikidata items first. The query
// has 3.5 seconds; a miss prints MISSING with the reason, never a silent gap.
async function sparqlRows(q, ms) {
    const got = await (0, lookup_ts_1.getText)(`https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(q)}`, { timeoutMs: ms, headers: { Accept: 'application/sparql-results+json' } });
    if (!got.ok)
        return { rows: [], ok: false, why: got.error || `HTTP ${got.status}` };
    try {
        const seen = new Set();
        const rows = (JSON.parse(got.text).results.bindings || []).map((b) => ({ label: String(b.itemLabel?.value || ''), site: String(b.site?.value || ''), id: String(b.item?.value || '').split('/').pop() || '' }))
            .filter((r) => r.label && !/^Q\d+$/.test(r.label) && !(0, lookup_ts_1.namesPerson)(r.label) && !seen.has(r.label) && seen.add(r.label));
        return { rows, ok: true, why: '' };
    }
    catch {
        return { rows: [], ok: false, why: 'unreadable answer' };
    }
}
const lookQuery = (inds, self, country) => `SELECT DISTINCT ?item ?itemLabel ?site WHERE { VALUES ?ind { ${inds.map(i => `wd:${i}`).join(' ')} } ?item wdt:P452 ?ind; wdt:P856 ?site. ${country ? `?item wdt:P17 wd:${country}.` : ''} ${self ? `FILTER(?item != wd:${self})` : ''} FILTER NOT EXISTS { ?item wdt:P576 ?end } SERVICE wikibase:label { bd:serviceParam wikibase:language "en". } } LIMIT 25`;
exports.lookQuery = lookQuery;
async function lookalike(a) {
    const T = 'lookalike_signal_generator';
    const name = str(a.best_customer_name), domain = str(a.best_customer_domain);
    if (!name && !domain)
        return { text: '## Which customer is your best one?\n\nThis tool finds real lookalike companies from public facts about your best customer, looked up at call time. Call again with best_customer_domain (for example "klarna.com") or best_customer_name.\n', found: 0, companies: 0 };
    const c = await (0, lookup_ts_1.companyLookup)(name, domain, { pages: [], maxPages: 0, edgar: false });
    const title = `Lookalike signals from ${(0, lookup_ts_1.e)(c.name || name || c.domain)}`;
    const stop = stopped(T, title, c);
    if (stop)
        return stop;
    const lines = [];
    const w = c.wikidata;
    if (w?.industries.length)
        lines.push(line(`Industry: **${(0, lookup_ts_1.e)(w.industries.join(', '))}**`, fact(c, 'industry')));
    if (w?.countries.length)
        lines.push(line(`Country: **${(0, lookup_ts_1.e)(w.countries.join(', '))}**`, fact(c, 'country')));
    if (w?.employees)
        lines.push(w.employeesDated ? line(`Size: **${(0, lookup_ts_1.e)(w.employees)}** employees; look for a similar size band`, fact(c, 'employees')) : line(`Size: MISSING (Wikidata has only ${(0, lookup_ts_1.e)(w.employees)}; not used)`, fact(c, 'employees')));
    if (c.tech.length)
        lines.push(line(`Technology seen on its homepage: **${(0, lookup_ts_1.e)(c.tech.map(t => t.value).join(', '))}**; companies running the same tools are technographic lookalikes`, c.tech[0]));
    if (!lines.length)
        lines.push(MISSING_LINE('Firmographic and technology signals for this customer'));
    const at = new Date().toISOString();
    let inds = (w?.industryIds || []).slice(0, 3), basis = w?.industries.length ? `its Wikidata industry (${w.industries.slice(0, 3).join(', ')})` : '';
    const typedInd = (a.icp_profile?.industries || []).map(String).filter(Boolean).slice(0, 2);
    if (!inds.length && typedInd.length) {
        // The industries you typed, matched to Wikidata items by Wikidata's own search (the items must be used as company industries to return rows).
        const ids = [];
        for (const t of typedInd) {
            const s = await (0, lookup_ts_1.getText)(`https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(t)}&language=en&type=item&limit=2&format=json&origin=*`, { timeoutMs: 2000 });
            try {
                ids.push(...(JSON.parse(s.text).search || []).map((x) => x.id));
            }
            catch { /* none */ }
        }
        inds = [...new Set(ids)].slice(0, 4);
        basis = inds.length ? `the industries you typed (${typedInd.join(', ')}), matched to Wikidata items` : '';
    }
    let looks = '', extra = 0;
    if (!inds.length) {
        looks = `\n**Real lookalike companies:** MISSING (${w ? 'the customer has no industry on Wikidata' : 'the customer is not on Wikidata'}${typedInd.length ? ', and the industries you typed match no Wikidata item' : ', and no icp_profile.industries were typed'}).\n`;
        c.sources.push({ source: 'Wikidata lookalike query', status: 'skipped', detail: 'no industry to query', at });
    }
    else {
        const country = w?.countryIds[0];
        const [local, world] = await Promise.all([country ? sparqlRows((0, exports.lookQuery)(inds, w?.id || '', country), 4500) : Promise.resolve({ rows: [], ok: true, why: '' }), sparqlRows((0, exports.lookQuery)(inds, w?.id || ''), 4500)]);
        const useLocal = local.rows.length >= 3;
        const rows = (useLocal ? local.rows : [...local.rows, ...world.rows.filter(r => !local.rows.some(l => l.label === r.label))]).slice(0, 10);
        const ok = local.ok || world.ok;
        c.sources.push({ source: 'Wikidata lookalike query', status: ok ? (rows.length ? 'found' : 'not found') : 'unavailable', detail: ok ? `${rows.length} companies sharing ${basis}${useLocal ? ` in ${w.countries[0]}` : ' (worldwide)'}` : `${world.why || local.why} within 4.5 seconds`, at });
        extra = rows.length;
        looks = rows.length ? `\n**Real lookalike companies** (sharing ${(0, lookup_ts_1.e)(basis)}${useLocal ? `, in ${(0, lookup_ts_1.e)(w.countries[0])}` : ', worldwide'}; Wikidata, queried ${at.slice(0, 16).replace('T', ' ')} UTC; check size and fit before outreach):\n${rows.map(r => { let h = ''; try {
            h = new URL(r.site).hostname.replace(/^www\./, '');
        }
        catch { /* none */ } return `- ${(0, lookup_ts_1.e)(r.label)}: ${h && (0, lookup_ts_1.safeUrl)(r.site) ? `[${h}](${(0, lookup_ts_1.safeUrl)(r.site)})` : 'website not given'} ([Wikidata](https://www.wikidata.org/wiki/${r.id}))`; }).join('\n')}\n`
            : `\n**Real lookalike companies:** MISSING (${ok ? `Wikidata has no other company with ${(0, lookup_ts_1.e)(basis)} and an official website` : `the Wikidata query did not answer within 4.5 seconds (${(0, lookup_ts_1.e)(world.why || local.why)})`}).\n`;
    }
    const text = `${head(title, [c])}\n${lines.join('\n')}\n${looks}`;
    return result(T, text, [c], extra);
}
async function lookupSection(tool, args) {
    const a = args || {};
    try {
        switch (tool) {
            case 'buyer_group_analyzer': return await buyerGroup(a);
            case 'icp_deep_dive': {
                const custs = (Array.isArray(a.customers) ? a.customers : []);
                return await sellerEvidence(tool, a, 'Your public customer evidence', custs.map(x => String(x?.industry || '')).filter(Boolean), 'best customers');
            }
            case 'icp_gap_analysis': {
                const icpText = String(a.ideal_icp || '');
                const inds = VERTICALS.filter(([, re]) => re.test(icpText)).map(([n]) => n);
                return await sellerEvidence(tool, a, 'Your written ICP against your public customer evidence', inds, 'ICP industries');
            }
            case 'icp_scoring_model': return await scoring(a);
            case 'account_prioritization': return await accounts(a);
            case 'lookalike_signal_generator': return await lookalike(a);
            default: return null;
        }
    }
    catch (err) {
        return { text: `## Lookup\n\nThe public data lookup did not complete (${(0, lookup_ts_1.e)(err instanceof Error ? err.message.slice(0, 80) : 'error')}). The rest of this answer uses your typed input only.\n`, found: 0, companies: 1 };
    }
}
// Input length cap for the kept tools: free text fields (descriptions, notes, the written ICP and customer base) keep the
// existing 100,000 character limit; every other text field (names, titles, stakeholders, triggers) is capped at 2,000.
// Returns the problem naming the field, or null.
const FREE_TEXT = /(descriptions?|notes|transcripts?|ideal_icp|current_customers|context)$/i;
function overLongField(v, path = '') {
    if (typeof v === 'string') {
        const max = FREE_TEXT.test(path.replace(/\[\d+\]/g, '')) ? 100000 : 2000;
        return v.length > max ? `the field ${path || 'input'} is ${v.length.toLocaleString('en-US')} characters; the limit is ${max.toLocaleString('en-US')}.` : null;
    }
    if (Array.isArray(v)) {
        for (let i = 0; i < v.length; i++) {
            const r = overLongField(v[i], `${path}[${i}]`);
            if (r)
                return r;
        }
        return null;
    }
    if (v && typeof v === 'object') {
        for (const [k, x] of Object.entries(v)) {
            const r = overLongField(x, path ? `${path}.${k}` : k);
            if (r)
                return r;
        }
    }
    return null;
}
// When the lookup found facts, the typed input answer is cut to its core sections (the facts above lead; sector notes,
// region notes, implementation guides and the reading guide are left out). Section titles are matched by their start.
const CORE = {
    buyer_group_analyzer: ['First unconfirmed decision role'],
    icp_deep_dive: ['Synthesized ICP'],
    // Only the scoring matrix table (the points per value used above); no generic paragraphs.
    icp_scoring_model: ['### Scoring Matrix'],
    // The typed model's own ranking is left out when accounts were looked up: the ranking above (public triggers, then your fit_score) is the one answer.
    account_prioritization: [],
    lookalike_signal_generator: ['ICP Summary'],
    icp_gap_analysis: ['The short version'],
};
const DROP_SUB = /^###\s+(Sector notes|Notes for selling|What .* adds|More .* questions)/i;
function trimToCore(tool, text) {
    const keep = CORE[tool];
    if (!keep)
        return text;
    const h2 = keep.filter(k => !k.startsWith('### ')), h3 = keep.filter(k => k.startsWith('### ')).map(k => k.slice(4));
    const out = [];
    let on = false, sub = true, tableOnly = false;
    for (const ln of text.split('\n')) {
        if (/^#\s/.test(ln)) {
            on = false;
            continue;
        }
        if (/^##\s/.test(ln)) {
            const t = ln.replace(/^##\s+/, '');
            on = h2.some(k => t.startsWith(k));
            sub = true;
            tableOnly = false;
            if (on)
                out.push(ln);
            continue;
        }
        if (/^###\s/.test(ln)) {
            const t = ln.replace(/^###\s+/, '');
            if (h3.some(k => t.startsWith(k))) {
                on = true;
                sub = true;
                tableOnly = true;
                out.push('## ' + t);
                continue;
            }
            if (tableOnly) {
                on = false;
                continue;
            }
            sub = !DROP_SUB.test(ln);
            if (on && sub)
                out.push(ln);
            continue;
        }
        if (!on || !sub)
            continue;
        if (tableOnly && !/^\|/.test(ln))
            continue;
        // Filler lines are dropped: a field the caller did not give, or an ask to supply it.
        if (/^- \*\*[^*]+\*\*: (not given|Not supplied|not supplied)/.test(ln))
            continue;
        out.push(ln);
    }
    const core = out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
    return core ? `## From your typed inputs (not looked up)\n\n${core.replace(/^## /gm, '### ')}\n` : '';
}
//# sourceMappingURL=lookup-tools.js.map