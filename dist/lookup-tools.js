"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.locationCountries = exports.lookQuery = exports.hostOnly = exports.LOOKUP_DESCRIPTIONS = exports.LOOKUP_INSTRUCTIONS = exports.DESCRIPTION_FIXES = exports.FIT_SCORE = exports.ACCOUNT_DOMAIN = exports.LOOKUP_INPUTS = exports.LOOKUP_TOOLS = exports.lookupsEnabled = exports.compareLookalikeEvidence = void 0;
exports.assumedLine = assumedLine;
exports.heartRead = heartRead;
exports.datedEvidence = datedEvidence;
exports.scoreCriterion = scoreCriterion;
exports.industrySupports = industrySupports;
exports.triggersOf = triggersOf;
exports.locationQs = locationQs;
exports.lookupSection = lookupSection;
exports.overLongField = overLongField;
exports.tidyProse = tidyProse;
exports.trimToCore = trimToCore;
const buyer_roles_ts_1 = require("./buyer-roles.js");
// Uniqueness rebuild (4 Dec 2026, SPEC-ICP.md; round 2 after the Revenue red team round 1): what each kept ICP tool looks up at
// call time, and the short section it prints. Every line in a lookup section is built from a cited, dated fact or is not
// printed; when facts are found, the typed input answer below is cut to its core (index.ts). HEART (the owner's framework:
// Hero Making, Expert Authority, Anxiety Reduction, Relationship, Trust) labels which public signal supports which letter;
// Relationship is never read from public data, it is asked from the seller.
const lookup_ts_1 = require("./lookup.js");
const rw_icp_ts_1 = require("./rw-icp.js");
const signals_ts_1 = require("./signals.js");
const lookalike_evidence_ts_1 = require("./lookalike-evidence.js");
const lookup_budget_ts_1 = require("./lookup-budget.js");
var lookalike_evidence_ts_2 = require("./lookalike-evidence.js");
Object.defineProperty(exports, "compareLookalikeEvidence", { enumerable: true, get: function () { return lookalike_evidence_ts_2.compareLookalikeEvidence; } });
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
    lookalike_signal_generator: { best_customer_domain: DOMAIN('best customer'), best_customer_name: NAME('best customer'), count: { type: 'integer', minimum: 1, maximum: 20, description: 'How many real lookalike companies to list (1 to 20; left out, 10). Format is a JSON number. For example, 15.' } },
    icp_gap_analysis: { seller_domain: DOMAIN('seller (your company)') },
};
// The account list items take an optional domain too.
exports.ACCOUNT_DOMAIN = { type: 'string', maxLength: 300, description: "The account's own website domain (needed to rank it), used to look up dated public signals at call time: roles opened on its public job board, posts on its own feed, pages changed in its sitemap, SEC filings (8-K, 6-K, late filing notices) in the last 90 days, Wikidata and GLEIF. Format is text." };
exports.FIT_SCORE = { type: 'number', minimum: 0, maximum: 100, description: 'Your own fit score, 0 to 100. With a domain, the account is ranked on this score plus the points of its dated public triggers; left out, the account is ranked after the scored ones on its trigger points alone (no default is filled in). Format is a JSON number. For example, 70.' };
// Sentences in the existing descriptions that a lookup would contradict, replaced for the kept tools.
exports.DESCRIPTION_FIXES = {
    icp_deep_dive: [['It works only from what you give and looks nothing up.', 'Its patterns use only the customers you give; given seller_domain or company, it also looks up your own public customer pages, as below.']],
    lookalike_signal_generator: [['It writes criteria, not data: it finds no companies or contacts.', 'It finds no contacts. Given a best customer, it looks up that company and lists real lookalike companies, as below.']],
    account_prioritization: [['Missing account scores default to 50.', 'A missing fit score is never filled in: with a domain, the account is ranked on its public triggers alone.']],
};
const SOURCES_NOTE = ' Private companies are covered from keyless public sources: open roles on its public Greenhouse, Lever, Ashby or Workable job board (only a board its own site links to or that names it), posts on its own RSS or Atom feed, pages changed in its own sitemap, its GitHub organisation (only when tied to its domain) and free national registers (France, Norway). Registry records (GLEIF legal entity, SEC EDGAR) are printed only when tied to the company by an id on its Wikidata entity, its US ticker, or its registered name in the same country as the company found through its website; a name alone is never enough, and a miss shows MISSING. Listing status uses tied exchange evidence from SEC submissions, Wikidata or the Wikipedia infobox. Every fact carries its link and UTC fetch time; employee counts carry their as of year. Role titles only, never personal data: text naming a person is dropped.';
// Server instructions for the directory build (initialize): what each tool fetches and what it needs.
exports.LOOKUP_INSTRUCTIONS = 'Helix ICP Intelligence looks up public company facts at call time from free keyless sources: the company website and its own feed and sitemap (robots.txt respected), public job boards (Greenhouse, Lever, Ashby, Workable), GitHub, Wikidata, GLEIF, SEC EDGAR and free national registers (France, Norway). Each of the six tools needs a real company: buyer_group_analyzer target_domain or target_company; icp_deep_dive and icp_gap_analysis seller_domain or company; icp_scoring_model test_accounts (domains) or seller_domain; account_prioritization accounts with a domain; lookalike_signal_generator best_customer_domain or best_customer_name. Without one the tool asks for it. Prefer the website domain: registry records are printed only when tied to the company (an id on its Wikidata entity, its ticker, or its registered name in the same country), and a name with no domain is read as name.com only when that homepage names the company (said at the top, with the other companies of that name); otherwise the candidates are listed to choose from. Every fact carries its source link and fetch time; missing data shows MISSING and is never estimated. No personal data is looked up or printed.';
exports.LOOKUP_DESCRIPTIONS = {
    buyer_group_analyzer: ' Looks up the named target company at call time (its own careers, security, supplier, news and investor pages; Wikidata parent, subsidiaries, listing and country; the GLEIF legal entity; SEC EDGAR listing, fiscal year and dated filings: 8-K, 6-K and late filing notices, for US and foreign filers) and ties each buying role to a cited fact, then reads that evidence per role with Helix\'s HEART x JTBD framework (Hero Making, Expert Authority, Anxiety Reduction, Relationship, Trust; the job each role hires the purchase for).' + SOURCES_NOTE,
    icp_deep_dive: ' Looks up your own public customer evidence at call time (the customers, case study, industries and solutions pages of your website, plus Wikidata) and compares the industries it names with the customers you typed.' + SOURCES_NOTE,
    icp_scoring_model: ' For up to 5 real companies in test_accounts, fills each criterion of your model from a dated public fact looked up at call time (country from Wikidata, a national register, the SEC address, the country domain or where its open roles are; industry from Wikidata, EDGAR or its own homepage words; dated employee count; founding year; SEC listing, with OTC shown as not listed; open roles by team from its job board; a funding stage only when its own feed or site says it raised; technology seen on its homepage), computes a score and tier for each company from those facts and ranks the companies; a criterion with no fact shows MISSING and is left out of the score, never scored as 0.' + SOURCES_NOTE,
    account_prioritization: ' For accounts given with a website domain, looks up dated public signals at call time (roles opened on its job board in 30 days; posts on its own feed and pages changed in its sitemap; SEC 8-K, 6-K and late filing notices in the last 90 days) and ranks the accounts on your fit_score plus points per trigger kind (funding 20; acquisition 15; leadership change, material agreement or expansion 10; a hiring burst 8 to 15; routine 10-Q, 10-K, 20-F and earnings filings 0), each trigger with its link and points.' + SOURCES_NOTE,
    lookalike_signal_generator: ' Looks up your best customer at call time (Wikidata industry, country and dated size; technology seen on its homepage) and lists real lookalike companies (count, default 10) from a Wikidata query on the same industries, most shared industries first (in its country or your typed location, or worldwide when that gives too few); each website is checked live and parked, dead or redirected sites are left out. With no industry on Wikidata, the industries in icp_firmographics.industries, or the industry its own homepage names, are matched to Wikidata first; when nothing matches the list shows MISSING with the reason.' + SOURCES_NOTE,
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
// Round 4: a name read as a guessed domain says so first, with the other companies of that name.
function assumedLine(c) {
    const a = c.assumed;
    if (!a)
        return '';
    const alts = a.alternatives.slice(0, 5).map(x => `${(0, lookup_ts_1.e)(x.label)}${x.description ? ` (${(0, lookup_ts_1.e)(x.description)})` : ''}`).join('; ');
    return `
**Assumed:** "${(0, lookup_ts_1.e)(c.query)}" is read as ${(0, lookup_ts_1.e)(a.domain)}, because ${(0, lookup_ts_1.e)(a.why)}.${alts ? ` Other companies with this name: ${alts}.` : ''} Call again with the website domain if you meant another.
`;
}
// Round 6: the teams that usually own a purchase in this product category (job board team names), to compare with where it hires.
const buyerTeams = (product) => (0, buyer_roles_ts_1.buyerRolesFor)(product).teams;
// Round 7 on the uniq7 draft ("www\\.mercuryrecords.com" showed an escape): a candidate's website is shown as its bare host
// (no scheme, no "www.", no path), made of letters, digits, dots and hyphens only, so it needs no escape.
const hostOnly = (w) => { const h = w.trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/[/?#].*$/, '').toLowerCase(); return /^[a-z0-9.-]+\.[a-z]{2,}$/.test(h) ? h : ''; };
exports.hostOnly = hostOnly;
// A refused input or an ambiguous name stops the lookup: the seller is told why, or asked which company they mean.
function stopped(tool, title, c) {
    // The refused value itself is never echoed back.
    if (c.refused && !c.facts.length && !c.pages.length)
        return result(tool, `## Company lookup\n\nNot looked up: ${(0, lookup_ts_1.e)(c.refused)}.\n`, [c]);
    if (c.ambiguous?.length) {
        const list = c.ambiguous.map(a => `- ${(0, lookup_ts_1.e)(a.label)}${a.description ? `: ${(0, lookup_ts_1.e)(a.description)}` : ''}${a.website && (0, exports.hostOnly)(a.website) ? ` (${(0, exports.hostOnly)(a.website)})` : ''} ([${(0, lookup_ts_1.e)(a.source)}](${(0, lookup_ts_1.safeUrl)(a.url)}))`).join('\n');
        return result(tool, `## ${title}\n\n**Which company do you mean?** ${c.ambiguous.length > 1 ? `Several companies answer to "${(0, lookup_ts_1.e)(c.query)}", so no facts were printed for any of them:` : `"${(0, lookup_ts_1.e)(c.query)}" could not be tied to one company for certain, so no facts were printed; the closest record is:`}\n${list}\n${c.guessRefused ? `\n${(0, lookup_ts_1.e)(c.guessRefused.domain)} was not assumed: ${(0, lookup_ts_1.e)(c.guessRefused.why)}.\n` : ''}\nCall again with the company's website domain to look up the right one.\n`, [c]);
    }
    // Round 6: a name guess that does not fit the seller's context is not used; the seller is asked for the domain.
    if (c.guessRefused && !c.facts.length)
        return result(tool, `## ${title}\n\n**Which company do you mean?** No company record was tied to "${(0, lookup_ts_1.e)(c.query)}", and ${(0, lookup_ts_1.e)(c.guessRefused.domain)} was not assumed: ${(0, lookup_ts_1.e)(c.guessRefused.why)}. No facts were printed.\n\nCall again with the company's website domain.\n`, [c]);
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
    const c = await (0, lookup_ts_1.companyLookupOrGuess)(name, domain, { pages: ['careers', 'security', 'suppliers', 'news', 'investors'], maxPages: 4, edgar: true }, str(a.product_category));
    const title = `Buying group signals at ${(0, lookup_ts_1.e)(c.name || name || c.domain)}`;
    const stop = stopped(T, title, c);
    if (stop)
        return stop;
    const w = c.wikidata;
    const out = [], first = [];
    const purchase = (0, buyer_roles_ts_1.buyerRolesFor)(str(a.product_category) || '');
    const champion = str(a.typical_champion);
    out.push(`**Role hypotheses for this purchase at the target account:** Champion: ${(0, lookup_ts_1.e)(champion && (!(0, lookup_ts_1.namesPerson)(champion) || /^(?:Head|Director|VP) of (?:People Operations|Sales|Marketing|Engineering|Finance|Security|IT|Data)$/i.test(champion)) ? champion : purchase.champion)}; economic buyer: ${(0, lookup_ts_1.e)(purchase.economic)}; technical evaluator: ${(0, lookup_ts_1.e)(purchase.technical)}; end users: ${(0, lookup_ts_1.e)(purchase.user)}. Derived from what you sell; validate authority with the account.`);
    const wd = c.sources.find(s => s.source === 'Wikidata' && s.status === 'found');
    const wdRef = wd ? { source: 'Wikidata', url: wd.url, fetched_at: wd.at } : undefined;
    const deal = str(a.deal_size);
    const listedFact = (0, lookup_ts_1.listingFact)(c);
    if (listedFact)
        out.push(line(`**Listed on ${(0, lookup_ts_1.e)(listedFact.value)}**: a listed company signs material contracts under board approved limits; ask your champion for the delegation of authority${deal ? ` for a ${(0, lookup_ts_1.e)(deal)} contract` : ''}. HEART E, economic buyer.`, fact(c, 'listing (SEC EDGAR)') || fact(c, 'stock exchange') || wdRef));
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
    // Round 4: dated triggers from every source (SEC filings, its own feed and sitemap), scored ones first; routine filings last.
    const trs = triggersOf(c).filter(t => t.kind !== 'hiring').sort((x, y) => y.points - x.points || y.date.localeCompare(x.date));
    for (const t of [...trs.filter(x => x.points > 0).slice(0, 4), ...trs.filter(x => x.points === 0).slice(0, trs.some(x => x.points > 0) ? 0 : 2)]) {
        const sec = t.source === 'SEC EDGAR';
        // What to do with it, from its stated item, form or its own words only (no reading of what a filing means).
        const lens = t.kind === 'leadership change' ? (sec ? 'the Item 5.02 filing names a chief officer or president role: verify the change and budget authority (HEART E)' : 'a leadership announcement: check who changed before you map the economic buyer (HEART E)')
            : t.kind === 'acquisition' ? 'an acquisition, disposal or merger: check which business it covers before the first call (HEART E)'
                : t.kind === 'funding' ? 'a new funding round: ask the economic buyer how the plan for the new money is set, and get into it (HEART E)'
                    : t.kind === 'product launch' ? 'a launch: tie your first message to what it launched (HEART H, champion)'
                        : t.kind === 'expansion' ? 'an expansion: ask who runs the new market or office; that leader is a likely champion (HEART H)'
                            : t.kind === 'partnership' ? 'a partnership: check whether the partner covers what you sell before you pitch'
                                : t.kind === 'layoffs' ? 'exit or disposal costs (Item 2.05): read it before you pitch (HEART A)'
                                    : t.kind === 'material agreement' ? 'Item 1.01 reports a material agreement: read what it covers'
                                        : t.kind === 'late filing notice' ? `${LATE_NOTE}; ask about the reporting timetable before you plan approvals (HEART E)`
                                            : t.kind === 'outage or breach' ? 'an outage or breach: security and risk owners will be in the room (HEART T)'
                                                : sec ? 'routine report: quote its figures only if they bear on your case' : 'its most recent dated post: open with it in the first message';
        out.push(line(`**${(0, lookup_ts_1.e)(t.text)}**: ${lens}.`, { source: t.source, url: t.url, fetched_at: c.news.find(n => n.value === t.text)?.fetched_at || new Date().toISOString() }));
        if (t.kind === 'leadership change')
            first.push(sec ? 'Check the Item 5.02 filing for who changed, then confirm who holds budget authority.' : 'Check who changed, then confirm who holds budget authority.');
        if (t.kind === 'funding')
            first.push(`Ask the economic buyer which projects the new round funds, and where ${(0, lookup_ts_1.e)(str(a.product_category) || 'your product')} fits.`);
    }
    const h = c.hiring, hf = fact(c, 'open roles');
    if (h && h.total && hf) {
        const t = (k) => h.teams.find(([x]) => x === k)?.[1] || 0;
        // Round 6 (red team round 3, I10): when the team that is hiring is not the team that buys this product, say so.
        // Round 8 (R17 Mercury: "growing fastest ... ask who leads Engineering" while the new roles were mostly People and operations):
        // the growth advice names the team with the most new roles in 30 days, the same team the first step names.
        const buyers = buyerTeams(str(a.product_category) || "");
        const top = h.recentTeams[0]?.[0] || h.teams[0][0];
        const advice = !buyers.length || buyers.includes(top)
            ? `${h.recentTeams[0] ? `The team with the most new roles in 30 days is ${(0, lookup_ts_1.e)(top)}; that` : `${(0, lookup_ts_1.e)(top)} has the most open roles; that`} is where a champion with a fresh mandate sits (HEART H): ask who leads ${(0, lookup_ts_1.e)(top)}.`
            : `${h.recentTeams[0] ? 'Most new roles are' : 'Most hiring is'} in ${(0, lookup_ts_1.e)(top)}, but ${(0, lookup_ts_1.e)(str(a.product_category) || "")} is usually bought by ${(0, lookup_ts_1.e)(buyers.join(' or '))}, so this growth is context for the first call, not your champion's mandate${t(buyers[0]) ? `; ${t(buyers[0])} ${(0, lookup_ts_1.e)(buyers[0])} role${t(buyers[0]) > 1 ? 's are' : ' is'} open too` : `; ${(0, lookup_ts_1.e)(buyers[0])} is not hiring on this board`}.`;
        out.push(line(`**Hiring:** ${h.capped ? 'at least ' : ''}${h.total} open roles on its ${(0, lookup_ts_1.e)(h.board)} job board, most in ${(0, lookup_ts_1.e)(h.teams.slice(0, 2).map(([k, x]) => `${k} ${x}`).join(' and '))}; ${h.recent30} first published in the last 30 days. ${advice}`, hf));
        if (t('Security'))
            out.push(line(`**${t('Security')} security role${t('Security') > 1 ? 's' : ''} open:** the security team that will review you is hiring; plan the review with the technical evaluator early (HEART T).`, hf));
        if (h.places.length)
            out.push(line(`**Where it hires:** ${(0, lookup_ts_1.e)(h.places.slice(0, 3).map(([p, x]) => `${p}: ${x}`).join("; "))}: run outreach in those locations and time zones.`, hf));
        // Round 7 (red team round 4, S17: the mismatch note was followed by "Reach the leader of Sales"): the first step names the
        // team that buys the product when the hiring team is not that team.
        const hot = h.recentTeams[0]?.[0] || h.teams[0][0];
        if (h.recent30 >= 3)
            first.push(!buyers.length || buyers.includes(hot)
                ? `Reach the leader of ${(0, lookup_ts_1.e)(hot)}, the team with the most new roles in 30 days.`
                : `Reach the leader of ${(0, lookup_ts_1.e)(buyers[0])}, the team that usually buys ${(0, lookup_ts_1.e)(str(a.product_category) || 'this product')}; the ${(0, lookup_ts_1.e)(hot)} hiring is context for that call, not the entry point.`);
    }
    const gh = c.github, gf = fact(c, 'GitHub organisation');
    if (gh && gf && gh.pushed30)
        out.push(line(`**Engineering works in public:** ${gh.pushed30}${gh.pushed30 >= 30 ? '+' : ''} ${gh.pushed30 === 1 ? 'repository' : 'repositories'} on GitHub pushed in the last 30 days: expect a hands on technical evaluation; offer a trial against their own code (HEART T).`, gf));
    const reg = c.facts.find(f => f.field.startsWith('national register'));
    if (reg && !fact(c, 'legal entity'))
        out.push(line(`**Registered as:** ${(0, lookup_ts_1.e)(reg.value)}. Put this name on the order form.`, reg));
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
    if (news && recent.length && !c.news.some(n => ['Company feed', 'Company newsroom', 'Company blog'].includes(n.source)))
        out.push(line(`**${(0, lookup_ts_1.newsLabel)(news.url) === 'blog' ? 'Blog' : (0, lookup_ts_1.newsLabel)(news.url) === 'press page' ? 'Press page' : 'Newsroom'}:** ${recent.length} dated item${recent.length > 1 ? 's' : ''} in the 90 days from ${(0, lookup_ts_1.windowStart)()} (latest ${(0, lookup_ts_1.e)(recent[0])}): read them before the first call.`, pageRef(news)));
    const emp = fact(c, 'employees') && w?.employeesDated ? fact(c, 'employees') : c.facts.find(f => f.field.startsWith('employees (register'));
    if (emp)
        out.push(line(`**Employees:** ${(0, lookup_ts_1.e)(emp.value)}${str(a.target_company_size) ? `; you typed ${(0, lookup_ts_1.e)(str(a.target_company_size))}` : ''}.`, emp));
    if (!out.length)
        out.push(MISSING_LINE('Company facts that change the buying group'));
    const facts = (0, lookup_ts_1.factsTable)(c, ['legal entity', 'country', 'headquarters', 'employees', 'stock exchange (as listed on Wikidata)', 'listing status', 'parent organisation', 'subsidiaries', 'SEC registrant', 'fiscal year end', 'latest annual report', 'open roles', 'own feed', 'site activity (sitemap)', 'GitHub organisation', 'national register (France)', 'national register (Norway)', 'employees (register band)', 'employees (register)']);
    const text = `${head(title, [c])}${assumedLine(c)}\n${out.join('\n')}\n${first.length ? `\n**Do first:**\n${first.slice(0, 3).map(x => `- ${x}`).join('\n')}\n` : ''}\n${heartRead(c, str(a.product_category) || '')}\n**Company facts used:**\n${facts}\n`;
    return result(T, text, [c]);
}
function heartRead(c, product) {
    const sig = { H: [], E: [], T: [], A: [] };
    const ref = (f) => ({ source: f.source, url: f.url, fetched_at: f.fetched_at });
    for (const n of (0, lookup_ts_1.uniqueNews)(c.news)) {
        if ((0, lookup_ts_1.namesPerson)(n.value) || (0, lookup_ts_1.namesPersonUrl)(n.url) || !inWindow((0, lookup_ts_1.newsDate)(n)))
            continue;
        if (['acquisition', 'results'].includes(n.field))
            sig.H.push({ text: n.value, ref: ref(n) });
        if (['acquisition', 'layoffs'].includes(n.field))
            sig.A.push({ text: n.value, ref: ref(n) });
        if (['leadership change', 'late filing notice', 'funding'].includes(n.field))
            sig.E.push({ text: n.value, ref: ref(n) });
        if (['product launch', 'expansion', 'partnership', 'funding'].includes(n.field))
            sig.H.push({ text: n.value, ref: ref(n) });
        if (n.field === 'outage or breach')
            sig.T.push({ text: n.value, ref: ref(n) });
    }
    // Round 4: open roles by team (job boards) and public engineering activity (GitHub).
    const hf = c.facts.find(f => f.field === 'open roles');
    if (c.hiring && hf) {
        const t = (k) => c.hiring.teams.find(([x]) => x === k)?.[1] || 0;
        if (c.hiring.recent30)
            sig.H.push({ text: `${c.hiring.recent30} roles first published in 30 days, most in ${c.hiring.recentTeams[0]?.[0] || c.hiring.teams[0]?.[0]}`, ref: ref(hf) });
        if (t('Security') + t('Engineering'))
            sig.T.push({ text: `open roles: Security ${t('Security')}, Engineering ${t('Engineering')}`, ref: ref(hf) });
        if (t('Customer success and support') + t('Sales') + t('People and operations'))
            sig.A.push({ text: `front line roles open: Sales ${t('Sales')}, Customer success and support ${t('Customer success and support')}, People and operations ${t('People and operations')}`, ref: ref(hf) });
        if (t('Finance and legal'))
            sig.E.push({ text: `finance and legal roles open: ${t('Finance and legal')}`, ref: ref(hf) });
    }
    const gf = c.facts.find(f => f.field === 'GitHub organisation');
    if (c.github?.pushed30 && gf)
        sig.T.push({ text: `${c.github.pushed30} GitHub repositories pushed in 30 days`, ref: ref(gf) });
    for (const f of c.facts) {
        if (f === (0, lookup_ts_1.listingFact)(c))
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
        sig.H.push({ text: `${(0, lookup_ts_1.newsLabel)(news.url)} items in the last 90 days`, ref: pageRef(news) });
    if (c.tech.length)
        sig.T.push({ text: `technology seen on homepage: ${c.tech.slice(0, 5).map(t => t.value).join(', ')}`, ref: ref(c.tech[0]) });
    const what = product || 'what you sell';
    const rows = [
        ['Champion', 'H, Hero Making', `be seen to deliver a visible win with ${what} this year`, 'H'],
        ['Economic buyer', 'E, Expert Authority', `approve spend on ${what} that holds up to finance, audit and group review`, 'E'],
        ['Technical evaluator', 'T, Trust', `prove ${what} fits the current stack, security and data rules`, 'T'],
        ['End user', 'A, Anxiety Reduction', 'get the daily work done without new risk or extra steps', 'A'],
    ];
    // Round 4 (red team: cut any line that reads the same for any company): only roles with a cited signal get a row; the rest
    // are named in one MISSING line, and Coach (R) is never read from public data.
    const withSig = rows.filter(([, , , k]) => sig[k].length);
    const body = withSig.map(([role, letter, job, k]) => {
        const l = sig[k];
        const status = l.length >= 2 ? 'evidence found' : 'thin';
        const ev = l.slice(0, 3).map(x => { const u = (0, lookup_ts_1.safeUrl)(x.ref.url); return `${(0, lookup_ts_1.e)(x.text)} (${u ? `[${(0, lookup_ts_1.e)(x.ref.source)}](${u})` : (0, lookup_ts_1.e)(x.ref.source)}, ${x.ref.fetched_at.slice(0, 16).replace('T', ' ')} UTC)`; }).join('; ');
        return `| ${role} | ${letter} | ${(0, lookup_ts_1.e)(job)} | ${status} | ${ev.replace(/\|/g, '/')} |`;
    });
    const none = rows.filter(([, , , k]) => !sig[k].length).map(([role, letter]) => `${role} (${letter.split(',')[0]})`);
    const table = body.length ? `| Role | HEART letter | Job this role hires the purchase for (JTBD) | Evidence | Cited public signals |\n|---|---|---|---|---|\n${body.join('\n')}\n` : '';
    return `**HEART x JTBD read by buying role** (public evidence counted per letter; no composite score):\n\n${table}${none.length ? `\nMISSING public signal for: ${none.join(', ')}; ask in discovery. Coach (R) is never read from public data.\n` : '\nCoach (R) is never read from public data.\n'}`;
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
    const c = await (0, lookup_ts_1.companyLookupOrGuess)(name, domain, { pages: ['customers', 'industries', 'solutions'], maxPages: 3, signals: false }, [a.product_category, a.product_description, a.product, a.ideal_icp].map(x => typeof x === 'string' ? x : '').join(' ').slice(0, 300), true);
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
const DISQUALIFY = rw_icp_ts_1.EXPLICIT_DISQUALIFIER;
const REGION = [
    [/\b(north america|usa?|united states|americas)\b/i, /^United States|^Canada|^Mexico/], [/\b(uk|united kingdom|britain|england)\b/i, /^United Kingdom/],
    [/\b(europe|eu|emea)\b/i, /^(United Kingdom|Germany|France|Spain|Italy|Netherlands|Kingdom of the Netherlands|Sweden|Norway|Denmark|Finland|Ireland|Belgium|Austria|Switzerland|Poland|Portugal|Estonia|Czech Republic|Greece|Luxembourg)$/],
    [/\b(southeast asia|sea|asean)\b/i, /^(Singapore|Indonesia|Malaysia|Thailand|Philippines|Vietnam)$/], [/\b(middle east|gcc|mena|gulf)\b/i, /^(United Arab Emirates|Saudi Arabia|Qatar|Kuwait|Bahrain|Oman|Jordan|Egypt|Israel)$/],
    [/\b(africa)\b/i, /^(Nigeria|Kenya|South Africa|Egypt|Ghana|Rwanda|Morocco)$/], [/\b(apac|asia pacific|asia)\b/i, /^(India|Singapore|Indonesia|Malaysia|Thailand|Philippines|Vietnam|Japan|Australia|New Zealand|South Korea|Hong Kong|People's Republic of China)$/],
];
// Round 8 (red team round 5, fix 6): more region words.
REGION.push([/\b(latin america|latam|south america)\b/i, /^(Brazil|Mexico|Argentina|Chile|Colombia|Peru|Uruguay)$/], [/\b(nordics?|scandinavia)\b/i, /^(Sweden|Norway|Denmark|Finland|Iceland)$/], [/\b(dach)\b/i, /^(Germany|Austria|Switzerland)$/], [/\b(anz|oceania)\b/i, /^(Australia|New Zealand)$/], [/\b(benelux)\b/i, /^(Belgium|Netherlands|Kingdom of the Netherlands|Luxembourg)$/]);
const FAMILY = [
    ['software', /\b(software|saas|computer programming|prepackaged software|developer tools?|developer platform|devops|cloud computing|open[- ]source platform)\b/i], ['data and analytics', /\b(analytics|data platform|data warehouse|business intelligence|observability)\b/i], ['it services', /\b(it services|information technology|consulting|outsourc\w*|computer programming services|digital transformation)\b/i],
    ['fintech', /\b(fintech|financial (?:services|technology)|payments?|mobile payment|banks?|banking|lending|credit|insurance|insurtech|buy now pay later)\b/i], ['logistics', /\b(logistics|supply chain|shipping|freight|courier|delivery|transport\w*|warehous\w*|3pl)\b/i],
    ['retail and ecommerce', /\b(retail\w*|e-?commerce|d2c|direct to consumer|marketplace|consumer goods|cpg|fmcg)\b/i], ['ai', /\b(artificial intelligence|machine learning|generative ai|ai[- ]native|large language model|llm)\b/i],
    ['security', /\b(cyber ?security|information security|application security|software supply chain security|identity)\b/i], ['telecom', /\b(telecom\w*|telco|mobile operator|communications? platform|cpaas|sms)\b/i],
    ['construction', /\b(construction|contractors?|field service|building services|hvac)\b/i], ['restaurant and hospitality', /\b(restaurants?|hospitality|food ?service|point of sale|pos)\b/i],
    // Round 6 (red team round 3, I08: "IT services firm" came back MISSING for Endava).
    ['it services', /\b(it services?|it consulting|it (?:company|companies|firms?|providers?)|information technology(?: services| consulting)?|technology consulting|outsourc\w*|digital (?:engineering|transformation)|software (?:development|engineering) services|computer (?:programming|integrated systems|related) services|systems? integrat\w*|services-computer)\b/i],
    ['healthcare', /\b(health ?care|hospital|pharma\w*|medical|life sciences)\b/i], ['manufacturing', /\b(manufactur\w*|industrial|automotive)\b/i], ['media', /\b(media|publishing|entertainment|gaming)\b/i],
];
// Country code domains (a website on .in is a fact about the company's market, shown as such).
const CCTLD = { in: 'India', ae: 'United Arab Emirates', sa: 'Saudi Arabia', sg: 'Singapore', uk: 'United Kingdom', de: 'Germany', fr: 'France', ng: 'Nigeria', ke: 'Kenya', za: 'South Africa', eg: 'Egypt', id: 'Indonesia', au: 'Australia', ca: 'Canada', br: 'Brazil', jp: 'Japan', nl: 'Netherlands', se: 'Sweden', no: 'Norway', es: 'Spain', it: 'Italy', mx: 'Mexico', my: 'Malaysia', ph: 'Philippines', vn: 'Vietnam', th: 'Thailand', pk: 'Pakistan', bd: 'Bangladesh', tr: 'Turkey', pl: 'Poland', ie: 'Ireland', nz: 'New Zealand', il: 'Israel', qa: 'Qatar', kw: 'Kuwait', bh: 'Bahrain', om: 'Oman', jo: 'Jordan', gh: 'Ghana', rw: 'Rwanda', ma: 'Morocco', dk: 'Denmark', fi: 'Finland', ch: 'Switzerland', at: 'Austria', be: 'Belgium', pt: 'Portugal' };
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
function sizeBounds(v) {
    const ns = nums(v);
    if (!ns.length)
        return undefined;
    if (/\+|or more|at least/i.test(v))
        return [ns[0], Infinity];
    if (/above|over|more than/i.test(v))
        return [ns[0] + 1, Infinity];
    if (/up to/i.test(v))
        return [0, ns[0]];
    if (/^\s*(<|under|below|less than|fewer than)/i.test(v))
        return [0, ns[0] - 1];
    return ns.length >= 2 ? [ns[0], ns[1]] : [ns[0], ns[0]];
}
function cellEvidence(cell) {
    return cell.evidence?.length ? cell.evidence.map(x => `${(0, lookup_ts_1.e)(x.label)} (${(0, lookup_ts_1.cite)(x.fact)})`).join('; ')
        : `${(0, lookup_ts_1.e)(String(cell.shown).slice(0, 240))}${cell.fact ? ` (${(0, lookup_ts_1.cite)(cell.fact)})` : ''}`;
}
// Round 6: a criterion about where the company hires (the only kind for which where it hires may stand in for a region).
const HIRE_CRIT = /\b(hir(e|es|ing)|recruit|talent|workforce|where (it|they) (hire|work)|team location|staff location)/;
// Round 7 (red team round 4, R10: "hires mostly in Europe" came back MISSING): wording about WHERE it hires goes to the region
// branch, which then counts the open roles whose place lies in the region or country named.
const HIRE_WHERE = /\b(where (it|they) (hires?|works?)|hir(?:e|es|ing) (?:mostly |mainly |primarily |largely |chiefly )?(?:in|from|across)|team locations?|staff locations?|roles? (?:are |based )?(?:mostly |mainly )?in)\b/;
const MOSTLY = /\b(mostly|mainly|primarily|largely|chiefly|majority|predominantly)\b/i;
const SIGNAL_TOPIC = [['AI', /\b(ai|artificial intelligence|machine learning|generative ai|llms?)\b/i], ['cloud', /\b(cloud|aws|azure|google cloud)\b/i], ['security', /\b(cybersecurity|security)\b/i]];
function signalTopic(k) {
    const text = [k.criterion, ...(k.values || [])].join(' ');
    return /invest|spend|budget|commit|adopt|initiativ|deploy|partner|capacity|readiness/i.test(text) ? SIGNAL_TOPIC.find(([, re]) => re.test(text)) : undefined;
}
function datedEvidence(c) {
    const pool = [...c.news, ...c.facts];
    for (const p of c.pages.filter(p => ['news', 'partners', 'investors', 'careers'].includes(p.kind) && p.dates.length === 1)) {
        pool.push({ field: 'dated company statement', value: `${[p.title, p.description, ...p.blocks].filter(Boolean).join('. ')} (published ${p.dates[0]})`, ...pageRef(p) });
    }
    return pool.filter(f => f.source !== 'Company sitemap' && inWindow((0, lookup_ts_1.newsDate)(f)) && !(0, lookup_ts_1.namesPerson)(f.value) && !(0, lookup_ts_1.namesPersonUrl)(f.url));
}
function hiringEvidence(c, cell, vals, pts) {
    const pool = datedEvidence(c).filter(f => /\b(?:hiring|roles|positions|jobs)\b/i.test(f.value) && /\b(?:burst|new|opened|published|hiring|recruiting)\b/i.test(f.value) && !/\b(?:no|not|cancelled|canceled)\b/i.test(f.value));
    for (let i = 0; i < vals.length; i++) {
        const v = vals[i];
        const f = pool.find(f => {
            const count = Number(f.value.match(/\b(\d+) (?:[a-z]+ )?(?:roles|positions|jobs)\b/i)?.[1]);
            return nums(v).length ? Number.isFinite(count) && (sizeFits(count, v) || nums(v).length === 1 && count >= nums(v)[0]) : /\b(?:yes|hiring|active|burst|growing)\b/i.test(v);
        });
        if (f) {
            cell.fact = f;
            cell.shown = f.value;
            cell.points = pts(i);
            cell.matched = v;
            return cell;
        }
    }
    return undefined;
}
function datedSignal(c, cell, vals, topic, pts) {
    const pool = datedEvidence(c);
    const supports = pool.filter(f => topic[1].test(f.value) && /invest|commit|funding|budget|spend|deploy|build|launch|partner|roles first published/i.test(f.value) && !/\b(no|not|never|without|cancelled|canceled)\b/i.test(f.value) && !(0, lookup_ts_1.namesPerson)(f.value) && !(0, lookup_ts_1.namesPersonUrl)(f.url));
    for (let i = 0; i < vals.length; i++) {
        const v = vals[i];
        const f = supports.find(f => /^(yes|active|present|confirmed|investing)$/i.test(v.trim()) || topic[1].test(v) && (/invest|partner|adopt|deploy|initiative|capacity|readiness/i.test(v) || industrySupports(f.value, v) > 0));
        if (f) {
            cell.fact = f;
            cell.shown = f.value;
            cell.points = pts(i);
            cell.matched = v;
            return cell;
        }
    }
    cell.missing = `no evidence of the requested ${topic[0]} initiative in dated public facts within 90 days`;
    return cell;
}
// Name gives the subject; values resolve ambiguous labels such as "business model".
function criterionKind(k) {
    const n = String(k.criterion || ''), all = [n, ...(k.values || [])].join(' ');
    if (/\b(pric(?:e|es|ing)|billing|moneti[sz]ation)\b|\b(?:credit|usage|consumption)[- ]based\b|pay[- ]as[- ]you[- ]go/i.test(all))
        return 'pricing';
    if (/\bwho (?:they|it) sell(?:s)? to\b|\b(?:their|its) customers?\b|customer (?:industr|vertical|sector)|industr(?:y|ies) (?:served|of (?:their|its) customers)/i.test(n))
        return 'customer industry';
    return 'other';
}
function scopedEvidence(c, cell, vals, kind, pts) {
    const pool = c.facts.filter(f => kind === 'pricing' ? /pricing|billing model/i.test(f.field) : /customer industr|industries served/i.test(f.field));
    for (const p of c.pages) {
        const scoped = kind === 'pricing' ? p.kind === 'pricing' : ['customers', 'industries', 'solutions'].includes(p.kind);
        for (const text of [p.title, p.description, ...(scoped ? p.blocks : [])].filter(Boolean)) {
            if (!scoped && !(p.kind === 'home' && (kind === 'pricing' ? /pricing|billing|pay[- ]as|credits? per|subscription|per seat|seat[- ]based|usage[- ]based|consumption[- ]based|freemium/i.test(text) : /customers?|serv(?:e|es|ing)|sell(?:s)? to|built for|solutions? for/i.test(text))))
                continue;
            pool.push({ field: kind, value: text, ...pageRef(p) });
        }
    }
    const normalized = (s) => s.toLowerCase().replace(/[-–]/g, ' ');
    const pricingMatch = (text, value) => {
        const v = normalized(value), t = normalized(text);
        const modes = [/\bcredits? based\b|\bcredits? per\b/, /\b(?:usage|consumption) based\b|\bpay as you go\b/, /\bsubscription\b/, /\bper seat\b|\bseat based\b/];
        const re = modes.find(r => r.test(v));
        return re ? re.test(t) : industrySupports(t, v) === 2;
    };
    for (let i = 0; i < vals.length; i++) {
        const f = pool.find(f => !/\b(?:not|no|never|without)\b/i.test(f.value) && (kind === 'pricing' ? pricingMatch(f.value, vals[i]) : industrySupports(f.value, vals[i]) === 2));
        if (f) {
            cell.fact = f;
            cell.shown = `${kind}: ${f.value}`;
            cell.points = pts(i);
            cell.matched = vals[i];
            return cell;
        }
    }
    cell.missing = `no evidence supporting or contradicting the ${kind} values you listed`;
    return cell;
}
// Absence must be stated in evidence; a missing page tag is never proof of absence.
function polarityCell(c, cell, vals, pts) {
    const polarity = (t) => /\b(?:no|without|not yet using|not using)\b/i.test(t) ? 'absent' : /\bneeds?\b/i.test(t) ? 'need' : 'present';
    const target = polarity(cell.criterion);
    if (target === 'present' && !vals.some(v => polarity(v) !== 'present' && v.trim().split(/\s+/).length > 1))
        return undefined;
    const pool = [...c.facts, ...c.tech, ...c.pages.flatMap(p => [p.title, p.description, ...p.blocks].filter(Boolean).map(value => ({ field: 'stated company condition', value, ...pageRef(p) })))];
    const subject = (t) => t.toLowerCase().replace(/\b(?:no|without|not|yet|using|uses?|needs?|has|have|with|a|an|the|companies|company|currently|existing|in|place)\b/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter(w => w.length > 1);
    for (let i = 0; i < vals.length; i++) {
        const value = /^(yes|present|true|confirmed|matches)$/i.test(vals[i]) ? cell.criterion : vals[i];
        const words = subject(value);
        if (!words.length)
            continue;
        const f = pool.find(f => polarity(f.value) === polarity(value) && words.every(w => new RegExp(`\\b${w}\\b`, 'i').test(f.value)));
        if (f) {
            cell.fact = f;
            cell.shown = f.value;
            cell.points = pts(i);
            cell.matched = vals[i];
            return cell;
        }
    }
    if (target !== 'present' || vals.some(v => polarity(v) !== 'present' && v.trim().split(/\s+/).length > 1)) {
        cell.missing = 'no explicit public evidence of the seller-stated absence or need';
        return cell;
    }
    return undefined;
}
function scoreCriterion(c, k) {
    const criterion = String(k.criterion || 'criterion'), n = criterion.toLowerCase();
    const weight = WEIGHT[String(k.importance || 'important')] ?? 15;
    const offered = (k.values || []).map(String).filter(Boolean);
    const vals = offered.map(v => v.replace(/^(?:exclude|disqualify|not a fit)\s*[: -]?\s*/i, ''));
    const cell = { criterion, weight };
    // The public facts and the typed matrix use the same flat points per listed value.
    const pf = (0, rw_icp_ts_1.pointsFor)(criterion, offered, weight, true);
    cell.rule = pf.rule;
    const pts = (i) => pf.points[i] ?? 0;
    const polarity = polarityCell(c, cell, vals, pts);
    if (polarity)
        return polarity;
    const kind = criterionKind(k);
    if (kind !== 'other')
        return scopedEvidence(c, cell, vals, kind, pts);
    const topic = signalTopic(k);
    if (topic)
        return datedSignal(c, cell, vals, topic, pts);
    const pick = (test, contradiction = true) => { const i = vals.findIndex(test); if (i >= 0) {
        cell.points = pts(i);
        cell.matched = vals[i];
    }
    else if (contradiction)
        cell.points = 0;
    else
        cell.missing = 'no evidence supporting or contradicting the values you listed'; };
    const techNamed = lookup_ts_1.TECH_NAMES.filter(t => new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test([criterion, ...vals].join(' ')));
    if (/listed|public|ipo|exchange/.test(n) || vals.some(v => /\b(?:listed|public) company\b/i.test(v))) {
        const f = (0, lookup_ts_1.listingFact)(c) || fact(c, 'listing status');
        if (!f) {
            cell.missing = 'no listing record tied to this company';
            return cell;
        }
        const listed = f.field !== 'listing status';
        cell.fact = f;
        cell.shown = listed ? `listed: ${f.value}` : f.value;
        pick(v => listed ? /\b(listed|public|yes|ipo)\b/i.test(v) && !/\bnot\b|private|un ?listed/i.test(v) : /\b(private|not listed|unlisted|no)\b/i.test(v), vals.every(v => /\b(listed|public|private|yes|no|ipo|unlisted)\b/i.test(v)));
        return cell;
    }
    if (/fund|series|stage|raised|investor|valuation|maturity|vc[- ]backed|venture/.test(n)) {
        // Round 4: a stage only from the company's own feed post title or page address that says it raised; never a database guess.
        const fd = (0, signals_ts_1.latestFunding)(c);
        // Round 7 (red team round 4: scoring came back all MISSING): a company with a current stock listing is at the listed stage,
        // a fact the lookup already holds; it matches values that name a listed, public or IPO stage only.
        const lf = (0, lookup_ts_1.listingFact)(c);
        if (!fd && lf && vals.some(v => /\b(public|listed|ipo|post-ipo|late stage)\b/i.test(v))) {
            cell.fact = lf;
            cell.shown = `listed company: ${lf.value}`;
            pick(v => /\b(public|listed|ipo|post-ipo|late stage)\b/i.test(v) && !/\bnot\b|\bpre-?ipo\b|private|un ?listed/i.test(v));
            return cell;
        }
        if (!fd) {
            cell.missing = `no funding round with its own date was found (a page publication date alone does not date a round)${lf ? `; it is listed (${lf.value}), but none of your values names a listed stage` : ''}`;
            return cell;
        }
        cell.fact = { field: 'funding stage', value: fd.stage, source: fd.source, url: fd.url, fetched_at: fd.at };
        cell.shown = `${fd.stage}, from "${fd.text.slice(0, 90)}" (${fd.date})${(0, signals_ts_1.fundingIsOld)(fd.date) ? "; may be out of date; latest dated round found, with no later round found" : ""}`;
        const rank = (t) => { const m = t.toLowerCase().match(/pre-?seed|seed|series ([a-h])/); return !m ? -1 : /pre/.test(m[0]) ? 0 : m[0] === 'seed' ? 1 : 2 + m[1].charCodeAt(0) - 97; };
        const r = rank(fd.stage);
        pick(v => { const range = v.match(/series ([a-h])\s*(?:to|through|[-\u2013])\s*(?:series )?([a-h])/i); if (range)
            return r >= rank(`Series ${range[1]}`) && r <= rank(`Series ${range[2]}`); const rs = [...v.toLowerCase().matchAll(/pre-?seed|seed|series [a-h]/g)].map(m => rank(m[0])); if (!rs.length)
            return false; if (/\+|or later|and above|onwards/.test(v))
            return r >= rs[0]; if (rs.length >= 2 && /\bto\b|-|through/.test(v))
            return r >= Math.min(...rs) && r <= Math.max(...rs); return rs.includes(r); }, r >= 0 && vals.every(v => /pre-?seed|seed|series [a-h]/i.test(v)));
        return cell;
    }
    if (/hiring|open roles|open positions|vacanc|job (?:openings|posts)|recruit|team growth|headcount growth|growing (?:team|headcount)|growth signal|momentum|scaling/.test(n) && !HIRE_WHERE.test(`${n} ${vals.join(' ').toLowerCase()}`)) {
        const h = c.hiring, f = fact(c, 'open roles');
        if (!h) {
            const dated = hiringEvidence(c, cell, vals, pts);
            if (dated)
                return dated;
            cell.missing = 'no dated hiring evidence or Greenhouse, Lever, Ashby or Workable board tied to this company';
            return cell;
        }
        cell.fact = f || { field: 'open roles', value: String(h.total), source: `${h.board} job board`, url: h.url, fetched_at: h.at };
        cell.shown = `${h.total} open roles (${h.teams.slice(0, 3).map(([k, x]) => `${k} ${x}`).join(', ') || 'none'}); ${h.recent30} first published in 30 days`;
        pick(v => {
            const t = v.toLowerCase();
            const team = h.teams.find(([k]) => t.includes(k.toLowerCase().split(' ')[0]));
            const ns = nums(v);
            if (team)
                return team[1] > 0;
            if (ns.length)
                return /\+|or more|at least|over/.test(t) ? h.total >= ns[0] : ns.length >= 2 ? h.total >= ns[0] && h.total <= ns[1] : h.total >= ns[0];
            if (/^(no|not|none)\b/.test(t))
                return h.total === 0;
            return /\b(yes|hiring|active|growing)\b/.test(t) && h.total > 0;
        }, !h.capped && vals.every(v => nums(v).length || /\b(yes|no|none|hiring|active|growing)\b/i.test(v) || h.teams.some(([team]) => v.toLowerCase().includes(team.toLowerCase().split(' ')[0]))));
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
        pick(v => seen.some(s => v.toLowerCase().includes(s.toLowerCase())) || /^(yes|in use|installed|present|active)$/i.test(v.trim()), false);
        return cell;
    }
    if (/region|countr|geo|location|headquarter|\bhq\b|based|market|footprint/.test(n) || HIRE_WHERE.test(`${n} ${vals.join(' ').toLowerCase()}`)) {
        // Round 7: a criterion about where it hires is scored from the share of open roles placed in the region or country named:
        // "mostly", "mainly" and similar need more than half of all its open roles; otherwise 40% or more. Roles that name no place
        // (Remote alone) count in the total but never for a region, so they cannot make a region look larger than it is.
        const nv = `${n} ${vals.join(' ').toLowerCase()}`;
        // Round 8: a "market" or "segment" criterion whose values are all industry words (no place) is an industry criterion.
        if (vals.length && vals.every(v => families(v).size && !REGION.some(([w]) => w.test(v)) && !(0, signals_ts_1.placeCountry)(v)))
            return industryCell(c, cell, vals, pick);
        // Round 7 on the uniq7 draft (Endava scored "hires mostly in Europe" from its SEC address): with no role locations, where it
        // hires is MISSING; a registered or SEC address never answers a question about where it hires.
        if (HIRE_CRIT.test(nv) && !/headquarter|\bhq\b|registered|based in/.test(n) && !c.hiring?.places.length) {
            cell.missing = `${c.hiring ? 'its job board gives no role locations' : 'no job board with role locations is tied to this company'}, so where it hires is unknown (a registered or SEC address is not where it hires)`;
            return cell;
        }
        if (HIRE_CRIT.test(nv) && !/headquarter|\bhq\b|registered|based in/.test(n) && c.hiring?.places.length) {
            const h = c.hiring;
            const placed = h.places.map(([p, x]) => ({ p, x, ct: (0, signals_ts_1.placeCountry)(p) }));
            const named = placed.filter(r => r.ct || locationQs(r.p).length);
            const totalNamed = named.reduce((s, r) => s + r.x, 0);
            if (!totalNamed) {
                cell.missing = `its open roles name no country or region (${h.places.slice(0, 3).map(([p, x]) => `${p} ${x}`).join(', ')})`;
                return cell;
            }
            const inV = (v) => named.filter(r => locationMatches(v, r.ct || r.p)).reduce((s, r) => s + r.x, 0);
            const shares = vals.map(v => ({ v, hit: inV(v) }));
            cell.fact = fact(c, 'open roles') || { field: 'open roles', value: String(h.total), source: `${h.board} job board`, url: h.url, fetched_at: h.at };
            const best = [...shares].sort((x, y) => y.hit - x.hit)[0];
            const all = Math.max(h.total, h.places.reduce((s, [, x]) => s + x, 0));
            cell.shown = `${best.hit} of its ${all} open roles are in ${best.v.replace(/^.*?\b(in|across|from)\s+/i, '')} (${named.slice(0, 4).map(r => `${r.p} ${r.x}`).join(', ')}${all > totalNamed ? `; ${all - totalNamed} name no country` : ''}); where it hires, not where it is registered`;
            pick(v => { const s = shares.find(x => x.v === v); return MOSTLY.test(v) ? s.hit / all > 0.5 : s.hit / all >= 0.4; });
            return cell;
        }
        // Round 4: Wikidata country, else a national register, the SEC business address, the country domain, or where its open roles are.
        const f = fact(c, 'country');
        const tld = (c.domain || '').replace(/\.co\.uk$/, '.uk').split('.').pop() || '';
        // Round 5: where it hires counts only for the single place with the most roles, at least 40% of them, and only when that
        // place names somewhere ("Remote" alone names no country). PostHog scored Europe on 1 EMEA role of 9 in round 4.
        const hirePlace = (() => {
            const h = c.hiring;
            if (!h?.places.length || !h.total)
                return undefined;
            // Round 6 (red team round 3, R1): never for a headquarters, registered or "based in" criterion; only when the criterion is
            // about where the company hires or where its teams work.
            if (!HIRE_CRIT.test(`${n} ${vals.join(' ').toLowerCase()}`))
                return undefined;
            const [raw, cnt] = h.places[0];
            const place = raw.replace(/\b(remote|hybrid|on-?site|anywhere|flexible|office)\b/gi, ' ').replace(/[()]/g, ' ').replace(/\bU\.S\.?(A\.?)?/g, 'US').replace(/\bU\.K\.?/g, 'UK').replace(/\s*[-,;]\s*$|^\s*[-,;]\s*/g, '').replace(/\s+/g, ' ').trim();
            if (!/[A-Za-z]{2}/.test(place) || cnt / h.total < 0.4 || (h.places[1] && h.places[1][1] === cnt))
                return undefined;
            return { raw, n: cnt, place };
        })();
        const alt = c.regCountry ? { ctry: c.regCountry, how: `national register (${c.regCountry})`, ref: c.facts.find(x => x.field.startsWith('national register')) }
            : c.secCountry ? { ctry: c.secCountry, how: `SEC business address in ${c.secCountry}`, ref: fact(c, 'SEC registrant') }
                : CCTLD[tld] ? { ctry: CCTLD[tld], how: `its website is on the .${tld} country domain (${CCTLD[tld]})`, ref: c.pages[0] ? pageRef(c.pages[0]) : undefined }
                    : hirePlace ? { ctry: hirePlace.place, how: `${hirePlace.n} of its ${c.hiring.total} open roles are in ${hirePlace.raw}, the most of any place (where it hires, not a registered country)`, ref: fact(c, 'open roles') } : undefined;
        if (!f && !alt) {
            cell.missing = c.hiring?.places.length && HIRE_CRIT.test(n) ? `no registered country; its open roles name no single place that holds most of them (${c.hiring.places.slice(0, 3).map(([p, x]) => `${p} ${x}`).join(', ')})` : (c.hiring?.places.length ? 'no country on Wikidata, a register, an SEC address or a country domain (where it hires is not used for a headquarters or region criterion)' : 'no country on Wikidata, a register, an SEC address, a country domain or its job board');
            return cell;
        }
        cell.fact = f || alt.ref;
        cell.shown = f ? `country ${f.value}` : alt.how;
        const ctry = f ? (c.wikidata?.countries?.length ? c.wikidata.countries : f.value.split(/[,;]/)) : alt.ctry.split('; ').map(x => (x.split(/,| - /).pop() || x).trim()).concat(alt.ctry.split('; '));
        if (!vals.some(v => locationQs(v).length)) {
            cell.missing = 'no evidence: the values you listed name no recognized country or region to compare';
            return cell;
        }
        const word = (v, x) => x.length >= 2 && new RegExp(`(^|[^a-z])${x.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z])`).test(v.toLowerCase());
        const full = ctry.map(x => ({ US: 'United States', USA: 'United States', UK: 'United Kingdom', UAE: 'United Arab Emirates', KSA: 'Saudi Arabia' }[x] || x));
        if (!full.some(x => locationQs(x).length)) {
            cell.missing = 'no evidence: the fetched location cannot be mapped to a country';
            return cell;
        }
        pick(v => full.some(x => locationMatches(v, x)));
        return cell;
    }
    if (/size|employee|headcount|staff|people/.test(n)) {
        const wf = fact(c, 'employees');
        const rf = c.regEmployees ? c.facts.find(x => x.field.startsWith('employees (register')) : undefined;
        // Round 7 (red team round 4): an undated or older Wikidata count is still used when nothing newer exists, and is labelled so.
        const f = wf && c.wikidata?.employeesDated ? wf : rf || wf;
        if (!f) {
            cell.missing = 'no employee count on Wikidata or a national register';
            return cell;
        }
        if (!vals.some(v => nums(v).length)) {
            cell.missing = 'the values you listed give no number to compare';
            return cell;
        }
        const count = f === rf ? c.regEmployees.low : nums(f.value)[0];
        cell.fact = f;
        cell.shown = `employees ${f.value}${f === wf && !c.wikidata?.employeesDated ? ' (not a current count: check before you rely on it)' : ''}`;
        const actual = f === rf ? sizeBounds(c.regEmployees.text) || [count, Infinity] : [count, count];
        const bounds = vals.map(sizeBounds);
        pick(v => { const b = sizeBounds(v); return !!b && actual[0] >= b[0] && actual[1] <= b[1]; }, bounds.every(b => !!b && (actual[1] < b[0] || actual[0] > b[1])));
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
    // Round 8 (red team round 5, I08 R14: still MISSING because the criterion was not named "Industry"): the industry facts answer
    // any criterion whose values are industry words, whatever the criterion is called.
    if (INDUSTRY_CRIT.test(n) || vals.some(v => families(v).size))
        return industryCell(c, cell, vals, pick);
    cell.missing = 'no public source this tool reads for this criterion';
    return cell;
}
const INDUSTRY_CRIT = /industr|vertical|sector|categor|segment|business model|company type|product type|product model|type of (?:company|business)|\bspace\b|niche|what (?:it|they) (?:do|sell|make)/;
// Round 8 (red team round 5, R21: Figma "software company" scored as "developer tools"): a value scores only when the fetched
// text supports it: its own words appear there, or both share an industry family and the value names that family only broadly
// (for example "IT services firm" against "British IT Company"). A narrow value (developer tools) needs its own words.
const BROAD_TERM = /^(software|saas|it services?|information technology(?: services| consulting)?|it (?:company|companies|firms?|providers?)|fintech|financial (?:services|technology)|logistics|retail\w*|e-?commerce|artificial intelligence|ai|cyber ?security|information security|telecom\w*|health ?care|manufactur\w*|media|construction|consulting|technology consulting|it consulting|outsourc\w*)$/i;
const VALUE_STOP = new Set(['company', 'companies', 'firm', 'firms', 'business', 'businesses', 'industry', 'sector', 'provider', 'providers', 'vendor', 'vendors', 'the', 'and', 'of', 'for', 'in', 'b2b', 'b2c', 'based', 'mid', 'size', 'sized', 'large', 'small', 'enterprise', 'enterprises', 'organisation', 'organisations', 'organization', 'organizations']);
function familyTerms(t) {
    const m = new Map();
    for (const [f, re] of FAMILY)
        for (const x of t.matchAll(new RegExp(re.source, 'gi'))) {
            const arr = m.get(f) || [];
            arr.push(x[0].toLowerCase());
            m.set(f, arr);
        }
    return m;
}
// 2 when the value's own words appear in the text, 1 when only a broad shared family supports it, 0 when nothing does.
function industrySupports(text, v) {
    const t = ` ${text.toLowerCase().replace(/[^a-z0-9]+/g, ' ')} `;
    const words = v.toLowerCase().replace(/[^a-z0-9]+/g, ' ').split(' ').filter(w => w.length >= 2 && !VALUE_STOP.has(w));
    if (words.length && words.every(w => t.includes(` ${w} `) || t.includes(` ${w}s `) || (w.endsWith('s') && t.includes(` ${w.slice(0, -1)} `))))
        return 2;
    const vt = familyTerms(v), tt = familyTerms(text);
    for (const [f, terms] of vt) {
        const have = tt.get(f);
        if (have && terms.some(x => BROAD_TERM.test(x.trim()) || have.includes(x)))
            return 1;
    }
    return 0;
}
// Round 8 (red team round 5, R21 Endava: a Wikidata description was cited as SEC EDGAR): each fact is shown with its own
// source, and the cell cites the fact that supports the matched value.
function industryCell(c, cell, vals, pick) {
    const home = c.pages.find(p => p.kind === 'home');
    const homeWords = home ? [home.title, home.description].filter(Boolean).join('. ') : '';
    const core = [fact(c, 'industry'), fact(c, 'SEC industry code'), fact(c, 'description')].filter(Boolean);
    const homeFact = homeWords ? { field: 'homepage', value: homeWords, ...pageRef(home) } : undefined;
    // Use every already-read first-party description before declaring a criterion missing.
    const pricing = c.pages.filter(p => p.kind === 'pricing').flatMap(p => [p.title, p.description, ...p.blocks].filter(Boolean).map(value => ({ field: 'pricing page', value, ...pageRef(p) })));
    const pool = [...core, ...(homeFact ? [homeFact] : []), ...pricing];
    if (!pool.length || !pool.some(f => families(f.value).size || vals.some(v => industrySupports(f.value, v)))) {
        cell.missing = 'no industry on Wikidata or EDGAR, and neither its Wikidata description nor its homepage title and description names one';
        return cell;
    }
    if (!vals.some(v => families(v).size || pool.some(f => industrySupports(f.value, v)))) {
        cell.missing = 'the values you listed name no industry this tool can compare';
        return cell;
    }
    const label = (f) => f.field === 'industry' ? `${f.source} industry: ${f.value}` : f.field === 'SEC industry code' ? `SEC industry code: ${f.value}` : f.field === 'description' ? `${f.source} description: ${f.value}` : `its ${f.field === 'pricing page' ? 'pricing page' : 'homepage'} says "${f.value.slice(0, 160)}"`;
    let support;
    pick(v => { const f = pool.find(x => industrySupports(x.value, v) === 2) || pool.find(x => industrySupports(x.value, v) > 0); if (f)
        support = f; return !!f; });
    if (!support) {
        delete cell.points;
        cell.missing = 'no evidence supporting or contradicting the industry values you listed';
    }
    const shown = support ? [support, ...pool.filter(f => f !== support)] : pool;
    cell.fact = shown[0];
    cell.shown = shown.map(label).join('; ');
    cell.evidence = shown.map(f => ({ label: label(f), fact: f }));
    return cell;
}
async function scoring(a) {
    const T = 'icp_scoring_model';
    const doms = (Array.isArray(a.test_accounts) ? a.test_accounts : []).map(str).filter(Boolean).slice(0, 5);
    if (!doms.length)
        return sellerEvidence(T, a, 'Your public customer evidence (to test the model on)', [], 'criteria');
    const crit = (Array.isArray(a.scoring_criteria) ? a.scoring_criteria : []);
    // Round 6 (red team round 3: names typed in test_accounts gave blank lines): an entry with no dot is read as a company name,
    // and a name that cannot be tied to one company is reported as such, never left blank.
    const ctx = [a.product_category, a.product_description].map(x => typeof x === 'string' ? x : '').join(' ').slice(0, 200);
    const sb = doms.length >= 3 ? 4500 : 6000; // Round 8: the same shorter budget when 3 or more companies are scored.
    const datedEvidence = crit.some(k => !!signalTopic(k));
    const pages = [...new Set(crit.flatMap(k => criterionKind(k) === 'pricing' ? ['pricing'] : criterionKind(k) === 'customer industry' ? ['customers', 'industries', 'solutions'] : signalTopic(k) ? ['news', 'partners', 'investors'] : []))];
    const options = { pages, maxPages: Math.min(3, pages.length), budgetMs: sb, datedEvidence };
    const cs = await Promise.all(doms.map(d => /\./.test(d) ? (0, lookup_ts_1.companyLookup)(undefined, d, options) : (0, lookup_ts_1.companyLookupOrGuess)(d, undefined, options, ctx)));
    const blocks = [];
    const ranked = [];
    for (const c of cs) {
        const label = (0, lookup_ts_1.e)(c.name || c.domain || c.query || 'account');
        if (c.refused) {
            blocks.push(`**${label}:** not looked up: ${(0, lookup_ts_1.e)(c.refused)}.`);
            continue;
        }
        if (c.ambiguous?.length) {
            blocks.push(`**${label}:** not scored: ${c.ambiguous.length > 1 ? `${c.ambiguous.length} companies answer` : 'another company also answers'} to this name (${c.ambiguous.slice(0, 3).map(x => `${(0, lookup_ts_1.e)(x.label)}${x.website && (0, exports.hostOnly)(x.website) ? ` (${(0, exports.hostOnly)(x.website)})` : ''}`).join('; ')}). Give its website domain in test_accounts.`);
            continue;
        }
        if (!c.domain && !c.facts.length) {
            blocks.push(`**${label}:** not scored: no company record could be tied to this name${c.guessRefused ? ` (${(0, lookup_ts_1.e)(c.guessRefused.domain)} was not assumed: ${(0, lookup_ts_1.e)(c.guessRefused.why)})` : ''}. Give its website domain in test_accounts.`);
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
        const rows = cells.map(x => `| ${(0, lookup_ts_1.e)(x.criterion)} | ${x.weight} | ${x.missing ? `MISSING: ${(0, lookup_ts_1.e)(x.missing)}` : cellEvidence(x)} | ${x.missing ? 'left out' : x.matched ? `${x.points} (matches "${(0, lookup_ts_1.e)(x.matched)}")` : '0 (no value you listed matches this fact; check)'} | Rule: ${(0, lookup_ts_1.e)(x.rule || '')} |`);
        const verdict = !max ? `**No score:** none of the ${cells.length} criteria has a public fact, so ${label} cannot be scored from public data. Score it from discovery.`
            : cover < 0.6 ? `**Partial score: ${got} of ${max}** on the ${filled.length} of ${cells.length} criteria with a public fact (${Math.round(cover * 100)}% of the weight). No tier: facts cover less than 60% of the weight, and MISSING is not 0.`
                : `**Score: ${got} of ${max} (${pct}%), tier ${tier}**, on the ${filled.length} of ${cells.length} criteria with a public fact (${Math.round(cover * 100)}% of the weight)${filled.length < cells.length ? '; the rest are MISSING and left out, not scored 0' : ''}.`;
        if (max)
            ranked.push({ label, pct, got, max, tier, cover });
        blocks.push(`**${label}**\n\n| Criterion | Weight | Public fact | Points | Rule |\n|---|---|---|---|---|\n${rows.join('\n')}\n\n${verdict}`);
    }
    const order = ranked.length > 1 ? `\n**Ranking from public facts:** ${ranked.sort((x, y) => y.got / y.max - x.got / x.max || y.cover - x.cover).map((r, i) => `${i + 1}. ${r.label} (${r.got} of ${r.max}, ${r.pct}%, ${r.tier === 'no tier' ? 'no tier' : `tier ${r.tier}`}; facts cover ${Math.round(r.cover * 100)}% of the weight)`).join('; ')}. Ranked by fit on known criteria; coverage breaks equal scores. A partial fit still needs discovery on the unknown criteria before qualification.\n` : '';
    const expansions = [...new Set(crit.filter(k => /region|countr|geo|location|headquarter|footprint|\bhq\b/i.test(k.criterion || '')).flatMap(k => k.values || []).filter(v => locationQs(v).length))];
    const expanded = expansions.length ? `\n**Region expansion used:** ${expansions.map(v => `${(0, lookup_ts_1.e)(v)}: ${(0, lookup_ts_1.e)((0, exports.locationCountries)(v).join(', '))}`).join('; ')}.\n` : '';
    const text = `${head('Your model applied to real companies', cs)}\nWeights are the example weights by importance (critical 25, important 15, nice to have 10), not calculated from your data. Each matching value scores the points shown for it in the scoring matrix below; a criterion with no public fact is left out, not scored 0.\n${expanded}\n${blocks.join('\n\n')}\n${order}`;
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
    // Round 8 (red team round 5, R12: 4 accounts took 15.5 s): with 3 or more accounts each lookup has 4.5 seconds, not 6.
    const cs = await Promise.all(withDomain.map(x => (0, lookup_ts_1.companyLookup)(str(x.name), x.domain, { pages: ['news'], maxPages: 1, budgetMs: withDomain.length >= 3 ? 4500 : 6000 })));
    const from = (0, lookup_ts_1.windowStart)(), to = today();
    const rowsData = cs.map((c, i) => {
        const label = (0, lookup_ts_1.e)(withDomain[i].name || c.name || c.domain);
        const fit = typeof withDomain[i].fit_score === 'number' ? withDomain[i].fit_score : undefined;
        if (c.refused && !c.facts.length)
            return { label, pts: 0, fit, prio: -1, latest: '', top: undefined, cells: `not looked up: ${(0, lookup_ts_1.e)(c.refused)}`, routine: '', older: 'MISSING' };
        const tr = triggersOf(c);
        const scored = tr.filter(t => t.points > 0), routine = tr.filter(t => t.points === 0);
        const pts = Math.min(40, scored.reduce((s, t) => s + t.points, 0));
        const news = c.pages.find(p => p.kind === 'news');
        // Round 6: the page is named by its address (blog, press page or newsroom), and when it lists many items but dates were read
        // for few of them, the line says the dates could not be read instead of "before the window".
        const nl = news ? (0, lookup_ts_1.newsLabel)(news.url) : 'newsroom';
        const unread = news && (news.items || 0) >= 6 && news.dates.length < (news.items || 0) / 2 && !news.dates.some(inWindow);
        const older = [...(news && unread ? [`${nl}: lists ${news.items} items, but a full date could be read for only ${news.dates.length}; could not read whether any is inside the window [page](${(0, lookup_ts_1.safeUrl)(news.url)})`]
                : news && news.dates.length && !news.dates.some(inWindow) ? [`${nl}: latest full date ${(0, lookup_ts_1.e)(news.dates[0])}, before the window [page](${(0, lookup_ts_1.safeUrl)(news.url)})`] : []),
            ...(0, lookup_ts_1.olderNews)(c).map(f => `older dated fact (${(0, lookup_ts_1.newsDate)(f)}): ${(0, lookup_ts_1.e)(f.value)} [source](${(0, lookup_ts_1.safeUrl)(f.url)})`),
            ...c.facts.filter(f => ['latest annual report', 'listing (SEC EDGAR)', 'listing status', 'open roles', 'GitHub organisation'].includes(f.field)).map(f => `${(0, lookup_ts_1.e)(f.field)}: ${(0, lookup_ts_1.e)(f.value)} [source](${(0, lookup_ts_1.safeUrl)(f.url)})`)];
        return { label, pts, fit, prio: fit !== undefined ? fit + pts : pts, latest: scored.map(t => t.date).sort().reverse()[0] || '', top: scored.sort((x, y) => y.points - x.points || y.date.localeCompare(x.date))[0],
            cells: scored.length ? scored.slice(0, 5).map(t => `+${t.points} ${(0, lookup_ts_1.e)(t.kind)}: ${(0, lookup_ts_1.e)(t.text)} [${(0, lookup_ts_1.e)(t.source)}](${(0, lookup_ts_1.safeUrl)(t.url)})`).join('<br>') : 'none in the window',
            routine: routine.length ? routine.slice(0, 4).map(t => `${(0, lookup_ts_1.e)(t.text)}`).join('<br>') : 'none', older: older.length ? older.join('<br>') : 'MISSING' };
    });
    // Typed fit first: an account with your fit_score is ranked on fit + trigger points; one without it is ranked after, on trigger points alone.
    const sorted = [...rowsData].sort((x, y) => Number(y.fit !== undefined) - Number(x.fit !== undefined) || y.prio - x.prio || y.latest.localeCompare(x.latest));
    const rankable = sorted.filter(r => r.prio >= 0 && (r.pts > 0 || r.fit !== undefined));
    const rows = sorted.map(r => `| ${rankable.includes(r) ? rankable.indexOf(r) + 1 : 'not ranked'} | ${r.label} | ${r.fit !== undefined ? r.fit : 'not typed'} | ${r.cells} | ${r.prio >= 0 && rankable.includes(r) ? (r.fit !== undefined ? `${r.fit} + ${r.pts} = **${r.prio}**` : `**${r.pts}** (triggers only)`) : 'none'} | ${r.routine} | ${r.older} |`);
    const lead = rankable[0];
    const why = !rankable.length ? `\n**No ranking:** no account has a scored trigger from ${from} to ${to}, and no fit_score was typed, so the public facts cannot order these accounts.\n`
        : `\n**How this is ranked:** priority = your fit_score + trigger points (capped at 40). Points by trigger kind: funding 20; acquisition, merger, offering or deregistration 15; leadership change (8-K Item 5.02 with a chief officer or president role in the filing text), material agreement (Item 1.01), exit costs (Item 2.05), late filing notice, expansion or breach 10; 10 or more roles opened in 30 days 15, 3 to 9 roles 8; partnership or launch 5; a news or press page counts only with a publication date on the page itself; a sitemap change date alone scores 0. Governance-only Item 5.02 scores 0; Item 2.02 takes results precedence. Routine filings (10-Q, 10-K, 20-F, undescribed 6-K, 8-K with only Items 2.02, 7.01, 8.01 or 9.01) score 0. Accounts without a typed fit_score come after the typed ones.\n\n**Start with ${lead.label}**: ${lead.fit !== undefined ? `fit ${lead.fit} + ` : ''}${lead.pts} trigger points.${lead.top ? ` ${nextStep(lead.top)}` : ''}\n`;
    const text = `${head('Accounts ranked from public signals', cs)}\n| Rank | Account | Your fit_score | Scored triggers from ${from} to ${to} | Priority | Other dated items (0 points) | Older dated facts |\n|---|---|---|---|---|---|---|\n${rows.join('\n')}\n${why}${rowsData.some(r => /\+10 late filing notice/.test(r.cells)) ? `\n**What a late filing notice means:** ${LATE_NOTE}. It scores 10 because it marks a busy finance calendar, not because the account is in trouble.\n` : ''}`;
    return result(T, text, cs);
}
// Round 7 (red team round 4, I08: a late filing notice was ranked first with no line on what it signals).
const LATE_NOTE = 'a late filing notice (SEC Form 12b-25, filed as NT 10-K, NT 10-Q or NT 20-F) tells the SEC a periodic report will miss its deadline; companies file it for reasons from audit timing to an accounting review, so it signals finance and audit work in progress and a likely delay in approvals, not distress on its own';
const KIND_POINTS = { funding: 20, acquisition: 15, deregistration: 15, 'securities offering': 15, 'leadership change': 10, 'material agreement': 10, layoffs: 10, 'late filing notice': 10, expansion: 10, 'outage or breach': 10, partnership: 5, 'product launch': 5, regulation: 5 };
function triggersOf(c) {
    const from = (0, lookup_ts_1.windowStart)(), to = today();
    const out = [];
    for (const n of (0, lookup_ts_1.uniqueNews)(c.news)) {
        if ((0, lookup_ts_1.namesPerson)(n.value) || (0, lookup_ts_1.namesPersonUrl)(n.url))
            continue;
        const date = (0, lookup_ts_1.newsDate)(n);
        if (date && (date < from || date > to))
            continue;
        const kind = n.source === 'SEC EDGAR' || n.field === 'hiring' ? n.field : (0, lookup_ts_1.triggerOf)(n.value);
        let points = KIND_POINTS[kind] ?? 0;
        if (n.field === 'hiring')
            points = c.hiring && c.hiring.recent30 >= 10 ? 15 : 8;
        // Round 5: a sitemap lastmod alone is not a publication date, so it scores 0 (a page with its own date is "Company page").
        if (n.source === 'Company sitemap' || !/^\d{4}-\d{2}-\d{2}$/.test(date))
            points = 0;
        out.push({ kind: kind === 'news' ? 'company post' : ['filing', 'results', 'foreign issuer report'].includes(kind) ? 'routine' : kind, text: n.value, date, points, source: n.source, url: n.url });
    }
    return out;
}
// One next step from the top trigger, worded from its kind and its own text only.
function nextStep(t) {
    if (t.kind === 'hiring')
        return `Its job board shows ${(0, lookup_ts_1.e)(t.text.replace(/, newest \d{4}-\d{2}-\d{2}/, ''))}: reach the leader of the team that is hiring while the new roles are being filled.`;
    if (t.kind === 'funding')
        return `Its own post reads "${(0, lookup_ts_1.e)(t.text.replace(/^"|" \(.*$/g, ''))}": contact the budget owner while the plans for the new money are set.`;
    if (t.kind === 'leadership change')
        return 'The Item 5.02 filing names a chief officer or president role: verify the change before you map budget authority.';
    if (t.kind === 'acquisition')
        return 'Check which business the acquisition or merger filing covers before the first call.';
    return `Read it first: ${(0, lookup_ts_1.e)(t.text)}.`;
}
// ------------------------------------------------------------------------------------------ lookalike_signal_generator
// Round 3: lookalikes come from one Wikidata query on the customer's industries (up to 3) in its country, and worldwide when the
// country gives too few; with no industry on Wikidata, the industries you typed are matched to Wikidata items first. The query
// has 3.5 seconds; a miss prints MISSING with the reason, never a silent gap.
async function sparqlRows(q, ms) {
    const hit = sparqlCache.get(q);
    if (hit && Date.now() - hit.at < 1_800_000)
        return hit.v;
    const v = await sparqlOnce(q, ms);
    if (v.ok) {
        sparqlCache.set(q, { at: Date.now(), v });
        if (sparqlCache.size > 100)
            sparqlCache.delete(sparqlCache.keys().next().value);
    }
    return v;
}
async function sparqlOnce(q, ms) {
    const got = await (0, lookup_ts_1.getText)(`https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(q)}`, { timeoutMs: ms, headers: { Accept: 'application/sparql-results+json' } });
    if (!got.ok)
        return { rows: [], ok: false, why: got.error || `HTTP ${got.status}` };
    try {
        const seen = new Set();
        const rows = (JSON.parse(got.text).results.bindings || []).map((b) => ({ label: String(b.itemLabel?.value || ''), site: String(b.site?.value || ''), id: String(b.item?.value || '').split('/').pop() || '', n: Number(b.n?.value || 1), desc: String(b.desc?.value || '') }))
            .filter((r) => r.label && !/^Q\d+$/.test(r.label) && !(0, lookup_ts_1.namesPerson)(r.label) && !seen.has(r.label) && seen.add(r.label));
        return { rows, ok: true, why: '' };
    }
    catch {
        return { rows: [], ok: false, why: 'unreadable answer' };
    }
}
// Round 4: companies that share the most of the customer's industries come first; dissolved or replaced companies are left out.
const countryFilter = (country) => { const cs = (Array.isArray(country) ? country : country ? [country] : []).filter(Boolean); return cs.length === 1 ? `?item wdt:P17 wd:${cs[0]}.` : cs.length ? `VALUES ?ctry { ${cs.map(q => `wd:${q}`).join(' ')} } ?item wdt:P17 ?ctry.` : ''; };
// Round 7: several typed countries at once, and the English description of each candidate (to check its own industry and nationality).
const lookQuery = (inds, self, country) => `SELECT ?item ?itemLabel (SAMPLE(?s) AS ?site) (SAMPLE(?d) AS ?desc) (COUNT(DISTINCT ?ind) AS ?n) WHERE { VALUES ?ind { ${inds.map(i => `wd:${i}`).join(' ')} } ?item wdt:P452 ?ind; wdt:P856 ?s. ${countryFilter(country)} OPTIONAL { ?item schema:description ?d. FILTER(LANG(?d) = "en") } ${self ? `FILTER(?item != wd:${self})` : ''} FILTER NOT EXISTS { ?item wdt:P576 ?end } FILTER NOT EXISTS { ?item wdt:P1366 ?next } FILTER NOT EXISTS { VALUES ?no { wd:Q7397 wd:Q341 wd:Q1130645 wd:Q48204 wd:Q163740 } ?item wdt:P31 ?no } ?item rdfs:label ?itemLabel. FILTER(LANG(?itemLabel) = "en") } GROUP BY ?item ?itemLabel ORDER BY DESC(?n) LIMIT 30`;
exports.lookQuery = lookQuery;
const GENERIC_IND = new Set(['Q880371', 'Q11661', 'Q837171', 'Q11016', 'Q75', 'Q21198', 'Q43015']);
// Round 6: broad industry words, typed or on Wikidata, that alone do not make two companies lookalikes.
const GENERIC_WORD = /^(fin ?tech|financial technology|financial services?|finance|software|software industry|computer software|enterprise software|technology|tech|information technology|it|internet|e-?commerce|saas|b2b saas|cloud computing|cloud|banking|mobile payment industry|payments?)$/i;
const sparqlCache = new Map();
const COUNTRY_Q = { india: 'Q668', 'united states': 'Q30', usa: 'Q30', us: 'Q30', 'united kingdom': 'Q145', uk: 'Q145', 'saudi arabia': 'Q851', ksa: 'Q851', 'united arab emirates': 'Q878', uae: 'Q878', singapore: 'Q334', indonesia: 'Q252', nigeria: 'Q1033', kenya: 'Q114', 'south africa': 'Q258', egypt: 'Q79', germany: 'Q183', france: 'Q142', australia: 'Q408', canada: 'Q16', brazil: 'Q155', japan: 'Q17', netherlands: 'Q55', sweden: 'Q34', israel: 'Q801', spain: 'Q29', italy: 'Q38', mexico: 'Q96', malaysia: 'Q833', philippines: 'Q928', vietnam: 'Q881', ireland: 'Q27', switzerland: 'Q39', poland: 'Q36', turkey: 'Q43', qatar: 'Q846', norway: 'Q20', denmark: 'Q35', finland: 'Q33', belgium: 'Q31', austria: 'Q40', portugal: 'Q45', 'new zealand': 'Q664', 'south korea': 'Q884', estonia: 'Q191', 'great britain': 'Q145', britain: 'Q145', england: 'Q145', 'united states of america': 'Q30' };
// Round 7: region words typed as a location stand for these countries.
const EU_Q = ['Q183', 'Q142', 'Q55', 'Q29999', 'Q34', 'Q29', 'Q38', 'Q27', 'Q36', 'Q31', 'Q40', 'Q45', 'Q35', 'Q33', 'Q191', 'Q32', 'Q213', 'Q218', 'Q28', 'Q211', 'Q37', 'Q41', 'Q224', 'Q214', 'Q215', 'Q219', 'Q229', 'Q233'];
// Round 8 (red team round 5: "Western Europe", "Africa" and "Europe" found nothing): region words for lookalike locations.
const WEST_EU_Q = ['Q145', 'Q27', 'Q142', 'Q183', 'Q55', 'Q29999', 'Q31', 'Q32', 'Q39', 'Q40', 'Q29', 'Q45', 'Q38'];
const AFRICA_NAMES = { Nigeria: 'Q1033', Kenya: 'Q114', 'South Africa': 'Q258', Egypt: 'Q79', Ghana: 'Q117', Rwanda: 'Q1037', Morocco: 'Q1028', Ethiopia: 'Q115', Tanzania: 'Q924', Uganda: 'Q1036', Senegal: 'Q1041', "Côte d’Ivoire": 'Q1008', Algeria: 'Q262', Tunisia: 'Q948', Angola: 'Q916', Benin: 'Q962', Botswana: 'Q963', 'Burkina Faso': 'Q965', Burundi: 'Q967', 'Cabo Verde': 'Q1011', Cameroon: 'Q1009', 'Central African Republic': 'Q929', Chad: 'Q657', Comoros: 'Q970', 'Republic of the Congo': 'Q971', 'Democratic Republic of the Congo': 'Q974', Djibouti: 'Q977', 'Equatorial Guinea': 'Q983', Eritrea: 'Q986', Eswatini: 'Q1050', Gabon: 'Q1000', Gambia: 'Q1005', Guinea: 'Q1006', 'Guinea-Bissau': 'Q1007', Lesotho: 'Q1013', Liberia: 'Q1014', Libya: 'Q1016', Madagascar: 'Q1019', Malawi: 'Q1020', Mali: 'Q912', Mauritania: 'Q1025', Mauritius: 'Q1027', Mozambique: 'Q1029', Namibia: 'Q1030', Niger: 'Q1032', 'São Tomé and Príncipe': 'Q1039', Seychelles: 'Q1042', 'Sierra Leone': 'Q1044', Somalia: 'Q1045', 'South Sudan': 'Q958', Sudan: 'Q1049', Togo: 'Q945', Zambia: 'Q953', Zimbabwe: 'Q954' };
const AFRICA_Q = Object.values(AFRICA_NAMES);
const NORTH_AFRICA_Q = ['Q79', 'Q1028', 'Q262', 'Q948', 'Q1016', 'Q1049'];
const SEA_Q = ['Q334', 'Q252', 'Q833', 'Q928', 'Q881', 'Q869', 'Q921', 'Q424', 'Q819', 'Q836', 'Q574'];
const LATAM_Q = ['Q155', 'Q96', 'Q414', 'Q298', 'Q739', 'Q419', 'Q77'];
const APAC_Q = ['Q668', 'Q334', 'Q17', 'Q408', 'Q252', 'Q833', 'Q928', 'Q881', 'Q869', 'Q884', 'Q664', 'Q8646', 'Q148'];
const ME_Q = ['Q878', 'Q851', 'Q846', 'Q817', 'Q398', 'Q842', 'Q801', 'Q810', 'Q79', 'Q822', 'Q858', 'Q796', 'Q794', 'Q805', 'Q43', 'Q219060'];
const EAST_EU_Q = ['Q36', 'Q213', 'Q218', 'Q28', 'Q219', 'Q214', 'Q212', 'Q191', 'Q211', 'Q37', 'Q224', 'Q403'];
const REGION_Q = { europe: ['Q145', 'Q39', 'Q20', ...EU_Q], emea: ['Q145', 'Q39', 'Q20', ...EU_Q, ...ME_Q, ...AFRICA_Q], 'europe middle east and africa': ['Q145', 'Q39', 'Q20', ...EU_Q, ...ME_Q, ...AFRICA_Q], eu: EU_Q, 'european union': EU_Q, 'western europe': WEST_EU_Q, 'eastern europe': EAST_EU_Q, 'central europe': ['Q183', 'Q40', 'Q39', 'Q36', 'Q213', 'Q28', 'Q214', 'Q215'], 'central and eastern europe': EAST_EU_Q, cee: EAST_EU_Q, nordics: ['Q34', 'Q20', 'Q35', 'Q33', 'Q189'], nordic: ['Q34', 'Q20', 'Q35', 'Q33', 'Q189'], scandinavia: ['Q34', 'Q20', 'Q35'], 'north america': ['Q30', 'Q16'], americas: ['Q30', 'Q16', ...LATAM_Q], dach: ['Q183', 'Q40', 'Q39'], benelux: ['Q31', 'Q55', 'Q29999', 'Q32'], 'uk and ireland': ['Q145', 'Q27'], 'uk ireland': ['Q145', 'Q27'], 'southeast asia': ['Q334', 'Q252', 'Q833', 'Q928', 'Q881', 'Q869'], sea: ['Q334', 'Q252', 'Q833', 'Q928', 'Q881', 'Q869'], asean: ['Q334', 'Q252', 'Q833', 'Q928', 'Q881', 'Q869'], gcc: ['Q878', 'Q851', 'Q846', 'Q817', 'Q398', 'Q842'], 'middle east': ME_Q, mena: [...ME_Q, 'Q1028', 'Q262', 'Q948'], africa: AFRICA_Q, 'sub saharan africa': AFRICA_Q.filter(q => !['Q79', 'Q1028', 'Q262', 'Q948'].includes(q)), 'east africa': ['Q114', 'Q924', 'Q1036', 'Q1037', 'Q115'], 'west africa': ['Q1033', 'Q117', 'Q1041', 'Q1008'], 'north africa': ['Q79', 'Q1028', 'Q262', 'Q948'], 'latin america': LATAM_Q, latam: LATAM_Q, 'south america': LATAM_Q.filter(q => q !== 'Q96'), apac: APAC_Q, 'asia pacific': APAC_Q, asia: APAC_Q.filter(q => !['Q408', 'Q664'].includes(q)), anz: ['Q408', 'Q664'] };
// A typed location that is not exactly a country or region word ("across Western Europe", "UK & Ireland") is read by the
// country and region words it contains, longest first, as whole words.
const MORE_COUNTRIES = { Iceland: 'Q189', Luxembourg: 'Q32', Czechia: 'Q213', Romania: 'Q218', Hungary: 'Q28', Latvia: 'Q211', Lithuania: 'Q37', Greece: 'Q41', Croatia: 'Q224', Slovakia: 'Q214', Slovenia: 'Q215', Bulgaria: 'Q219', Cyprus: 'Q229', Malta: 'Q233', Ukraine: 'Q212', Serbia: 'Q403', Albania: 'Q222', Montenegro: 'Q236', 'North Macedonia': 'Q221', 'Bosnia and Herzegovina': 'Q225', Moldova: 'Q217', Belarus: 'Q184', Russia: 'Q159', Andorra: 'Q228', Monaco: 'Q235', Liechtenstein: 'Q347', 'San Marino': 'Q238', 'Vatican City': 'Q237', Georgia: 'Q230', Armenia: 'Q399', Azerbaijan: 'Q227', 'Kingdom of the Netherlands': 'Q29999', Kuwait: 'Q817', Bahrain: 'Q398', Oman: 'Q842', Jordan: 'Q810', Lebanon: 'Q822', Syria: 'Q858', Iraq: 'Q796', Iran: 'Q794', Yemen: 'Q805', Palestine: 'Q219060', Thailand: 'Q869', Brunei: 'Q921', Cambodia: 'Q424', Laos: 'Q819', Myanmar: 'Q836', 'Timor-Leste': 'Q574', Argentina: 'Q414', Chile: 'Q298', Colombia: 'Q739', Peru: 'Q419', Uruguay: 'Q77', China: 'Q148', 'Hong Kong': 'Q8646' };
const locationKey = (s) => s.toLowerCase().replace(/u\.s\.(?:a\.)?/g, 'us').replace(/u\.k\./g, 'uk').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' and ').replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim();
for (const [name, q] of Object.entries({ ...AFRICA_NAMES, ...MORE_COUNTRIES }))
    COUNTRY_Q[locationKey(name)] = q;
const COUNTRY_LABELS = new Map();
for (const [name, q] of Object.entries(COUNTRY_Q))
    if (!COUNTRY_LABELS.has(q))
        COUNTRY_LABELS.set(q, name.replace(/\b[a-z]/g, x => x.toUpperCase()));
for (const [name, q] of Object.entries({ ...AFRICA_NAMES, ...MORE_COUNTRIES }))
    COUNTRY_LABELS.set(q, name);
const EUROPE_Q = [...new Set([...REGION_Q.europe, ...EAST_EU_Q, 'Q189', 'Q222', 'Q236', 'Q221', 'Q225', 'Q217', 'Q184', 'Q159', 'Q228', 'Q235', 'Q347', 'Q238', 'Q237', 'Q230', 'Q399', 'Q227', 'Q43'])];
Object.assign(REGION_Q, { europe: EUROPE_Q, emea: [...new Set([...EUROPE_Q, ...ME_Q, ...AFRICA_Q])], 'europe middle east and africa': [...new Set([...EUROPE_Q, ...ME_Q, ...AFRICA_Q])], 'north africa': NORTH_AFRICA_Q, 'sub saharan africa': AFRICA_Q.filter(q => !NORTH_AFRICA_Q.includes(q)), mena: [...new Set([...ME_Q, ...NORTH_AFRICA_Q])], 'southeast asia': SEA_Q, 'south east asia': SEA_Q, sea: SEA_Q, asean: SEA_Q });
const LOC_KEYS = [...Object.keys(REGION_Q), ...Object.keys(COUNTRY_Q)].sort((x, y) => y.length - x.length);
function locationQs(l) {
    const k = locationKey(l);
    if (COUNTRY_Q[k])
        return [COUNTRY_Q[k]];
    if (REGION_Q[k])
        return [...new Set(REGION_Q[k])];
    let rest = ` ${k} `;
    const out = [];
    for (const key of LOC_KEYS)
        if (rest.includes(` ${key} `)) {
            out.push(...(REGION_Q[key] || [COUNTRY_Q[key]]));
            rest = rest.replace(` ${key} `, ' ');
        }
    return [...new Set(out)];
}
const locationCountries = (l) => locationQs(l).map(q => COUNTRY_LABELS.get(q) || q);
exports.locationCountries = locationCountries;
function locationMatches(wanted, actual) {
    const target = locationQs(wanted), have = locationQs(actual);
    return !!have.length && have.every(q => target.includes(q) || q === 'Q29999' && target.includes('Q55') || q === 'Q55' && target.includes('Q29999'));
}
// A nationality word in a Wikidata description, and the country it names.
const NATIONALITY = [[/\bamerican\b/i, 'Q30'], [/\b(british|english|scottish|welsh)\b/i, 'Q145'], [/\bgerman\b/i, 'Q183'], [/\bfrench\b/i, 'Q142'], [/\bswedish\b/i, 'Q34'], [/\bindian\b/i, 'Q668'], [/\bdutch\b/i, 'Q55'], [/\bcanadian\b/i, 'Q16'], [/\baustralian\b/i, 'Q408'], [/\birish\b/i, 'Q27'], [/\bspanish\b/i, 'Q29'], [/\bitalian\b/i, 'Q38'], [/\bisraeli\b/i, 'Q801'], [/\bjapanese\b/i, 'Q17'], [/\bchinese\b/i, 'Q148'], [/\bsingaporean\b/i, 'Q334'], [/\bbrazilian\b/i, 'Q155'], [/\bswiss\b/i, 'Q39'], [/\bpolish\b/i, 'Q36'], [/\bnorwegian\b/i, 'Q20'], [/\bdanish\b/i, 'Q35'], [/\bfinnish\b/i, 'Q33'], [/\bemirati\b/i, 'Q878'], [/\bsaudi\b/i, 'Q851'], [/\bnigerian\b/i, 'Q1033'], [/\bkenyan\b/i, 'Q114'], [/\bindonesian\b/i, 'Q252'], [/\bmexican\b/i, 'Q96'], [/\bbelgian\b/i, 'Q31'], [/\baustrian\b/i, 'Q40'], [/\bportuguese\b/i, 'Q45'], [/\bestonian\b/i, 'Q191'], [/\bkorean\b/i, 'Q884']];
// Round 6: label search is exact about punctuation ("buy now pay later" finds nothing, "buy now, pay later" finds the item), so a
// full text search is tried when it finds nothing; articles, books and disambiguation pages are never taken as an industry.
const BAD_DESC = /scientific article|disambiguation|exhibition|book|film|album|song|episode|journal|thesis|painting|family name|given name/i;
const wdSearch = async (t) => {
    const deadline = Date.now() + 3000;
    const s = await (0, lookup_ts_1.getText)(`https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(t)}&language=en&type=item&limit=5&format=json&origin=*`, { timeoutMs: 2000 });
    let ids = [];
    try {
        ids = (JSON.parse(s.text).search || []).filter((x) => !BAD_DESC.test(String(x.description || ''))).map((x) => String(x.id)).slice(0, 2);
    }
    catch { /* none */ }
    if (ids.length)
        return ids;
    if (Date.now() >= deadline)
        return [];
    const s2 = await (0, lookup_ts_1.getText)(`https://www.wikidata.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(t)}&srlimit=3&format=json&origin=*`, { timeoutMs: Math.min(2000, deadline - Date.now()) });
    try {
        return (JSON.parse(s2.text).query?.search || []).filter((x) => !BAD_DESC.test(String(x.snippet || ''))).map((x) => String(x.title)).filter((x) => /^Q\d+$/.test(x)).slice(0, 1);
    }
    catch {
        return [];
    }
};
async function lookalike(a) {
    const T = 'lookalike_signal_generator';
    const t0 = Date.now(); // Round 6: one deadline for the whole lookalike (R5 took 9.18 s on the draft, too close to the 10 s limit).
    const deadline = t0 + 7500;
    const name = str(a.best_customer_name), domain = str(a.best_customer_domain);
    if (!name && !domain)
        return { text: '## Which customer is your best one?\n\nThis tool finds real lookalike companies from public facts about your best customer, looked up at call time. Call again with best_customer_domain (for example "klarna.com") or best_customer_name.\n', found: 0, companies: 0 };
    // The schema field is icp_firmographics (round 2 red team: the fallback read a field the schema does not have).
    const firmo = ((a.icp_firmographics || a.icp_profile) || {});
    const typedInd = (Array.isArray(firmo.industries) ? firmo.industries : []).map(String).filter(Boolean).slice(0, 3);
    // Round 8: locations may also arrive as regions, countries or geographies.
    const locRaw = [firmo.locations, firmo.regions, firmo.countries, firmo.geographies, firmo.geography].flatMap(x => Array.isArray(x) ? x : typeof x === 'string' ? [x] : []);
    const typedLoc = [...new Set(locRaw.map(String).map(x => x.trim()).filter(Boolean))].slice(0, 8);
    const want = Math.max(1, Math.min(20, typeof a.count === 'number' ? Math.round(a.count) : 10));
    // The typed industries are matched to Wikidata items while the customer is looked up (both in parallel, to keep inside the time limit).
    // Round 6 (red team round 3, I02 I07 I09): a broad industry (fintech, software) alone is too wide to find lookalikes.
    const typedSpecific = typedInd.filter(t => !GENERIC_WORD.test(t.trim()));
    const typedIdsP = Promise.all((typedSpecific.length ? typedSpecific : typedInd).map(wdSearch)).then(xs => [...new Set(xs.flat())].slice(0, 4));
    // Wikidata first (fast), then the homepage read and the lookalike query run at the same time, to stay inside the time limit.
    const c = await (0, lookup_ts_1.companyLookupOrGuess)(name, domain, { site: false, edgar: true, gleif: false, signals: false, budgetMs: 3000 }, typedInd.join(' '));
    const title = `Lookalike signals from ${(0, lookup_ts_1.e)(c.name || name || c.domain)}`;
    const stop = stopped(T, title, c);
    if (stop)
        return stop;
    c.sources = c.sources.filter(s => s.source !== 'Company website');
    const siteP = c.domain ? (0, lookalike_evidence_ts_1.withinBudget)((0, lookup_ts_1.website)(c.domain, ['customers'], c, 1), Math.min(3500, deadline - Date.now()), '') : Promise.resolve('');
    const lines = [];
    const w = c.wikidata;
    const at = new Date().toISOString();
    // A broad industry (software, IT, financial services) is dropped when a narrower one is given, so lookalikes share the narrow one.
    const wdIds = (w?.industryIds || []);
    const wdNames = (w?.industries || []);
    const isGenericAt = (i) => GENERIC_IND.has(wdIds[i]) || GENERIC_WORD.test(String(wdNames[i] || '').trim());
    const narrowIx = wdIds.map((_q, i) => i).filter(i => !isGenericAt(i));
    // Round 6 (red team round 3): the industries the seller typed come first; the customer's own Wikidata industry is used only when
    // none were typed or none of them matched; the homepage reading is used only when nothing was typed at all.
    let inds = [], basis = '', broadOnly = false;
    if (typedInd.length) {
        inds = await typedIdsP;
        broadOnly = !typedSpecific.length;
        basis = inds.length ? `the industries you typed (${typedInd.join(', ')}), matched to Wikidata items` : '';
    }
    if (!inds.length && wdIds.length) {
        const ix = (narrowIx.length ? narrowIx : wdIds.map((_q, i) => i)).slice(0, 3);
        inds = ix.map(i => wdIds[i]);
        broadOnly = !narrowIx.length;
        basis = `its Wikidata industry (${ix.map(i => wdNames[i]).filter(Boolean).join(', ')})`;
    }
    let homeFam = [], homeWords = '';
    const readHome = async () => { await siteP; const home = c.pages.find(p => p.kind === 'home'); homeWords = home ? [home.title, home.description].filter(Boolean).join('. ') : ''; homeFam = homeWords ? [...families(homeWords)] : []; };
    // Round 8 (red team round 5, S9: Endava, "British IT Company", got FedEx and Korea Post from homepage words "logistics, ai"):
    // homepage industry words are used only where they agree with what Wikidata says the customer is (its description and
    // industry); words that disagree are dropped, and the answer says so.
    const custFam = families([fact(c, 'description')?.value || '', wdNames.join(' ')].join(' '));
    let homeDropped = [];
    if (!inds.length && !typedInd.length) {
        await readHome();
        if (custFam.size && homeFam.length) {
            homeDropped = homeFam.filter(f => !custFam.has(f));
            homeFam = homeFam.filter(f => custFam.has(f));
        }
        if (homeFam.length) {
            inds = [...new Set((await Promise.all(homeFam.slice(0, 2).map(wdSearch))).flat())].slice(0, 4);
            basis = inds.length ? `the industry its own homepage names (${homeFam.slice(0, 2).join(', ')}), matched to Wikidata items` : '';
        }
    }
    // A broad industry alone needs at least 2 shared industries; with a single broad one there is nothing specific to match on.
    const tooBroad = broadOnly && inds.length < 2;
    if (tooBroad)
        inds = [];
    // Round 6: a typed location wins over the customer's own country, and then only companies in that country are listed.
    // Round 7 (red team round 4, R6 dropped Germany): every typed location is used, and a region word stands for its countries.
    const locQs = [...new Set(typedLoc.flatMap(locationQs))];
    const locKnown = typedLoc.filter(l => locationQs(l).length);
    const locUnknown = typedLoc.filter(l => !locationQs(l).length);
    if (locKnown.length)
        lines.push(`- **Location expansion used:** ${locKnown.map(l => `${(0, lookup_ts_1.e)(l)}: ${(0, lookup_ts_1.e)((0, exports.locationCountries)(l).join(', '))}`).join('; ')}.`);
    const locQ = locQs.length ? locQs : undefined;
    const country = locQ || w?.countryIds[0];
    const queryMs = Math.max(0, Math.min(3000, deadline - Date.now()));
    const queryP = inds.length ? Promise.all([country ? sparqlRows((0, exports.lookQuery)(inds, w?.id || '', country), queryMs) : Promise.resolve({ rows: [], ok: true, why: '' }), sparqlRows((0, exports.lookQuery)(inds, w?.id || ''), queryMs)]) : undefined;
    const peerP = siteP.then(() => typedLoc.length && !locQs.length
        ? { rows: [], dropped: ['Additional public evidence: required location could not be expanded to countries'] }
        : (0, lookalike_evidence_ts_1.evidencePeers)(c, deadline, locQs, locationQs));
    await readHome();
    if (w?.industries.length)
        lines.push(line(`Industry: **${(0, lookup_ts_1.e)(w.industries.join(', '))}**`, fact(c, 'industry')));
    if (w?.countries.length)
        lines.push(line(`Country: **${(0, lookup_ts_1.e)(w.countries.join(', '))}**`, fact(c, 'country')));
    if (w?.employees)
        lines.push(w.employeesDated ? line(`Size: **${(0, lookup_ts_1.e)(w.employees)}** employees; look for a similar size band`, fact(c, 'employees')) : line(`Size: MISSING (Wikidata has only ${(0, lookup_ts_1.e)(w.employees)}; not used)`, fact(c, 'employees')));
    const home = c.pages.find(p => p.kind === 'home');
    if (!w?.industries.length && homeFam.length && home)
        lines.push(line(`Its homepage describes it as "${(0, lookup_ts_1.e)(homeWords.slice(0, 160))}" (reads as ${(0, lookup_ts_1.e)(homeFam.join(', '))})`, pageRef(home)));
    if (c.tech.length)
        lines.push(line(`Technology seen on its homepage: **${(0, lookup_ts_1.e)(c.tech.map(t => t.value).join(', '))}**`, c.tech[0]));
    const filingSector = fact(c, 'SEC industry code');
    if (filingSector)
        lines.push(line(`Filings sector: **${(0, lookup_ts_1.e)(filingSector.value)}**`, filingSector));
    if (!lines.length)
        lines.push(MISSING_LINE('Firmographic and technology signals for this customer'));
    let looks = '', extra = 0;
    const listedDomains = new Set();
    if (tooBroad) {
        looks = `\n**Real lookalike companies:** MISSING (${typedSpecific.length ? `the industries you typed (${(0, lookup_ts_1.e)(typedSpecific.join(', '))}) match no Wikidata item, and ` : ''}the only industry to match on is a broad one (${(0, lookup_ts_1.e)(typedInd.length && !typedSpecific.length ? typedInd.join(', ') : wdNames.join(', '))}), and companies that share only that are not lookalikes. Type a narrower industry in icp_firmographics.industries, for example "buy now pay later" or "restaurant point of sale").\n`;
        c.sources.push({ source: 'Wikidata lookalike query', status: 'skipped', detail: 'only a broad industry to match on', at });
    }
    else if (!inds.length) {
        looks = `\n**Real lookalike companies:** MISSING (${w ? 'the customer has no industry on Wikidata' : 'the customer is not on Wikidata'}${typedInd.length ? ', and the industries you typed in icp_firmographics.industries match no Wikidata item' : ', no industries were typed in icp_firmographics.industries'}${homeFam.length ? '' : homeDropped.length ? `, and the industry words on its homepage (${(0, lookup_ts_1.e)(homeDropped.join(', '))}) do not agree with what Wikidata says it is (${(0, lookup_ts_1.e)(fact(c, 'description')?.value || wdNames.join(', '))}), so they were not used` : ', and its homepage names no industry'}).\n`;
        c.sources.push({ source: 'Wikidata lookalike query', status: 'skipped', detail: 'no industry to query', at });
    }
    else {
        const countryName = (locQ ? locKnown.join(', ') : undefined) || w?.countries[0];
        const [local, world] = await queryP;
        // A typed location is a requirement: only companies in that country. Otherwise the customer's country first, then worldwide.
        const useLocal = !!locQ || local.rows.length >= Math.min(3, want);
        const cand = (useLocal ? local.rows : [...local.rows, ...world.rows.filter(r => !local.rows.some(l => l.label === r.label))]).filter(r => !c.domain || !r.site.includes(c.domain)).filter(r => !broadOnly || r.n >= 2);
        // Round 7 (red team round 4, I02: an American credit bureau listed for the UK because Wikidata gives it a UK country): each
        // candidate's own Wikidata description is checked. A nationality outside the required countries, or a description that reads
        // as a different industry family from the one typed, drops it; the drops are counted and named, never silent.
        const reqQs = locQ || (useLocal && w?.countryIds[0] ? [w.countryIds[0]] : []);
        // Round 8: with nothing typed, a candidate's own description must agree with what the customer is (its Wikidata family, or
        // the homepage family that agreed with it).
        const wantFam = new Set(typedInd.length ? typedInd.flatMap(t => [...families(t)]) : [...custFam, ...homeFam]);
        const misfit = (r) => {
            const d = r.desc || '';
            const nat = NATIONALITY.find(([re]) => re.test(d));
            if (reqQs.length && nat && !reqQs.includes(nat[1]))
                return `its Wikidata description reads "${d.slice(0, 70)}", not a company of ${countryName}`;
            const fam = families(d);
            if (wantFam.size && fam.size && ![...fam].some(f => wantFam.has(f)))
                return `its Wikidata description reads "${d.slice(0, 70)}", a different industry from the one you typed`;
            return '';
        };
        const judged = cand.map(r => ({ r, why: misfit(r) }));
        const misfits = judged.filter(x => x.why);
        const pool = judged.filter(x => !x.why).map(x => x.r).slice(0, want + 5);
        const outside = locQ ? world.rows.filter(r => !local.rows.some(l => l.label === r.label) && (!c.domain || !r.site.includes(c.domain))).length : 0;
        const nearLine = misfits.length || outside || locUnknown.length ? `\nNear matches left out: ${[misfits.length ? `${misfits.length} that share the industry but do not fit (${misfits.slice(0, 3).map(x => `${(0, lookup_ts_1.e)(x.r.label)}: ${(0, lookup_ts_1.e)(x.why)}`).join('; ')})` : '', outside ? `${outside} that share ${(0, lookup_ts_1.e)(basis)} but are outside ${(0, lookup_ts_1.e)(String(countryName))}, the location you typed` : '', locUnknown.length ? `the location${locUnknown.length > 1 ? 's' : ''} ${(0, lookup_ts_1.e)(locUnknown.join(', '))} could not be matched to a country, so ${locUnknown.length > 1 ? 'they were' : 'it was'} not searched` : ''].filter(Boolean).join('; ')}.\n` : '';
        // Liveness: each website must answer on its own domain and not be parked or for sale (round 2: a parked domain was listed).
        // Checks that finish inside 2.8 seconds count; a site not checked in time is left out (never listed unchecked).
        const done = pool.map(() => undefined);
        // Round 6: the liveness wait is what is left of a 7.5 second deadline (at most 2.8 s, at least 1 s).
        const liveWait = Math.max(0, Math.min(2800, deadline - Date.now()));
        if (liveWait > 0)
            await (0, lookalike_evidence_ts_1.withinBudget)(Promise.all(pool.map(async (r, i) => { done[i] = await (0, signals_ts_1.liveSite)(r.site); })), liveWait, []);
        const checked = pool.map((r, i) => ({ r, live: done[i] || { ok: false, url: r.site, why: 'could not check within the time budget', unconfirmed: true } }));
        const rows = checked.filter(x => x.live.ok).slice(0, want);
        for (const row of rows) {
            try {
                listedDomains.add(new URL(row.live.url).hostname.replace(/^www\./, ''));
            }
            catch { /* invalid URLs are not listed */ }
        }
        // Round 6 (red team round 3, C0): a site that is not confirmed live is left out with the rest, not listed on a line of its own.
        const unconf = checked.filter(x => !x.live.ok && x.live.unconfirmed);
        const dropped = checked.filter(x => !x.live.ok).map(x => x.live.unconfirmed ? { ...x, live: { ...x.live, why: `${x.live.why}, so not confirmed live` } } : x);
        const excluded = [
            { label: 'could not check', rows: dropped.filter(x => x.live.unconfirmed) },
            { label: 'website not live', rows: dropped.filter(x => !x.live.unconfirmed) },
        ].filter(g => g.rows.length).map(g => `\nLeft out (${g.label}): ${g.rows.slice(0, 6).map(({ r, live }) => `${(0, lookup_ts_1.e)(r.label)} (${(0, lookup_ts_1.e)(live.why)})`).join('; ')}.\n`).join('');
        const unconfLine = nearLine;
        const ok = local.ok || world.ok;
        c.sources.push({ source: 'Wikidata lookalike query', status: ok ? (rows.length ? 'found' : 'not found') : 'unavailable', detail: ok ? `${pool.length === 1 ? "1 company" : `${pool.length} companies`} sharing ${basis}${useLocal ? ` in ${countryName}` : ' (worldwide)'}; ${rows.length} with a live website listed, ${dropped.length} left out${unconf.length ? ` (${unconf.length} not confirmed live)` : ''}` : `${world.why || local.why} within 5 seconds`, at });
        extra = rows.length;
        const nInd = inds.length;
        looks = rows.length ? `\n**Real lookalike companies** (${rows.length}${rows.length < want ? ` of the ${want} asked for` : ''}; sharing ${(0, lookup_ts_1.e)(basis)}${useLocal ? `, in ${(0, lookup_ts_1.e)(String(countryName))}` : ', worldwide'}; most shared industries first; each website checked live ${at.slice(0, 16).replace('T', ' ')} UTC):\n${rows.map(({ r, live }) => { let h = ''; try {
            h = new URL(live.url).hostname.replace(/^www\./, '');
        }
        catch { /* none */ } return `- ${(0, lookup_ts_1.e)(r.label)}: ${h && (0, lookup_ts_1.safeUrl)(live.url) ? `[${h}](${(0, lookup_ts_1.safeUrl)(live.url)})` : 'website not given'}; shares ${r.n} of ${nInd} industries ([Wikidata](https://www.wikidata.org/wiki/${r.id}))${live.why ? ` (${(0, lookup_ts_1.e)(live.why)})` : ''}`; }).join('\n')}\n${excluded}${unconfLine}`
            : `\n**Real lookalike companies:** MISSING (${ok ? (pool.length ? `the ${pool.length} candidates sharing ${(0, lookup_ts_1.e)(basis)} could not be listed after website checks: ${dropped.slice(0, 4).map(({ r, live }) => `${(0, lookup_ts_1.e)(r.label)} (${(0, lookup_ts_1.e)(live.why)})`).join('; ')}` : `Wikidata has no other company with ${(0, lookup_ts_1.e)(basis)}${useLocal ? ` in ${(0, lookup_ts_1.e)(String(countryName))}` : ''} that fits and has an official website`) : `the Wikidata query did not answer within 5 seconds (${(0, lookup_ts_1.e)(world.why || local.why)})`}).\n${excluded}${unconfLine}`;
    }
    const peers = await (0, lookalike_evidence_ts_1.withinBudget)(peerP, Math.max(0, deadline - Date.now()), { rows: [], dropped: ['Additional public evidence: could not check within the time budget'] });
    const compatible = peers.rows.filter(r => {
        if (!typedInd.length || typedInd.some(v => r.company.facts.filter(f => /industry|description/.test(f.field)).some(f => industrySupports(f.value, v) > 0)))
            return true;
        peers.dropped.push(`${(0, lookup_ts_1.e)(r.company.name || r.company.domain)}: the industry you typed was not verified`);
        return false;
    });
    const additional = compatible.filter(r => !listedDomains.has(r.company.domain)).slice(0, Math.max(0, want - extra));
    if (additional.length) {
        const peerText = `\n**${extra ? 'Additional lookalikes' : 'Real lookalike companies'} from corroborated public evidence** (${additional.length}; website checks completed at call time):\n${additional.map(r => `- ${(0, lookup_ts_1.e)(r.company.name || r.company.domain)}: [${(0, lookup_ts_1.e)(r.company.domain)}](${r.url}); ${r.reasons.join('; ')}`).join('\n')}\n`;
        looks = extra ? looks + peerText : peerText;
        extra += additional.length;
    }
    if (peers.dropped.length)
        looks += `\nAdditional candidates left out: ${peers.dropped.slice(0, 8).join('; ')}.\n`;
    const text = `${head(title, [c])}${assumedLine(c)}\n${lines.join('\n')}\n${looks}`;
    return result(T, text, [c], extra);
}
async function lookupSection(tool, args) {
    return (0, lookup_budget_ts_1.runWithinLookupBudget)(7500, () => lookupSectionWork(tool, args), () => ({ text: '## Lookup\n\nCould not check all public evidence within the 7.5 second time budget. Unchecked facts are not evidence of poor fit or an inactive website.\n', found: 0, companies: 1 }));
}
async function lookupSectionWork(tool, args) {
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
// Round 7 (red team round 4, fix 7): outside tables and code blocks a pipe needs no escape, so "\|" in a homepage quote or page
// title reads as " / "; an input label left with no value (an "**company**:" line after a refused host) is dropped.
function tidyProse(text) {
    let fence = false;
    return text.split('\n').filter(ln => {
        if (/^\s*```/.test(ln)) {
            fence = !fence;
            return true;
        }
        return fence || !/^\s*(?:[-*]\s+)?\*\*[a-z_]+\*\*\s*:\s*$/.test(ln);
    }).map((ln, i) => {
        if (i === 0)
            fence = false;
        if (/^\s*```/.test(ln)) {
            fence = !fence;
            return ln;
        }
        if (fence || /^\s*\|/.test(ln))
            return ln;
        return ln.replace(/\s*\\\|\s*/g, ' / ');
    }).join('\n');
}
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
    const attribution = tool === 'icp_scoring_model'
        ? '## Calculated scoring model\n\nWeights and points are calculated by the tool from preset rules applied to your criteria and values.'
        : '## Analysis derived from your typed inputs (not looked up)';
    return core ? `${attribution}\n\n${core.replace(/^## /gm, '### ')}\n` : '';
}
//# sourceMappingURL=lookup-tools.js.map