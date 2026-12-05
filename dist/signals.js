"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fundingStage = exports.teamOf = exports.TEAMS = void 0;
exports.placeCountry = placeCountry;
exports.placesAgree = placesAgree;
exports.isoDay = isoDay;
exports.boardHints = boardHints;
exports.postingText = postingText;
exports.jobBoards = jobBoards;
exports.parseFeed = parseFeed;
exports.latestFunding = latestFunding;
exports.fundingIsOld = fundingIsOld;
exports.observeFunding = observeFunding;
exports.sitemapEntries = sitemapEntries;
exports.siteActivity = siteActivity;
exports.githubOrg = githubOrg;
exports.registers = registers;
exports.liveSite = liveSite;
// Uniqueness round 4 (4 Dec 2026, ICP red team round 2: "most tasks are private companies with almost no free data"): keyless
// public sources that cover private companies. Every value is a dated company fact with its link; nothing is estimated.
// - Public job board APIs (Greenhouse, Lever, Ashby, Workable): open roles by team and location, and how many were first
//   published in the last 30 days. A board counts only when the company's own website links to it, or the board's own company
//   name (Greenhouse, Workable) or its postings (Lever, Ashby) name the company or its domain.
// - The company's own RSS or Atom feed and sitemap.xml (robots.txt respected): dated post titles and recently changed pages.
// - The GitHub organisation, only when its profile website is the company's domain or the company's site links to it.
// - Free keyless national registers (France: recherche-entreprises.api.gouv.fr; Norway: data.brreg.no), tied by the exact legal
//   name in that country or the legal name shown on the company's own homepage.
// Company facts only: job titles are counted by team, never tied to a person; text that names a person is dropped.
const lookup_ts_1 = require("./lookup.js");
const lookup_budget_ts_1 = require("./lookup-budget.js");
const evidence_gate_ts_1 = require("./evidence-gate.js");
const lookup_ts_2 = require("./lookup.js");
const escape_inputs_ts_1 = require("./escape-inputs.js");
const now = () => new Date().toISOString();
const today = () => new Date().toISOString().slice(0, 10);
const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
// Round 7: country words and main cities, to test whether a guessed board's roles are in the company's own country.
const COUNTRY_WORDS = {
    'United States': ['united states', 'usa', 'u.s.', 'us', 'new york', 'san francisco', 'seattle', 'austin', 'boston', 'chicago', 'los angeles', 'denver', 'atlanta', 'miami', 'washington'],
    'United Kingdom': ['united kingdom', 'uk', 'u.k.', 'london', 'manchester', 'edinburgh', 'england', 'scotland', 'bristol'],
    Germany: ['germany', 'deutschland', 'berlin', 'munich', 'münchen', 'hamburg', 'frankfurt', 'cologne', 'köln'],
    France: ['france', 'paris', 'lyon', 'marseille', 'toulouse', 'nantes'], Sweden: ['sweden', 'sverige', 'stockholm', 'gothenburg', 'göteborg', 'malmö'],
    India: ['india', 'bengaluru', 'bangalore', 'mumbai', 'delhi', 'new delhi', 'hyderabad', 'pune', 'chennai', 'gurgaon', 'gurugram', 'noida'],
    Netherlands: ['netherlands', 'amsterdam', 'rotterdam', 'utrecht'], Canada: ['canada', 'toronto', 'vancouver', 'montreal', 'ottawa'], Ireland: ['ireland', 'dublin', 'cork'],
    Spain: ['spain', 'madrid', 'barcelona', 'valencia'], Italy: ['italy', 'italia', 'milan', 'milano', 'rome', 'roma', 'turin', 'torino'], Singapore: ['singapore'],
    Australia: ['australia', 'sydney', 'melbourne', 'brisbane'], Israel: ['israel', 'tel aviv'], Brazil: ['brazil', 'brasil', 'são paulo', 'sao paulo', 'rio de janeiro'],
    Poland: ['poland', 'warsaw', 'kraków', 'krakow', 'wrocław'], Denmark: ['denmark', 'copenhagen'], Norway: ['norway', 'oslo'], Finland: ['finland', 'helsinki'],
    Switzerland: ['switzerland', 'zurich', 'zürich', 'geneva', 'lausanne'], Estonia: ['estonia', 'tallinn'], Portugal: ['portugal', 'lisbon', 'porto'],
};
// Round 7: the country a job place names (a country word or a large city), or undefined when it names none.
function placeCountry(place) {
    for (const [k, words] of Object.entries(COUNTRY_WORDS)) {
        const re = new RegExp(`(^|[^a-zà-ÿ])(${words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})($|[^a-zà-ÿ])`, 'i');
        if (re.test(place))
            return k;
    }
    return undefined;
}
function placesAgree(places, country) {
    const words = COUNTRY_WORDS[country] || [country.toLowerCase()];
    const re = new RegExp(`(^|[^a-zà-ÿ])(${words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})($|[^a-zà-ÿ])`, 'i');
    const named = places.filter(Boolean);
    return named.length > 0 && named.filter(p => re.test(p)).length / named.length >= 0.3;
}
const ago = (days) => new Date(Date.now() - days * lookup_ts_1.DAY).toISOString().slice(0, 10);
// A date as YYYY-MM-DD, or undefined: ISO strings, RFC 822 dates (feeds), epoch milliseconds (Lever). Future dates are refused.
function isoDay(v) {
    if (v === undefined || v === null || v === '')
        return undefined;
    let d;
    if (typeof v === 'number')
        d = v;
    else {
        const s = String(v).trim();
        const m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
        d = m ? Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : Date.parse(s);
    }
    if (!Number.isFinite(d))
        return undefined;
    const out = new Date(d).toISOString().slice(0, 10);
    return out >= '2000-01-01' && out <= ago(-1) ? out : undefined;
}
const clean = (t) => t.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;|&#8217;|&rsquo;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n) > 31 && Number(n) < 65536 ? Number(n) : 32)).replace(/\s+/g, ' ').trim();
const safeText = (t) => !!t && t.length <= 220 && !(0, lookup_ts_1.namesPerson)(t) && (0, escape_inputs_ts_1.quoteIfInstruction)(t) === t;
// ----------------------------------------------------------------------------------------------------------- job boards
exports.TEAMS = [
    ['Security', /\b(security|secops|appsec|infosec|threat|grc|trust and safety)\b/i],
    ['Sales', /\b(sales|account executive|business development|bdr|sdr|account manager|partnerships?|revenue|go[- ]to[- ]market|gtm|commercial)\b/i],
    ['Customer success and support', /\b(customer success|customer support|support|customer experience|implementation|onboarding|solutions? (?:engineer|consultant|architect)|professional services|technical account)\b/i],
    ['Marketing', /\b(marketing|growth|brand|content|demand gen\w*|communications|community)\b/i],
    ['Engineering', /\b(engineer\w*|developer|software|devops|sre|platform|infrastructure|backend|frontend|full[- ]stack|mobile|qa|data|machine learning|ml|ai|research scientist|epd|r&d|technology)\b/i],
    ['Product and design', /\b(product|design\w*|ux|ui)\b/i],
    ['Finance and legal', /\b(finance|accounting|accountant|controller|tax|legal|counsel|fp&a|treasury|payroll|compliance)\b/i],
    ['People and operations', /\b(people|hr|human resources|talent|recruit\w*|operations|ops|office|workplace|admin\w*|g&a)\b/i],
];
const teamOf = (dept, title) => (exports.TEAMS.find(([, re]) => re.test(dept)) || exports.TEAMS.find(([, re]) => re.test(title)) || ['Other'])[0];
exports.teamOf = teamOf;
const BOARD_RE = [
    ['Greenhouse', /(?:boards|job-boards)(?:-api)?\.greenhouse\.io\/(?:v1\/boards\/|embed\/job_board(?:\/js)?\?for=)?([a-z0-9_-]{2,60})/gi],
    ['Lever', /jobs\.lever\.co\/([a-z0-9_.-]{2,60})/gi],
    ['Ashby', /jobs\.ashbyhq\.com\/([a-z0-9_.%-]{2,60})/gi],
    ['Workable', /apply\.workable\.com\/([a-z0-9_-]{2,60})/gi],
];
const NOT_SLUG = /^(embed|api|v1|jobs|js|static|assets|widget|careers?|boards?)$/i;
function boardHints(html) {
    const out = [];
    for (const [board, re] of BOARD_RE)
        for (const m of html.matchAll(re)) {
            const slug = m[1].replace(/[.]+$/, '');
            if (!NOT_SLUG.test(slug) && !out.some(o => o.board === board && o.slug === slug))
                out.push({ board, slug });
        }
    return out.slice(0, 4);
}
const count = (xs) => [...xs.reduce((m, x) => m.set(x, (m.get(x) || 0) + 1), new Map())].sort((a, b) => b[1] - a[1]);
function organizationName(data) {
    return [data?.organizationName, data?.organisationName, data?.companyName, data?.organization?.name, data?.organisation?.name, data?.company?.name, data?.company_name].find(v => typeof v === 'string' && v.trim());
}
async function boardPageName(url) {
    const r = await (0, lookup_ts_1.getText)(url, { timeoutMs: 900, maxBytes: 300_000 });
    if (!r.ok)
        return undefined;
    const site = r.text.match(/<meta[^>]+(?:property|name)=["']og:site_name["'][^>]*content=["']([^"']+)["']/i)?.[1];
    const title = (0, lookup_ts_1.readPage)(r.text).title.replace(/^(?:jobs|careers) at\s+/i, '').replace(/\s*[-|:]\s*(?:careers|jobs|job openings|open positions).*$/i, '').trim();
    return site && !/^(lever|ashby)$/i.test(site.trim()) ? site.trim() : title || undefined;
}
async function fetchBoard(board, slug) {
    const s = encodeURIComponent(slug);
    if (board === 'Greenhouse') {
        const [r, metadata] = await Promise.all([
            (0, lookup_ts_1.getJson)(`https://boards-api.greenhouse.io/v1/boards/${s}/departments`, { timeoutMs: 1200, maxBytes: 6_000_000 }),
            (0, lookup_ts_1.getJson)(`https://boards-api.greenhouse.io/v1/boards/${s}`, { timeoutMs: 900, maxBytes: 100_000 }),
        ]);
        if (!r.data?.departments)
            return undefined;
        const seen = new Set();
        const jobs = [];
        let name;
        for (const d of r.data.departments)
            for (const j of d.jobs || []) {
                if (seen.has(j.id))
                    continue;
                seen.add(j.id);
                name ||= j.company_name;
                jobs.push({ title: String(j.title || ''), team: (0, exports.teamOf)(String(d.name || ''), String(j.title || '')), place: String(j.location?.name || ''), date: isoDay(j.first_published) });
            }
        return { jobs, name, metadataName: typeof metadata.data?.name === 'string' ? metadata.data.name : undefined, url: `https://job-boards.greenhouse.io/${s}` };
    }
    if (board === 'Lever') {
        const r = await (0, lookup_ts_1.getJson)(`https://api.lever.co/v0/postings/${s}?mode=json&limit=100`, { timeoutMs: 3000, maxBytes: 8_000_000 });
        const postings = Array.isArray(r.data) ? r.data : r.data?.postings;
        if (!Array.isArray(postings))
            return undefined;
        const jobs = postings.map((j) => ({ title: String(j.text || ''), team: (0, exports.teamOf)(String(j.categories?.team || j.categories?.department || ''), String(j.text || '')), place: String(j.categories?.location || ''), date: isoDay(Number(j.createdAt)) }));
        return { jobs, metadataName: organizationName(r.data) || postings.slice(0, 5).map(organizationName).find(Boolean), text: postings.slice(0, 20).map((j) => postingText(j.descriptionPlain, j.description)).join(' '), url: `https://jobs.lever.co/${s}`, capped: postings.length >= 100 };
    }
    if (board === 'Ashby') {
        const r = await (0, lookup_ts_1.getJson)(`https://api.ashbyhq.com/posting-api/job-board/${s}?includeCompensation=false`, { timeoutMs: 3000, maxBytes: 10_000_000 });
        if (!Array.isArray(r.data?.jobs))
            return undefined;
        const live = r.data.jobs.filter((j) => j.isListed !== false);
        const jobs = live.map((j) => ({ title: String(j.title || ''), team: (0, exports.teamOf)(`${j.department || ''} ${j.team || ''}`, String(j.title || '')), place: String(j.location || ''), date: isoDay(j.publishedAt) }));
        return { jobs, metadataName: organizationName(r.data) || live.slice(0, 5).map(organizationName).find(Boolean), text: live.slice(0, 20).map((j) => postingText(j.descriptionPlain, j.descriptionHtml)).join(' '), url: `https://jobs.ashbyhq.com/${s}` };
    }
    if (board === 'Workable') {
        const r = await (0, lookup_ts_1.getJson)(`https://apply.workable.com/api/v1/widget/accounts/${s}`, { timeoutMs: 3000, maxBytes: 4_000_000 });
        if (!Array.isArray(r.data?.jobs))
            return undefined;
        const jobs = r.data.jobs.map((j) => ({ title: String(j.title || ''), team: (0, exports.teamOf)(String(j.department || ''), String(j.title || '')), place: [j.city, j.country].filter(Boolean).join(', '), date: isoDay(j.published_on || j.created_at) }));
        return { jobs, name: r.data.name, metadataName: r.data.name, text: r.data.jobs.slice(0, 20).map((j) => postingText(j.description_plain, j.description)).join(' '), url: `https://apply.workable.com/${s}` };
    }
    return undefined;
}
// The text of a Greenhouse board's first postings (HTML entities decoded, tags removed), at most 2.5 seconds; '' on error.
async function greenhouseText(slug) {
    const r = await (0, lookup_ts_1.getJson)(`https://boards-api.greenhouse.io/v1/boards/${slug}/jobs?content=true`, { timeoutMs: 2500, maxBytes: 4_000_000 });
    const jobs = Array.isArray(r.data?.jobs) ? r.data.jobs.slice(0, 5) : [];
    return jobs.map(j => postingText(undefined, String(j.content || '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'))).join(' ');
}
// Round 8 on the uniq8 draft (Chainguard was still "not tied": its postings name chainguard.dev only in their links, which were
// stripped with the tags): a posting's text is its plain words plus the hosts its links point to, so a posting that links to the
// company's own site counts as naming its domain.
function postingText(plain, html) {
    const h = typeof html === 'string' ? html : '';
    const hosts = [...new Set([...h.matchAll(/href\s*=\s*["']?(https?:\/\/[^"'\s>]+)/gi)].map(m => { try {
            return new URL(m[1]).hostname.replace(/^www\./, '');
        }
        catch {
            return '';
        } }).filter(Boolean))];
    const words = typeof plain === 'string' && plain ? plain : h.replace(/<[^>]+>/g, ' ');
    return `${hosts.join(' ')} ${words.slice(0, 3000)}`.trim();
}
async function jobBoards(c, domain, name) {
    const at = now();
    const label = domain.split('.')[0];
    let hints = c.hints?.boards || [];
    // The careers page often holds the board link when the homepage does not.
    if (!hints.length && c.hints?.careers) {
        try {
            const u = new URL(c.hints.careers);
            const allowed = await (0, lookup_ts_1.robotsAllows)(u.hostname.replace(/^www\./, ''));
            if (allowed(u.pathname)) {
                const g = await (0, lookup_ts_1.getText)(u.href, { timeoutMs: 2500 });
                if (g.ok)
                    hints = boardHints(g.text);
            }
        }
        catch { /* none */ }
    }
    const companyName = (name || c.name || '').replace(/\b(?:inc|ltd|limited|llc|corp|corporation)\.?$/i, '').trim();
    const brands = [...new Set([label, companyName].filter(x => x.length >= 3))];
    const slugs = [...new Set([companyName.toLowerCase().replace(/[^a-z0-9]+/g, ''), companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-'), label, label.replace(/-/g, '')].filter(x => x.length >= 2))].slice(0, 4);
    const guesses = ['Greenhouse', 'Lever', 'Ashby', 'Workable'].flatMap(board => slugs.map(slug => ({ board, slug, linked: false })));
    const tries = [...hints.map(h => ({ ...h, linked: true })), ...guesses].filter((t, i, all) => all.findIndex(x => x.board === t.board && x.slug === t.slug) === i);
    const got = await Promise.all(tries.map(async (t) => ({ t, b: await (0, lookup_budget_ts_1.runWithinLookupBudget)(1800, () => fetchBoard(t.board, t.slug), () => undefined) })));
    const named = (n) => typeof n === 'string' && brands.some(b => squash(n.replace(/\b(?:inc|ltd|limited|llc|corp|corporation)\.?$/i, '').trim()) === squash(b));
    const escape = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const domainInText = (txt) => !!txt && new RegExp(`(^|[^a-z0-9.-])${escape(domain)}(?=$|[^a-z0-9.-])`, 'i').test(txt);
    const nameInText = (txt) => !!txt && brands.some(b => new RegExp(`(^|[^a-z0-9])${escape(b)}(?=$|[^a-z0-9])`, 'i').test(txt));
    const countries = (0, lookup_ts_2.identityCountryNames)(c);
    const countryTie = (b) => countries.some(country => b.jobs.some(j => placeCountry(j.place) === country));
    const nameTie = (b) => named(b.metadataName) || named(b.name) || nameInText(b.text);
    const tie = (x) => !!x.b && (x.t.linked || domainInText(x.b.text) || nameTie(x.b) && countryTie(x.b));
    // Round 8 (red team round 5, I03: Chainguard's own Greenhouse board was called "not tied", though every posting names
    // chainguard.dev): before a board with roles is rejected, its posting text is read (Greenhouse jobs with content; Ashby and
    // Lever already carry it), so the domain test sees what the postings say.
    if (!got.some(x => x.b && x.b.jobs.length && tie(x))) {
        await Promise.all(got.filter(x => x.b && !tie(x)).map(async (x) => {
            if (x.t.board === 'Greenhouse' && x.b.jobs.length && !x.b.text)
                x.b.text = await greenhouseText(x.t.slug);
            if (['Lever', 'Ashby'].includes(x.t.board) && !x.b.metadataName)
                x.b.metadataName = await boardPageName(x.b.url);
        }));
    }
    const pick = got.find(x => x.b && x.b.jobs.length && tie(x));
    if (!pick || !pick.b) {
        const empty = got.find(x => x.b && !x.b.jobs.length && tie(x));
        const untied = got.find(x => x.b && x.b.jobs.length && nameTie(x.b));
        c.sources.push({ source: 'Job boards', status: 'not found', detail: empty ? `${empty.t.board} board found with no open roles`
                : untied ? `a ${untied.t.board} board under this name exists, but the board was not tied to ${domain}: missing a domain, careers link or matching posting country as the second tie; no count printed`
                    : hints.length ? `job board linked from its site did not answer` : 'no Greenhouse, Lever, Ashby or Workable board tied to this company', at });
        if (empty?.b)
            c.hiring = { board: empty.t.board, url: empty.b.url, total: 0, capped: false, teams: [], places: [], recent30: 0, recentTeams: [], how: empty.t.linked ? 'linked from its own website' : named(empty.b.metadataName) ? `its board metadata names ${empty.b.metadataName}` : `its postings name ${domain}`, at };
        return;
    }
    const { t, b } = pick;
    const how = t.linked ? 'linked from its own website' : domainInText(b.text) ? `its postings name ${domain}` : `${named(b.metadataName) ? `its board metadata names ${b.metadataName}` : `the board or its postings name ${b.name || companyName || label}`}; posting country agrees with ${countries.join(', ')}`;
    const from30 = (0, evidence_gate_ts_1.currentScope)().explicit ? (0, evidence_gate_ts_1.currentScope)().from : ago(30);
    const dated = b.jobs.filter(j => j.date && (!(0, evidence_gate_ts_1.currentScope)().explicit || j.date >= (0, evidence_gate_ts_1.currentScope)().from && j.date <= (0, evidence_gate_ts_1.currentScope)().to));
    const recent = b.jobs.filter(j => j.date && j.date >= from30 && j.date <= (0, evidence_gate_ts_1.currentScope)().to);
    const dates = b.jobs.map(j => j.date).filter(Boolean).sort().reverse();
    const places = count(b.jobs.map(j => j.place.split(/[;|]/)[0].trim()).filter(Boolean));
    const h = { board: t.board, url: b.url, total: b.jobs.length, capped: !!b.capped, teams: count(b.jobs.map(j => j.team)), places, recent30: recent.length, recentTeams: count(recent.map(j => j.team)), datedTotal: dated.length, datedTeams: count(dated.map(j => j.team)), window: (0, evidence_gate_ts_1.currentScope)().explicit ? (0, evidence_gate_ts_1.currentScope)().label : '30 days', newest: dates[0], how, at };
    c.hiring = h;
    const top = (xs, n) => xs.slice(0, n).map(([k, v]) => `${k} ${v}`).join(', ');
    c.facts.push({ field: 'open roles', value: `${h.capped ? 'at least ' : ''}${h.total} open roles on its ${t.board} job board (${how}); ${dated.length} have posting dates; by team: ${top(h.teams, 5)}; by location: ${top(h.places, 4) || 'not given'}; ${h.recent30} first published in ${h.window} from ${from30}${h.newest ? `, newest ${h.newest}` : ''}`, source: `${t.board} job board`, url: b.url, fetched_at: at });
    c.tech.push({ field: 'job board in use', value: t.board, source: `${t.board} job board`, url: b.url, fetched_at: at });
    if (h.recent30 >= 3)
        c.news.push({ field: 'hiring', value: `${h.recent30} roles first published on its ${t.board} job board from ${from30} to ${today()}, newest ${h.newest}; most in ${top(h.recentTeams, 2)}`, source: `${t.board} job board`, url: b.url, fetched_at: at });
    const ai = recent.filter(j => /\b(ai|artificial intelligence|machine learning|llms?)\b/i.test(j.title));
    if (ai.length >= 3)
        c.facts.push({ field: 'AI hiring burst', value: `${ai.length} AI roles first published in 30 days, newest ${ai.map(j => j.date).sort().pop()}`, source: `${t.board} job board`, url: b.url, fetched_at: at });
    const rejected = got.filter(x => x.b && nameTie(x.b) && !tie(x)).length;
    c.sources.push({ source: 'Job boards', status: 'found', detail: `${t.board} (${how}): ${h.total} open roles${rejected ? `; ${rejected} same-name boards were not tied by domain, careers link or country and were rejected` : ''}`, url: b.url, at });
}
function parseFeed(xml) {
    const items = [];
    for (const m of xml.matchAll(/<(item|entry)\b[\s\S]*?<\/\1>/gi)) {
        const x = m[0];
        const title = (0, lookup_ts_1.cleanPageQuote)((x.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
        const link = clean((x.match(/<link[^>]*>([\s\S]*?)<\/link>/i) || [])[1] || '') || ((x.match(/<link\b[^>]*href=["']([^"']+)["']/i) || [])[1] || '');
        const date = isoDay(clean((x.match(/<(pubDate|published|dc:date|updated)[^>]*>([\s\S]*?)<\/\1>/i) || [])[2] || ''));
        const summary = (0, lookup_ts_1.cleanPageQuote)(x.match(/<(?:description|summary|content(?::encoded)?)[^>]*>([^]*?)<\/(?:description|summary|content(?::encoded)?)>/i)?.[1] || '').slice(0, 600);
        if (title && date)
            items.push({ title, link, date, ...(summary && !(0, lookup_ts_1.namesPerson)(summary) ? { summary } : {}) });
        if (items.length >= 60)
            break;
    }
    return items.sort((a, b) => b.date.localeCompare(a.date));
}
// A funding stage only from a post title on the company's own feed or a page address on its own site that says it raised.
const FUNDING = /\b(?:raises?|raised|closes?|closed|secures?|secured|announces?|lands?|completes?)\b[^.]{0,60}?\b(pre-?seed|seed|series [a-h])\b|\b(pre-?seed|seed|series [a-h])\b[^.]{0,40}?\b(?:round|funding|raise|investment)\b/i;
const fundingStage = (t) => { const m = t.match(FUNDING); const s = (m?.[1] || m?.[2] || '').toLowerCase(); return s ? s.replace(/^pre-?seed$/, 'Pre-seed').replace(/^seed$/, 'Seed').replace(/^series ([a-h])$/, (_x, l) => `Series ${l.toUpperCase()}`) : undefined; };
exports.fundingStage = fundingStage;
function latestFunding(c) {
    const rounds = [...(c.fundingRounds || []), ...(c.funding ? [c.funding] : [])]
        .filter(r => (/^20\d{2}$/.test(r.date) || (0, lookup_ts_1.fullDate)(r.date) === r.date) && r.date <= today());
    const latest = rounds.sort((a, b) => b.date.localeCompare(a.date))[0];
    const rank = (stage) => /series ([a-h])/i.exec(stage)?.[1]?.toUpperCase().charCodeAt(0) || (/pre/i.test(stage) ? 1 : 2);
    if (latest && (c.undatedFunding || []).some(r => rank(r.stage) > rank(latest.stage)))
        return undefined;
    return latest;
}
function fundingIsOld(date) {
    const cutoff = new Date();
    cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 1);
    return (date.length === 4 ? `${date}-12-31` : date) < cutoff.toISOString().slice(0, 10);
}
function observeFunding(c, text, url, source, at) {
    if ((0, lookup_ts_1.namesPerson)(text) || (0, lookup_ts_1.namesPersonUrl)(url))
        return;
    const stages = [...new Set((text.match(/\b(?:pre-?seed|seed|series [a-h])\b/gi) || []).map(x => x.toLowerCase()))];
    const documentDate = stages.length === 1 ? (0, lookup_ts_1.statedEventDate)(text) : undefined;
    const statements = text.split(/(?<=[.;])\s+|\n/).flatMap(statement => {
        const mentions = [...statement.matchAll(/\b(?:pre-?seed|seed|series [a-h])\b/gi)];
        if (mentions.length <= 1 || !(0, exports.fundingStage)(statement))
            return [statement];
        return mentions.map((m, i) => `${statement.slice(m.index, mentions[i + 1]?.index).replace(/\s+(?:and|then|followed by)\s*$/, '').replace(/[.;]\s*$/, '')} funding round`);
    });
    for (const statement of statements) {
        const stage = (0, exports.fundingStage)(statement);
        if (!stage)
            continue;
        const date = (0, lookup_ts_1.statedEventDate)(statement) || documentDate;
        if (!date) {
            if (!(c.undatedFunding || []).some(r => r.stage === stage && r.url === url))
                (c.undatedFunding ||= []).push({ stage, text: statement, url });
            continue;
        }
        const round = { stage, text: statement, date, url, source, at };
        if (!(c.fundingRounds || []).some(r => r.stage === stage && r.date === date)) {
            (c.fundingRounds ||= []).push(round);
            c.facts.push({ field: 'funding round', value: `${stage}, round date ${date}${fundingIsOld(date) ? '; may be out of date' : ''}`, source, url, fetched_at: at, event_date: date });
        }
    }
    c.funding = latestFunding(c);
}
const sameSite = (host, domain) => { const h = host.replace(/^www\./, ''); return h === domain || h.endsWith('.' + domain); };
// Round 8 on the uniq8 draft (N3 took 11.5 s): one pattern for a whole sitemap looked ahead for an optional lastmod past the end of
// an entry, so a large sitemap with no lastmod on its entries took seconds of CPU (2.2 s on PostHog's), held the event loop past
// the lookup budget, and could give an entry the next entry's date. Each entry is now cut out first and read on its own.
function sitemapEntries(text, tag) {
    const out = [];
    const block = new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, 'gi');
    for (const m of text.matchAll(block)) {
        const loc = m[1].match(/<loc>\s*([^<\s]+)\s*<\/loc>/i)?.[1];
        if (loc)
            out.push({ loc, mod: m[1].match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/i)?.[1] });
    }
    return out;
}
async function siteActivity(c, domain) {
    const at = now();
    const allowed = await (0, lookup_ts_1.robotsAllows)(domain);
    const from90 = (0, evidence_gate_ts_1.currentScope)().from, from30 = ago(30);
    // Feed: the one the homepage declares, else /feed or /rss.xml (robots respected).
    const feeds = (c.hints?.feeds || []).filter(u => { try {
        const x = new URL(u);
        return sameSite(x.hostname, domain) && allowed(x.pathname);
    }
    catch {
        return false;
    } }).slice(0, 2);
    const fallback = ['/feed', '/rss.xml', '/blog/rss.xml'].filter(p => allowed(p)).map(p => `https://${domain}${p}`);
    const feedTry = feeds.length ? feeds : fallback.slice(0, 2);
    const sms = (await (0, lookup_ts_1.robotsSitemaps)(domain)).filter(u => { try {
        return sameSite(new URL(u).hostname, domain);
    }
    catch {
        return false;
    } });
    const smTry = (sms.length ? sms : [`https://${domain}/sitemap.xml`]).slice(0, 1);
    const [feedGot, smGot] = await Promise.all([
        Promise.all(feedTry.map(u => (0, lookup_ts_1.getText)(u, { timeoutMs: 2500, maxBytes: 2_000_000, headers: { Accept: 'application/rss+xml, application/atom+xml, application/xml, text/xml' } }))),
        Promise.all(smTry.map(u => (0, lookup_ts_1.getText)(u, { timeoutMs: 2500, maxBytes: 4_000_000, headers: { Accept: 'application/xml, text/xml' } }))),
    ]);
    // ---- feed
    const fg = feedGot.find(g => g.ok && /<(rss|feed|rdf)\b/i.test(g.text.slice(0, 2000)));
    const seenLinks = new Set();
    if (fg) {
        const items = parseFeed(fg.text);
        const recent = items.filter(i => i.date >= from90);
        for (const i of items.filter(i => safeText(i.title)))
            observeFunding(c, `${i.title}. ${i.summary || ''}`, i.link || fg.url, 'Company feed', at);
        for (const i of items.filter(i => safeText(i.title) && !(0, lookup_ts_1.namesPersonUrl)(i.link || fg.url)).slice(0, 5)) {
            seenLinks.add((0, lookup_ts_1.canonicalNewsUrl)(i.link));
            if (c.news.some(n => n.value.includes(`"${i.title}"`)))
                continue; // already read from its newsroom page
            c.news.push({ field: (0, lookup_ts_1.triggerOf)(`${i.title}. ${i.summary || ''}`), event_date: (0, lookup_ts_1.statedEventDate)(`${i.title}. ${i.summary || ''}`), value: `"${i.title}"${i.summary ? ` ? ${i.summary.slice(0, 220)}` : ''} (posted ${i.date} on its own feed)`, source: 'Company feed', url: i.link && /^https?:/.test(i.link) ? i.link : fg.url, fetched_at: at });
            observeFunding(c, `${i.title}. ${i.summary || ''}`, i.link || fg.url, 'Company feed', at);
        }
        // Round 6 (red team I01): a feed that lists only its latest N posts, all inside the 90 days, is not "N posts in 90 days".
        const capped = items.length >= 10 && recent.length === items.length;
        const cnt = capped ? `at least ${recent.length} posts` : `${recent.length} posts`;
        c.facts.push({ field: 'own feed', value: items.length ? `${cnt} from ${from90} to ${today()}; latest ${items[0].date}${capped ? `; the feed lists only its latest ${items.length} posts, so there may be more` : ''}` : 'feed has no dated posts', source: 'Company feed', url: fg.url, fetched_at: at });
        c.sources.push({ source: 'Company feed', status: 'found', detail: `${cnt} in 90 days${capped ? ' (the feed lists only its latest ' + items.length + ')' : ''}`, url: fg.url, at });
    }
    else
        c.sources.push({ source: 'Company feed', status: 'not found', detail: feedTry.length ? 'no RSS or Atom feed answered' : 'robots.txt disallows the feed paths', at });
    // ---- sitemap (an index is followed one level, preferring blog, news or press sitemaps)
    let sg = smGot.find(g => g.ok && /<(urlset|sitemapindex)\b/i.test(g.text.slice(0, 5000)));
    if (sg && /<sitemapindex\b/i.test(sg.text.slice(0, 5000))) {
        const kids = sitemapEntries(sg.text, 'sitemap').map(m => ({ loc: clean(m.loc), mod: isoDay(m.mod) || '' }))
            .filter(k => { try {
            return sameSite(new URL(k.loc).hostname, domain);
        }
        catch {
            return false;
        } });
        const pref = kids.filter(k => /blog|news|press|post|article|resource|update/i.test(k.loc)).sort((a, b) => b.mod.localeCompare(a.mod));
        const chosen = (pref.length ? pref : kids.sort((a, b) => b.mod.localeCompare(a.mod))).slice(0, 2);
        const subs = await Promise.all(chosen.map(k => (0, lookup_ts_1.getText)(k.loc, { timeoutMs: 2000, maxBytes: 4_000_000, headers: { Accept: 'application/xml, text/xml' } })));
        const ok = subs.filter(g => g.ok && /<urlset\b/i.test(g.text.slice(0, 5000)));
        sg = ok.length ? { ...ok[0], text: ok.map(g => g.text).join('\n') } : undefined;
    }
    if (sg) {
        const urls = sitemapEntries(sg.text, 'url').map(m => ({ loc: clean(m.loc), mod: isoDay(m.mod) }));
        const dated = urls.filter(u => u.mod);
        const r30 = dated.filter(u => u.mod >= from30);
        const newest = dated.map(u => u.mod).sort().reverse()[0];
        if (dated.length)
            c.facts.push({ field: 'site activity (sitemap)', value: `${r30.length} of ${urls.length} listed pages last modified from ${from30} to ${today()}${newest ? `; newest ${newest}` : ''}`, source: 'Company sitemap', url: sg.url, fetched_at: at });
        // News, blog and press pages changed in the window whose address reads as a trigger (funding, launch, partnership, expansion...).
        const posts = dated.filter(u => u.mod >= from90 && u.mod <= today() && /\/(blog|news|newsroom|press|press-releases|media|announcements?|updates?|stories)\//i.test(u.loc) && !seenLinks.has((0, lookup_ts_1.canonicalNewsUrl)(u.loc)) && !(0, lookup_ts_1.namesPersonUrl)(u.loc))
            .sort((a, b) => b.mod.localeCompare(a.mod));
        // Round 5: a sitemap lastmod is when a page last changed, not when it was published (Mistral's older funding page scored
        // in round 4). Each candidate page is opened and its own full publication date read; only a date inside the 90 days makes it
        // a scored trigger (source "Company page"). With no date on the page it is listed at 0 points; an older date drops it.
        const cands = [];
        const slugs = new Set();
        for (const p of posts) {
            let path = '';
            try {
                path = new URL(p.loc).pathname;
            }
            catch {
                continue;
            }
            const key = (0, lookup_ts_1.canonicalNewsUrl)(p.loc);
            if (slugs.has(key) || (0, escape_inputs_ts_1.quoteIfInstruction)(path) !== path)
                continue;
            slugs.add(key);
            cands.push({ p, path });
            if (cands.length >= 3)
                break;
        }
        const pageGot = await Promise.all(cands.map(x => { let ok = false; try {
            const u = new URL(x.p.loc);
            ok = (0, lookup_ts_1.hostOf)(u.hostname) === (0, lookup_ts_1.hostOf)(domain) && allowed(u.pathname);
        }
        catch { /* none */ } return ok ? (0, lookup_ts_1.getText)(x.p.loc, { timeoutMs: 1800, maxBytes: 400_000 }) : Promise.resolve(undefined); }));
        cands.forEach((x, i) => {
            const g = pageGot[i];
            if (!g?.ok || (0, lookup_ts_1.namesPersonUrl)(g.url))
                return;
            const rawTitle = clean(g.text.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || '');
            if ((0, lookup_ts_1.namesPerson)(rawTitle))
                return;
            const read = (0, lookup_ts_1.readPage)(g.text);
            const body = [read.description, ...read.blocks].filter(Boolean).join('. ');
            const kind = (0, lookup_ts_1.triggerOf)(read.title) !== 'news' ? (0, lookup_ts_1.triggerOf)(read.title) : (0, lookup_ts_1.triggerOf)(body);
            const title = read.title || read.description || read.blocks[0];
            if (!title || !safeText(title))
                return;
            const pub = g?.ok ? (0, lookup_ts_1.pageDates)(g.text).filter(d => d <= today()).sort().pop() : undefined;
            observeFunding(c, [read.title, body].join('. '), g.url, 'Company page', at);
            if (pub) {
                c.news.push({ field: kind, event_date: (0, lookup_ts_1.statedEventDate)(`${title}. ${body}`), value: `"${title}"${body ? ` — ${body.slice(0, 220)}` : ''} (published ${pub}; date on the page itself)`, source: 'Company page', url: g.url, fetched_at: at });
            }
            else
                c.news.push({ field: kind, value: `"${title}" last modified ${x.p.mod} (its own sitemap; no publication date on the page, so not scored)`, source: 'Company sitemap', url: g.url, fetched_at: at });
        });
        c.sources.push({ source: 'Company sitemap', status: dated.length ? 'found' : 'not found', detail: dated.length ? `${urls.length} pages, ${r30.length} changed in 30 days` : 'sitemap has no lastmod dates', url: sg.url, at });
    }
    else
        c.sources.push({ source: 'Company sitemap', status: 'not found', detail: 'no sitemap.xml answered', at });
}
// ------------------------------------------------------------------------------------------------------------- GitHub
async function githubOrg(c, domain) {
    const at = now();
    const hint = c.hints?.github;
    const slug = hint || domain.split('.')[0];
    if (!/^[A-Za-z0-9-]{2,39}$/.test(slug)) {
        c.sources.push({ source: 'GitHub', status: 'skipped', detail: 'no organisation name to check', at });
        return;
    }
    const H = { Accept: 'application/vnd.github+json' };
    const org = await (0, lookup_ts_1.getJson)(`https://api.github.com/orgs/${slug}`, { timeoutMs: 2500, headers: H });
    // A link from the site that is not an organisation is a personal account: never print the handle.
    if (!org.data?.login) {
        c.sources.push({ source: 'GitHub', status: org.got.status === 404 ? 'not found' : 'unavailable', detail: org.got.status === 404 ? (hint ? 'the GitHub link on its website is not an organisation account (a personal account is not used or named)' : 'no organisation under the company name') : (org.got.error || `HTTP ${org.got.status}`), at });
        return;
    }
    if (String(org.data.type || 'Organization') !== 'Organization') {
        c.sources.push({ source: 'GitHub', status: 'not found', detail: 'the GitHub account found is not an organisation (a personal account is not used or named)', at });
        return;
    }
    const blog = (0, lookup_ts_1.hostOf)(/^https?:/.test(String(org.data.blog || '')) ? String(org.data.blog) : `https://${org.data.blog || ''}`);
    // Tied when its profile website is the company's domain, or the same brand on another host (careers.brand.com for brand.fr), or the site links to it.
    const brandOf = (h) => h.replace(/^www\./, '').split('.').slice(-2)[0];
    const tied = (blog && (sameSite(blog, domain) || (brandOf(blog) === brandOf(domain) && brandOf(domain).length >= 6))) || (!!hint && (squash(org.data.login).includes(squash(brandOf(domain))) || squash(brandOf(domain)).includes(squash(org.data.login))));
    if (!tied) {
        c.sources.push({ source: 'GitHub', status: 'not found', detail: `organisation ${slug} exists, but its profile website is ${blog || 'not given'}, not ${domain}: not used`, at });
        return;
    }
    const repos = await (0, lookup_ts_1.getJson)(`https://api.github.com/orgs/${slug}/repos?sort=pushed&per_page=30&type=public`, { timeoutMs: 2500, headers: H, maxBytes: 3_000_000 });
    const list = Array.isArray(repos.data) ? repos.data.filter((r) => !r.fork && !r.archived) : [];
    const from30 = ago(30);
    const pushed = list.map(r => ({ name: String(r.name || ''), at: isoDay(r.pushed_at) })).filter(r => r.at);
    const r30 = pushed.filter(r => r.at >= from30);
    const url = `https://github.com/${org.data.login}`;
    c.facts.push({ field: 'GitHub organisation', value: `github.com/${org.data.login} (${blog && brandOf(blog) === brandOf(domain) ? `profile website ${blog}` : 'linked from its own website, same name'}): ${org.data.public_repos} public repositories; ${r30.length}${pushed.length >= 30 ? '+' : ''} pushed from ${from30} to ${today()}${pushed[0] ? ` (latest ${pushed[0].at}, ${pushed[0].name})` : ''}`, source: 'GitHub', url, fetched_at: at });
    c.github = { login: org.data.login, repos: Number(org.data.public_repos || 0), pushed30: r30.length, latest: pushed[0]?.at, url, at };
    c.sources.push({ source: 'GitHub', status: 'found', detail: `${org.data.login}, ${org.data.public_repos} public repositories`, url, at });
}
// ------------------------------------------------------------------------------------------------- national registers
const FR_BAND = { '00': '0', '01': '1 to 2', '02': '3 to 5', '03': '6 to 9', '11': '10 to 19', '12': '20 to 49', '21': '50 to 99', '22': '100 to 199', '31': '200 to 249', '32': '250 to 499', '41': '500 to 999', '42': '1,000 to 1,999', '51': '2,000 to 4,999', '52': '5,000 to 9,999', '53': '10,000 or more' };
const lowOf = (band) => Number(band.replace(/,/g, '').match(/\d+/)?.[0] ?? NaN);
async function registers(c, domain, name) {
    const at = now();
    const tld = domain.split('.').pop() || '';
    const ctry = c.wikidata?.countries || [];
    const fr = tld === 'fr' || ctry.includes('France'), no = tld === 'no' || ctry.includes('Norway');
    if (!name || (!fr && !no))
        return;
    const want = (0, lookup_ts_1.flat)(name).replace(/\b(sas|sa|sarl|as|asa)\b/g, '').trim();
    const same = (legal) => { const l = (0, lookup_ts_1.flat)(legal).replace(/\b(sas|sa|sarl|as|asa)\b/g, '').trim(); return l === want; };
    if (fr) {
        const r = await (0, lookup_ts_1.getJson)(`https://recherche-entreprises.api.gouv.fr/search?q=${encodeURIComponent(name)}&per_page=10`, { timeoutMs: 2500 });
        const rows = (r.data?.results || []).filter((x) => x.etat_administratif !== 'C');
        const hits = rows.filter(x => (0, lookup_ts_1.nameOnSite)(c, String(x.nom_raison_sociale || x.nom_complet || ''))).length === 1 ? rows.filter(x => (0, lookup_ts_1.nameOnSite)(c, String(x.nom_raison_sociale || x.nom_complet || ''))) : rows.filter(x => same(String(x.nom_raison_sociale || x.nom_complet || '')));
        if (hits.length === 1) {
            const x = hits[0], url = `https://annuaire-entreprises.data.gouv.fr/entreprise/${x.siren}`;
            const band = FR_BAND[String(x.tranche_effectif_salarie || '')];
            c.facts.push({ field: 'national register (France)', value: `${x.nom_raison_sociale || x.nom_complet}, SIREN ${x.siren}, created ${x.date_creation || 'MISSING'}, activity code ${x.activite_principale || 'MISSING'}, active`, source: 'Recherche d\'entreprises (French state register)', url, fetched_at: at });
            if (band) {
                c.facts.push({ field: 'employees (register band)', value: `${band} employees (French register band for ${x.annee_tranche_effectif_salarie || 'year not given'})`, source: 'Recherche d\'entreprises (French state register)', url, fetched_at: at });
                const y = Number(x.annee_tranche_effectif_salarie);
                if (y && new Date().getUTCFullYear() - y < 3)
                    c.regEmployees = { low: lowOf(band), text: band, year: y };
            }
            if (!c.facts.some(f => f.field === 'founded') && x.date_creation)
                c.facts.push({ field: 'founded', value: String(x.date_creation).slice(0, 4), source: 'Recherche d\'entreprises (French state register)', url, fetched_at: at });
            if (!c.wikidata?.countries.length)
                c.regCountry = 'France';
            c.sources.push({ source: 'French register', status: 'found', detail: `SIREN ${x.siren}, tied by ${(0, lookup_ts_1.nameOnSite)(c, String(x.nom_raison_sociale || '')) ? 'the legal name on its homepage' : 'exact legal name in France'}`, url, at });
        }
        else
            c.sources.push({ source: 'French register', status: 'not found', detail: hits.length > 1 ? 'several active companies share the name: cannot tell which' : 'no active company with exactly this name', at });
    }
    if (no) {
        const r = await (0, lookup_ts_1.getJson)(`https://data.brreg.no/enhetsregisteret/api/enheter?navn=${encodeURIComponent(name)}&size=10`, { timeoutMs: 2500 });
        const rows = (r.data?._embedded?.enheter || []).filter((x) => !x.konkurs && !x.underAvvikling && !x.slettedato);
        const hits = rows.filter(x => same(String(x.navn || '')));
        if (hits.length === 1) {
            const x = hits[0], url = `https://virksomhet.brreg.no/oppslag/enheter/${x.organisasjonsnummer}`;
            c.facts.push({ field: 'national register (Norway)', value: `${x.navn}, organisation number ${x.organisasjonsnummer}, founded ${x.stiftelsesdato || 'MISSING'}, industry ${x.naeringskode1?.beskrivelse || 'MISSING'}`, source: 'Brønnøysund Register Centre', url, fetched_at: at });
            if (typeof x.antallAnsatte === 'number') {
                c.facts.push({ field: 'employees (register)', value: `${x.antallAnsatte} employees as registered (current register entry)`, source: 'Brønnøysund Register Centre', url, fetched_at: at });
                c.regEmployees = { low: x.antallAnsatte, text: String(x.antallAnsatte), year: new Date().getUTCFullYear() };
            }
            if (!c.wikidata?.countries.length)
                c.regCountry = 'Norway';
            c.sources.push({ source: 'Norwegian register', status: 'found', detail: `organisation number ${x.organisasjonsnummer}, tied by exact legal name in Norway`, url, at });
        }
        else
            c.sources.push({ source: 'Norwegian register', status: 'not found', detail: hits.length > 1 ? 'several active companies share the name' : 'no active company with exactly this name', at });
    }
}
// -------------------------------------------------------------------------------------------------------- liveness
// A lookalike's website must answer, stay on its own domain and not be a parked or for sale page.
const PARKED_HOST = /(sedoparking|bodis|parkingcrew|above\.com|dan\.com|afternic|hugedomains|undeveloped|domainmarket|buydomains|parklogic|sedo\.com|godaddy\.com|namecheap|porkbun|squadhelp|atom\.com)/i;
const PARKED_TEXT = /(this domain (?:is|may be) for sale|buy this domain|domain is parked|parked free|domain for sale|is available for purchase|inquire about this domain|related searches)/i;
const BLOCK_TEXT = /(not available in your (?:country|region|location|area)|unavailable in your (?:country|region|location)|not accessible (?:from|in) your (?:country|region|location)|access (?:to this (?:site|website|page) )?(?:is )?(?:denied|restricted|blocked)|you have been blocked|website is not available (?:in|to visitors from)|only available (?:to|for) (?:visitors|users|residents) (?:in|from) the|error 1009|this site can.?t be reached from your)/i;
// Round 5: a site that only answers 403, 429 or 503 is not confirmed live (a parked domain can block data centre
// addresses too: Mozido did from Netlify), so it is returned with ok false and unconfirmed true and never listed as live.
async function liveSite(site) {
    let u;
    try {
        u = new URL(site);
    }
    catch {
        return { ok: false, url: site, why: 'no valid address' };
    }
    const tryOne = async (href) => {
        const g = await (0, lookup_ts_1.getText)(href, { timeoutMs: 2200, maxBytes: 150_000 });
        if (!g.ok && (g.status === 403 || g.status === 429 || g.status === 503))
            return { ok: false, unconfirmed: true, url: href, why: `answers HTTP ${g.status} to automated checks` };
        if (!g.ok && (!g.status || g.status >= 500))
            return { ok: false, unconfirmed: true, url: href, why: `could not check: ${g.error || `HTTP ${g.status}`}` };
        if (!g.ok)
            return { ok: false, url: href, why: g.error || `HTTP ${g.status}` };
        let fin;
        try {
            fin = new URL(g.url);
        }
        catch {
            return { ok: false, url: href, why: 'bad redirect' };
        }
        const base = (h) => h.replace(/^www\./, '').split('.').slice(-2).join('.');
        if (/\/lander\b|\/parked|\/forsale/i.test(fin.pathname) || PARKED_HOST.test(fin.hostname) || (g.text.length < 3000 && /window\.location|location\.href/i.test(g.text) && /lander/i.test(g.text)))
            return { ok: false, url: href, why: 'parked domain page' };
        if (PARKED_TEXT.test(g.text.slice(0, 20000)))
            return { ok: false, url: href, why: 'parked or for sale page' };
        // Round 7 (red team round 4: innovis.com answers 200 with a block page for visitors outside the US): a short page that says
        // access is blocked or not available in the visitor's country or region is not confirmed live.
        if (g.text.length < 40_000 && BLOCK_TEXT.test(g.text.replace(/<[^>]+>/g, ' ').slice(0, 20000)))
            return { ok: false, unconfirmed: true, url: href, why: 'shows a block page (not available in this region, or access denied)' };
        if (base(fin.hostname) !== base(new URL(href).hostname))
            return { ok: false, url: href, why: `redirects to ${fin.hostname.replace(/^www\./, '')}` };
        return { ok: true, url: g.url, why: '', page: { ...(0, lookup_ts_1.readPage)(g.text), kind: 'home', url: g.url, fetched_at: now() } };
    };
    const first = await tryOne(u.href);
    if (first.ok)
        return first;
    // A subdomain that does not answer (go.example.com) is retried on the company's main domain.
    const parts = u.hostname.replace(/^www\./, '').split('.');
    if (parts.length > 2 && !/redirects|parked/.test(first.why)) {
        const root = `https://${parts.slice(-2).join('.')}/`;
        const r = await tryOne(root);
        if (r.ok)
            return r;
    }
    return first;
}
//# sourceMappingURL=signals.js.map