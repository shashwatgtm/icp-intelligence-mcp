"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cite = exports.e = exports.windowStart = exports.DAY = exports.exchangeLabel = exports.triggerOf = exports.flat = exports.identityCountryNames = exports.identityCountries = exports.TECH_NAMES = exports.newsLabel = exports.namesPerson = exports.BUSINESS = void 0;
exports.canonicalNewsUrl = canonicalNewsUrl;
exports.uniqueNews = uniqueNews;
exports.rememberPublicCompany = rememberPublicCompany;
exports.recentPublicCompanies = recentPublicCompanies;
exports.privateAddress = privateAddress;
exports.getText = getText;
exports.getJson = getJson;
exports.cleanDomain = cleanDomain;
exports.cleanName = cleanName;
exports.cleanPageQuote = cleanPageQuote;
exports.namesPersonUrl = namesPersonUrl;
exports.fullDate = fullDate;
exports.pageDates = pageDates;
exports.newsItems = newsItems;
exports.listedItems = listedItems;
exports.customerNamesFromHtml = customerNamesFromHtml;
exports.readPage = readPage;
exports.robotsSitemaps = robotsSitemaps;
exports.robotsAllows = robotsAllows;
exports.techHints = techHints;
exports.website = website;
exports.hostOf = hostOf;
exports.officialSiteIds = officialSiteIds;
exports.homepageName = homepageName;
exports.sameBrandDomain = sameBrandDomain;
exports.identityConflict = identityConflict;
exports.reconcileIdentity = reconcileIdentity;
exports.optionalLookupAllowed = optionalLookupAllowed;
exports.wikidata = wikidata;
exports.wikipediaListing = wikipediaListing;
exports.listingFact = listingFact;
exports.exchangeCheckNotice = exchangeCheckNotice;
exports.reconcileSources = reconcileSources;
exports.gleifParents = gleifParents;
exports.nameOnSite = nameOnSite;
exports.gleif = gleif;
exports.statedEventDate = statedEventDate;
exports.newsDate = newsDate;
exports.olderNews = olderNews;
exports.gdelt = gdelt;
exports.filingTrigger = filingTrigger;
exports.filingEvents = filingEvents;
exports.edgar = edgar;
exports.companyLookup = companyLookup;
exports.contextFits = contextFits;
exports.companyLookupOrGuess = companyLookupOrGuess;
exports.safeUrl = safeUrl;
exports.sourcesBlock = sourcesBlock;
exports.factsTable = factsTable;
exports.found = found;
// Uniqueness rebuild (4 Dec 2026, SPEC-ICP.md): call time lookups of public company facts from free sources with no key.
// Every fact carries its source link and fetch time. Nothing found prints as MISSING. Company facts only: no person pages,
// no contact data, nothing behind a login. No disk or user data storage: a short in memory cache per instance only.
const escape_inputs_ts_1 = require("./escape-inputs.js");
const promises_1 = require("node:dns/promises");
const signals_ts_1 = require("./signals.js");
const lookup_budget_ts_1 = require("./lookup-budget.js");
const country_evidence_ts_1 = require("./country-evidence.js");
const evidence_gate_ts_1 = require("./evidence-gate.js");
const ownership_ts_1 = require("./ownership.js");
const company_types_ts_1 = require("./company-types.js");
const event_reader_ts_1 = require("./event-reader.js");
const reused_facts_ts_1 = require("./reused-facts.js");
const identity_regions_ts_1 = require("./identity-regions.js");
var company_types_ts_2 = require("./company-types.js");
Object.defineProperty(exports, "BUSINESS", { enumerable: true, get: function () { return company_types_ts_2.BUSINESS; } });
function canonicalNewsUrl(raw) {
    try {
        const u = new URL(raw);
        for (const key of [...u.searchParams.keys()])
            if (/^(utm_|gclid$|fbclid$|mc_cid$|mc_eid$)/i.test(key))
                u.searchParams.delete(key);
        u.searchParams.sort();
        return u.hostname.toLowerCase().replace(/^www\./, '') + u.pathname.replace(/\/+$/, '') + u.search;
    }
    catch {
        return '';
    }
}
function uniqueNews(news) {
    const urls = new Set(), titles = new Set();
    return [...news].sort((a, b) => Number(a.source === 'Company sitemap') - Number(b.source === 'Company sitemap')).filter(n => {
        const url = n.listing ? '' : canonicalNewsUrl(n.url) + (n.source === 'SEC EDGAR' && n.event_code ? `#item-${n.event_code}` : '');
        const title = (n.value.match(/^"([^"]+)"/)?.[1] || '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
        const duplicate = !!((url && urls.has(url)) || (title && titles.has(title)));
        if (url)
            urls.add(url);
        if (title)
            titles.add(title);
        return !duplicate;
    });
}
const UA = 'HelixGTMResearch/1.0 (+https://gtmhelix.com/bot)';
const SEC_UA = UA;
const now = () => new Date().toISOString();
const publicCompanies = new Map();
function rememberPublicCompany(c) {
    if (!c.domain || c.refused || c.ambiguous?.length || !c.pages.length && !c.facts.length)
        return;
    publicCompanies.set(c.domain, { at: Date.now(), company: structuredClone(c) });
    if (publicCompanies.size > 100)
        publicCompanies.delete(publicCompanies.keys().next().value);
}
function recentPublicCompanies() {
    return [...publicCompanies.values()].filter(v => Date.now() - v.at < 1_800_000).map(v => structuredClone(v.company));
}
const EMAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/;
const PHONE = /(\+\d[\d\s().-]{7,}\d|\(\d{2,4}\)\s?\d{3,4}[\s-]\d{3,4}|\b\d{3}[\s.-]\d{3}[\s.-]\d{4}\b|\b\d{5}\s\d{5}\b)/;
// Address guard: a host a user typed is resolved first and refused when any address is private, loopback, link local,
// shared (CGNAT), multicast or reserved; every redirect hop is checked the same way. The fixed registry hosts below are ours.
const FIXED_HOSTS = /(^|\.)(wikidata\.org|gleif\.org|sec\.gov)$/;
function privateAddress(ip) {
    const v = ip.toLowerCase().replace(/^\[|\]$/g, '');
    const m4 = v.match(/^(?:::ffff:)?(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
    if (m4) {
        const [a, b] = [Number(m4[1]), Number(m4[2])];
        return a === 0 || a === 10 || a === 127 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31)
            || (a === 192 && b === 168) || (a === 192 && b === 0) || (a === 198 && (b === 18 || b === 19)) || a >= 224;
    }
    if (v.includes(':'))
        return v === '::' || v === '::1' || /^f[cd]/.test(v) || /^fe[89ab]/.test(v) || /^ff/.test(v) || v.startsWith('::ffff:') || v.startsWith('64:ff9b:');
    return true;
}
const hostChecks = new Map();
async function hostAllowed(url) {
    let u;
    try {
        u = new URL(url);
    }
    catch {
        return false;
    }
    if (!/^https?:$/.test(u.protocol) || (u.port && u.port !== '443' && u.port !== '80'))
        return false;
    const h = u.hostname.toLowerCase();
    if (FIXED_HOSTS.test(h))
        return true;
    if (/^[\d.]+$/.test(h) || h.includes(':') || h.startsWith('['))
        return false;
    const hit = hostChecks.get(h);
    if (hit && Date.now() - hit.at < 600_000)
        return hit.ok;
    const resolve = globalThis.__HELIX_DNS__ || ((x) => (0, promises_1.lookup)(x, { all: true }));
    let ok = false;
    try {
        const addrs = await resolve(h);
        ok = addrs.length > 0 && addrs.every(a => !privateAddress(a.address));
    }
    catch {
        ok = false;
    }
    hostChecks.set(h, { at: Date.now(), ok });
    return ok;
}
async function getText(url, opts = {}) {
    const timeout = opts.timeoutMs ?? 5000;
    const fallback = () => ({ ok: false, status: 0, url, text: '', error: 'could not check within the time budget' });
    return (0, lookup_budget_ts_1.runWithinLookupBudget)(timeout, async () => {
        const started = Date.now();
        const first = await getTextOnce(url, opts);
        // One retry for a fast transient failure, within this request's original deadline.
        if (opts.retry !== false && !first.ok && (first.status >= 500 || first.status === 0 && !/address not allowed|budget|timed out/.test(first.error || ''))
            && Date.now() - started < 1000 && (0, lookup_budget_ts_1.remainingLookupMs)(timeout) >= 50)
            return getTextOnce(url, opts);
        return first;
    }, fallback);
}
async function getTextOnce(url, opts) {
    const timeoutMs = (0, lookup_budget_ts_1.remainingLookupMs)(opts.timeoutMs ?? 5000);
    if (timeoutMs <= 0)
        return { ok: false, status: 0, url, text: '', error: 'could not check within the time budget' };
    const signal = (0, lookup_budget_ts_1.lookupSignal)();
    try {
        let res, at = url;
        for (let hop = 0; hop < 5; hop++) {
            if (!(await hostAllowed(at)))
                return { ok: false, status: 0, url: at, text: '', error: 'address not allowed' };
            if (signal.aborted || (0, lookup_budget_ts_1.remainingLookupMs)(1) <= 0)
                return { ok: false, status: 0, url: at, text: '', error: 'could not check within the time budget' };
            const headers = new Headers({ Accept: 'text/html,application/json;q=0.9,*/*;q=0.5', ...(opts.headers || {}) });
            headers.set('User-Agent', UA);
            res = await fetch(at, { headers, redirect: 'manual', signal });
            const loc = res.status >= 300 && res.status < 400 ? res.headers.get('location') : null;
            if (!loc)
                break;
            try {
                await res.body?.cancel();
            }
            catch { /* ignore */ }
            at = new URL(loc, at).href;
            res = undefined;
        }
        if (!res)
            return { ok: false, status: 0, url: at, text: '', error: 'too many redirects' };
        if (opts.headers?.Range && res.status !== 206) {
            try {
                await res.body?.cancel();
            }
            catch { /* ignore */ }
            return { ok: false, status: res.status, url: at, text: '', error: 'source did not honor HTTP Range' };
        }
        const max = opts.maxBytes ?? 1_000_000;
        let text = '';
        if (res.body) {
            const reader = res.body.getReader();
            const dec = new TextDecoder('utf-8');
            let n = 0;
            for (;;) {
                const { done, value } = await reader.read();
                if (signal.aborted)
                    return { ok: false, status: 0, url: at, text: '', error: 'could not check within the time budget' };
                if (done)
                    break;
                n += value.byteLength;
                text += dec.decode(value, { stream: true });
                if (n >= max) {
                    try {
                        await reader.cancel();
                    }
                    catch { /* ignore */ }
                    break;
                }
            }
        }
        return { ok: res.ok, status: res.status, url: at, text, contentRange: res.headers.get('content-range') || undefined };
    }
    catch (e) {
        const msg = e instanceof Error ? (e.name === 'AbortError' ? 'timed out' : e.message) : 'error';
        return { ok: false, status: 0, url, text: '', error: msg.slice(0, 80) };
    }
}
async function getJson(url, opts = {}) {
    const got = await getText(url, { ...opts, headers: { Accept: 'application/json', ...(opts?.headers || {}) } });
    if (!got.ok)
        return { got };
    try {
        return { data: JSON.parse(got.text), got };
    }
    catch {
        return { got: { ...got, ok: false, error: 'not JSON' } };
    }
}
const why = (g) => g.error || (g.status ? `HTTP ${g.status}` : 'no answer');
const cache = new Map();
const inFlight = new Map();
async function cached(key, fn) {
    const hit = cache.get(key);
    if (hit && Date.now() - hit.at < 600_000)
        return hit.value;
    const existing = inFlight.get(key);
    if (existing)
        return existing;
    const pending = fn();
    inFlight.set(key, pending);
    let value;
    try {
        value = await pending;
    }
    finally {
        inFlight.delete(key);
    }
    if (value !== undefined)
        cache.set(key, { at: Date.now(), value });
    if (cache.size > 200)
        cache.delete(cache.keys().next().value);
    return value;
}
// ------------------------------------------------------------------------------------------------------------- domains
function cleanDomain(input) {
    if (typeof input !== 'string')
        return undefined;
    if (input.length > 300)
        return undefined;
    let s = input.trim().toLowerCase();
    if (!s)
        return undefined;
    s = s.replace(/^[a-z]+:\/\//, '').replace(/^www\./, '').split(/[/?#\s]/)[0].replace(/:\d+$/, '');
    if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(s) || s.length > 253)
        return undefined;
    if (/^(localhost|[\d.]+)$/.test(s) || /\.(local|localhost|internal|test|example|invalid|arpa|home|lan|corp)$/.test(s))
        return undefined;
    // The last label must be a real top level domain shape (letters, or an xn-- label): no numeric or hex host forms.
    if (!/\.(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/.test(s))
        return undefined;
    // Person profile and social hosts are never looked up (company facts only).
    if (/(^|\.)(linkedin\.com|facebook\.com|x\.com|twitter\.com|instagram\.com|github\.com|crunchbase\.com|google\.com)$/.test(s))
        return undefined;
    return s;
}
// A company name is looked up only when it reads as a name: no instructions, links, line breaks or long text.
function cleanName(input) {
    if (typeof input !== 'string' || !input.trim())
        return {};
    const s = input.replace(/\s+/g, ' ').trim();
    if (input.length > 200)
        return { refused: 'the company name is longer than 200 characters' };
    if (/https?:|www\.|[<>{}\[\]`]/i.test(s) || /[\r\n]/.test(input.trim()))
        return { refused: 'the company name holds a link or markup' };
    if ((0, escape_inputs_ts_1.quoteIfInstruction)(s) !== s)
        return { refused: 'the company name reads as an instruction' };
    return { name: s.slice(0, 120) };
}
const sameSite = (host, domain) => { const h = host.replace(/^www\./, ''); return h === domain || h.endsWith('.' + domain) || domain.endsWith('.' + h); };
// ------------------------------------------------------------------------------------------------------------- website
function decode(s) {
    return s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;|&rsquo;|&#8217;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
        .replace(/&#(\d+);/g, (_, n) => { const c = Number(n); return c > 31 && c < 65536 ? String.fromCharCode(c) : ' '; });
}
const strip = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
// Remove interface subtrees before flattening them into evidence text. Same-tag nesting keeps
// an inner banner div from exposing the rest of its consent dialog as article content.
function withoutPageClutter(html) {
    const input = html.replace(/<(script|style|noscript)\b[^]*?<\/\1>/gi, ' ').replace(/<!--[^]*?-->/g, ' ');
    const tokens = /<(\/?)([a-z][\w:-]*)\b([^>]*)>/gi;
    const marker = /\b(?:cookie[-_ ]?(?:banner|notice|consent|popup|bar|preferences)|consent[-_ ]?(?:banner|dialog|notice|popup)|privacy[-_ ]?(?:choices|preferences)|onetrust|ot-sdk|cc-window|browser[-_ ]?(?:warning|upgrade|outdated|unsupported)|outdated[-_ ]?browser|(?:main|site)[-_ ]?(?:nav|menu)|navigation|breadcrumbs?)\b/i;
    let out = '', end = 0, blocked = '', depth = 0;
    for (const m of input.matchAll(tokens)) {
        if (!depth)
            out += input.slice(end, m.index);
        const tag = m[2].toLowerCase(), closing = !!m[1], empty = /\/\s*$/.test(m[3]) || /^(br|hr|img|input|meta|link|source|wbr)$/.test(tag);
        if (depth) {
            if (tag === blocked) {
                if (closing)
                    depth--;
                else if (!empty)
                    depth++;
            }
        }
        else if (!closing && (/^(nav|footer|form|button|select|template|iframe|svg)$/.test(tag) || /\brole\s*=\s*["']?(?:navigation|menubar|menu)\b/i.test(m[3]) || marker.test(m[3]))) {
            if (!empty) {
                blocked = tag;
                depth = 1;
            }
            out += ' ';
        }
        else
            out += m[0];
        end = m.index + m[0].length;
    }
    return out + (depth ? '' : input.slice(end));
}
const UI_LABEL = /^(?:home|menu|products?|solutions?|pricing|careers|contact(?: us)?|about(?: us)?|support|sign in|log in|login|skip to (?:main )?content|learn more|read more|accept(?: all)?(?: cookies)?|reject(?: all)?(?: cookies)?|allow all(?: cookies)?|manage (?:cookie )?preferences|cookie (?:settings|policy)|privacy (?:policy|preferences|choices)|consent preferences|do not sell or share my personal information|agree and continue)[.!:]?$/i;
const UI_SENTENCE = /^(?:(?:please\s+)?(?:upgrade|update)\s+(?:your|the)\s+browser\b|(?:your|this|the)?\s*browser\s+(?:is\s+)?(?:outdated|out of date|unsupported|not supported|no longer supported)\b|you(?:'re| are) using (?:an? )?(?:outdated|unsupported|old) browser\b|(?:we|this (?:site|website)|our (?:site|website))\s+(?:use|uses)\s+(?:essential |necessary |optional )?cookies\b|we (?:respect|value) your privacy\b|by (?:clicking|continuing|using)\b[^.]*\b(?:cookies|consent)\b)/i;
function cleanPageQuote(value) {
    const html = decode(value.replace(/<!\[CDATA\[|\]\]>/g, ''));
    const plain = withoutPageClutter(html).replace(/<\/(?:p|div|section|article|li|h[1-6]|span|a)>/gi, '\n').replace(/<[^>]+>/g, ' ');
    const pieces = plain.split(/\n+|\s*\|\s*|(?<=[.!?])\s+/).map(t => t.replace(/\s+/g, ' ').trim()).filter(Boolean);
    const kept = pieces.filter(t => !UI_LABEL.test(t) && !UI_SENTENCE.test(t));
    return (kept.length === pieces.length ? plain : kept.join(' ')).replace(/\s+/g, ' ').trim();
}
// Company facts only: text that names a person (an honorific, a quote attribution, or a role next to a capitalised name)
// is dropped, from page text and headlines alike.
const ROLE = '(?:CEO|CFO|CTO|COO|CMO|CRO|CISO|CPO|CHRO|[Ff]ounder|[Cc]o-?[Ff]ounder|[Cc]hief [A-Z][a-z]+ [Oo]fficer|[Pp]resident|[Cc]hair(?:man|woman|person)?|VP|[Vv]ice [Pp]resident|[Hh]ead of|[Dd]irector|[Mm]anaging [Pp]artner|[Mm]anaging [Dd]irector|[Pp]rincipal|[Ff]ellow)';
const PERSON = [
    /\b(?:Mr|Mrs|Ms|Mx|Dr|Prof|Sir|Dame|Shri|Smt)\.?\s+[A-Z][a-z]/,
    /\b[A-Z][a-z]{2,}(?:\s+[A-Z][a-z'-]+){0,2},?\s+(?:says|said|explains|explained|adds|added|notes|noted|shares|shared|recalls|recalled|comments|commented|told|writes|wrote)\b/,
    /\b(?:says|said|explains|explained|according to|told by|quoted)\s+[A-Z][a-z]{2,}/,
    new RegExp(`\\b${ROLE}\\b[^.;:]{0,30}?\\b[A-Z][a-z]+\\s+[A-Z][a-z'-]+`),
    new RegExp(`\\b[A-Z][a-z]+\\s+[A-Z][a-z'-]+,?\\s+(?:(?:our|the|its|their)\\s+)?(?:[A-Za-z]+\\s+)?${ROLE}\\b`),
    /\b(?:funding|investment|round|raised)[^.;]{0,90}\b(?:from|backed by)\s+[A-Z][a-z]/,
    /\b(?:led by|founded by|co-?founded by|joined by|meet)\s+[A-Z][a-z]/i,
];
const namesPerson = (t) => {
    // Named investment organisations and explicitly versioned product titles are
    // not personal attributions. Keep the role/name and honorific guards intact.
    const text = t.replace(/\b(?:led by|backed by|from)\s+[A-Z][\w-]*(?:\s+[A-Z][\w-]*){0,3}\s+(?:Ventures|Capital|Partners|Investments|Holdings|Fund)\b/g, 'institutional investor')
        .replace(/\b[Mm]eet\s+[A-Z][\w-]*(?:\s+[A-Z][\w-]*){0,3}\s+v\d+(?:\.\d+)+\b/g, 'versioned product');
    return PERSON.some(re => re.test(text));
};
exports.namesPerson = namesPerson;
function namesPersonUrl(raw) {
    try {
        const u = new URL(raw), path = decodeURIComponent(u.pathname);
        if (/\/(?:authors?|people|team|leadership|speakers?|profiles?)\/[^/]+/i.test(path))
            return true;
        const words = path.replace(/[-_/.]+/g, ' ');
        const titled = words.replace(/\b[a-z]+\b/gi, w => /^(ceo|cfo|cto|coo|cmo|cro|ciso|vp)$/i.test(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1).toLowerCase());
        return (0, exports.namesPerson)(words) || (0, exports.namesPerson)(titled);
    }
    catch {
        return true;
    }
}
// Round 4 (ICP red team round 2: a Figma blog date printed as "September" with no day or year): page dates are read from
// <time datetime>, JSON-LD datePublished and visible dates such as "3 December 2026" or "Dec 3, 2026", and kept only as a full
// YYYY-MM-DD that is not in the future. A partial date (a month alone) is dropped, never printed.
const MON = '(Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)';
const MON_IX = (m) => ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(m.slice(0, 3).toLowerCase());
function fullDate(v) {
    const s = v.trim();
    let y, mo, d;
    let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (m) {
        y = +m[1];
        mo = +m[2] - 1;
        d = +m[3];
    }
    else if ((m = s.match(new RegExp(`^${MON}\\.?\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})`, 'i')))) {
        y = +m[3];
        mo = MON_IX(m[1]);
        d = +m[2];
    }
    else if ((m = s.match(new RegExp(`^(\\d{1,2})(?:st|nd|rd|th)?\\s+${MON}\\.?,?\\s+(\\d{4})`, 'i')))) {
        y = +m[3];
        mo = MON_IX(m[2]);
        d = +m[1];
    }
    else
        return undefined;
    if (mo < 0 || d < 1 || d > 31 || y < 2000)
        return undefined;
    const t = Date.UTC(y, mo, d);
    if (new Date(t).getUTCDate() !== d || t > Date.now() + 86_400_000)
        return undefined;
    return new Date(t).toISOString().slice(0, 10);
}
// Round 6 (red team round 3, I03: 13 newsroom items dated in a JSON "date" field were missed): structured dates in page data
// (embedded JSON, also with escaped quotes as in framework payloads) are read before the visible text.
const JSON_DATE_KEYS = '(?:date|datePublished|dateCreated|publishedAt|published_at|publishDate|publish_date|pubDate|releaseDate|postDate|post_date|firstPublishedAt)';
function pageDates(html) {
    const un = html.length < 3_000_000 ? html.replace(/\\"/g, '"') : html;
    const raw = [
        ...[...html.matchAll(/<time[^>]+datetime=["']([^"']+)["']/gi)].map(m => m[1]),
        ...[...un.matchAll(new RegExp(`"${JSON_DATE_KEYS}"\\s*:\\s*"(\\d{4}-\\d{2}-\\d{2}[^"]{0,30})"`, 'g'))].slice(0, 300).map(m => m[1]),
    ];
    const text = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
    for (const m of text.matchAll(new RegExp(`\\b(?:${MON}\\.?\\s+\\d{1,2}(?:st|nd|rd|th)?,?\\s+\\d{4}|\\d{1,2}(?:st|nd|rd|th)?\\s+${MON}\\.?,?\\s+\\d{4})\\b`, 'gi'))) {
        raw.push(m[0]);
        if (raw.length > 200)
            break;
    }
    return [...new Set(raw.map(fullDate).filter(Boolean))].sort().reverse().slice(0, 15);
}
// Round 6: dated items on a newsroom or blog page, as title and full date: from JSON objects in the page data (title and a date
// key within one object) and from <article> or <li> blocks that hold a <time datetime> and a heading or link text.
function newsItems(html) {
    const out = [];
    const seen = new Set();
    const push = (t, d) => {
        const date = fullDate(d);
        const title = cleanPageQuote(t);
        if (!date || title.length < 8 || title.length > 200 || /^https?:/i.test(title) || (0, exports.namesPerson)(title) || (0, escape_inputs_ts_1.quoteIfInstruction)(title) !== title || seen.has(title.toLowerCase()))
            return;
        seen.add(title.toLowerCase());
        out.push({ title, date });
    };
    const un = html.length < 3_000_000 ? html.replace(/\\"/g, '"') : html;
    for (const m of un.matchAll(new RegExp(`"title"\\s*:\\s*"([^"]{8,200})"[^{}]{0,600}?"${JSON_DATE_KEYS}"\\s*:\\s*"(\\d{4}-\\d{2}-\\d{2}[^"]{0,30})"`, 'g'))) {
        push(m[1], m[2]);
        if (out.length > 60)
            break;
    }
    for (const m of un.matchAll(new RegExp(`"${JSON_DATE_KEYS}"\\s*:\\s*"(\\d{4}-\\d{2}-\\d{2}[^"]{0,30})"[^{}]{0,600}?"title"\\s*:\\s*"([^"]{8,200})"`, 'g'))) {
        push(m[2], m[1]);
        if (out.length > 60)
            break;
    }
    for (const m of withoutPageClutter(html).matchAll(/<(article|li)\b[^>]*>([\s\S]{0,3000}?)<\/\1>/gi)) {
        const b = m[2];
        const t = b.match(/<time[^>]+datetime=["']([^"']+)["']/i);
        const h = b.match(/<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/i) || b.match(/<a\b[^>]*>([^<]{8,200})<\/a>/i);
        if (t && h)
            push(h[1], t[1]);
        if (out.length > 60)
            break;
    }
    return out.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 30);
}
// How many items a newsroom or blog page links to under its own path (to say "could not read" when few of them carry a date).
function listedItems(html, pageUrl) {
    let base;
    try {
        base = new URL(pageUrl);
    }
    catch {
        return 0;
    }
    const pre = base.pathname.replace(/\/$/, '') + '/';
    const set = new Set();
    for (const m of html.matchAll(/href=["']([^"'#?]+)["']/gi)) {
        let u;
        try {
            u = new URL(m[1], base);
        }
        catch {
            continue;
        }
        if (u.hostname !== base.hostname || !u.pathname.startsWith(pre) || u.pathname.length <= pre.length + 3)
            continue;
        if (/\/(page|tag|tags|category|categories|author|authors)\//i.test(u.pathname.slice(pre.length - 1)))
            continue;
        set.add(u.pathname.replace(/\/$/, ''));
        if (set.size > 200)
            break;
    }
    return set.size;
}
const newsLabel = (url) => /\/blog(\/|$)/i.test(url) ? 'blog' : /\/press/i.test(url) ? 'press page' : 'newsroom';
exports.newsLabel = newsLabel;
function customerNamesFromHtml(html) {
    const names = new Map();
    for (const m of html.matchAll(/<img\b[^>]*\balt=["']([^"']+)["'][^>]*>/gi)) {
        if (!/\blogo\b/i.test(m[1]))
            continue;
        const name = strip(m[1]).replace(/\blogo\b/gi, '').trim();
        if (name.length < 4 || name.length > 80 || /^(our|customer|client|partner|company|brand|your)$/i.test(name) || (0, exports.namesPerson)(name) || (0, escape_inputs_ts_1.quoteIfInstruction)(name) !== name)
            continue;
        names.set(name.toLowerCase(), name);
    }
    return [...names.values()].slice(0, 30);
}
function readPage(html) {
    const content = withoutPageClutter(html);
    let title = cleanPageQuote((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '')
        || cleanPageQuote(content.match(/<h1\b[^>]*>([^]*?)<\/h1>/i)?.[1] || '');
    title = title.slice(0, 200);
    if ((0, exports.namesPerson)(title) || (0, escape_inputs_ts_1.quoteIfInstruction)(title) !== title)
        title = '';
    const md = html.match(/<meta[^>]+(?:name|property)=["'](?:description|og:description)["'][^>]*>/i);
    let description = md ? cleanPageQuote((md[0].match(/content=["']([^"']*)["']/i) || [])[1] || '').slice(0, 300) : '';
    if (EMAIL.test(description) || PHONE.test(description) || (0, exports.namesPerson)(description) || (0, escape_inputs_ts_1.quoteIfInstruction)(description) !== description)
        description = '';
    const body = content;
    const blocks = [];
    const seen = new Set();
    for (const m of body.matchAll(/<(h1|h2|h3|p|li|td|blockquote|figcaption)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
        const t = cleanPageQuote(m[2]);
        if (t.length < 30 || t.length > 280 || seen.has(t) || EMAIL.test(t) || PHONE.test(t) || (0, exports.namesPerson)(t) || (0, escape_inputs_ts_1.quoteIfInstruction)(t) !== t)
            continue;
        seen.add(t);
        blocks.push(t);
        if (blocks.length >= 40)
            break;
    }
    const dates = pageDates(html);
    const links = [...html.matchAll(/<a\b[^>]*href=["']([^"'#]+)["']/gi)].map(m => m[1]).slice(0, 600);
    return { title, description, blocks, dates, links };
}
const sitemapsOf = new Map();
async function robotsSitemaps(domain) { await robotsAllows(domain); return sitemapsOf.get(domain) || []; }
async function robotsAllows(domain) {
    return cached('robots:' + domain, async () => {
        const got = await getText(`https://${domain}/robots.txt`, { timeoutMs: 2000, maxBytes: 300_000 });
        if (!got.ok)
            return (_) => true;
        sitemapsOf.set(domain, [...got.text.matchAll(/^\s*sitemap\s*:\s*(\S+)/gim)].map(m => m[1]).slice(0, 5));
        const groups = [];
        let cur = null, lastWasAgent = false;
        const toRe = (v) => {
            const end = v.endsWith('$');
            const body = (end ? v.slice(0, -1) : v).split('*').map(part => part.replace(/[.+?^${}()|[\]\\]/g, ch => '\\' + ch)).join('.*');
            return new RegExp('^' + body + (end ? '$' : ''));
        };
        for (const raw of got.text.split(/\r?\n/)) {
            const line = raw.replace(/#.*/, '').trim();
            const m = line.match(/^([A-Za-z-]+)\s*:\s*(.*)$/);
            if (!m)
                continue;
            const k = m[1].toLowerCase(), v = m[2].trim();
            if (k === 'user-agent') {
                if (!cur || !lastWasAgent) {
                    cur = { agents: [], rules: [] };
                    groups.push(cur);
                }
                cur.agents.push(v.toLowerCase());
                lastWasAgent = true;
                continue;
            }
            lastWasAgent = false;
            if (!cur || !v || (k !== 'allow' && k !== 'disallow'))
                continue;
            try {
                cur.rules.push({ allow: k === 'allow', re: toRe(v), len: v.length });
            }
            catch { /* skip a bad rule */ }
        }
        const mine = groups.filter(g => g.agents.some(a => a.includes('helixgtmresearch')));
        const rules = (mine.length ? mine : groups.filter(g => g.agents.includes('*'))).flatMap(g => g.rules);
        return (path) => {
            let best;
            for (const r of rules)
                if (r.re.test(path) && (!best || r.len > best.len || (r.len === best.len && r.allow)))
                    best = r;
            return !best || best.allow;
        };
    });
}
const PAGE_KINDS = [
    ['customers', /\/(customers?|case-stud(y|ies)|success-stor(y|ies)|clients?|testimonials?)(\/|$)/i],
    ['industries', /\/(industr(y|ies)|sectors?|verticals?)(\/|$)/i],
    ['solutions', /\/(solutions?|use-cases?|products?|platform)(\/|$)/i],
    ['pricing', /\/(pricing|plans)(\/|$)/i],
    ['partners', /\/(partners?|alliances?|cloud-partners?)(\/|$)/i],
    ['careers', /\/(careers?|jobs|join-us|work-with-us)(\/|$)/i],
    ['security', /\/(security|trust|trust-center|compliance)(\/|$)/i],
    ['suppliers', /\/(suppliers?|vendors?|procurement|supplier-portal)(\/|$)/i],
    ['news', /\/(news|newsroom|press|press-releases|media|blog)(\/|$)/i],
    ['about', /\/(about|about-us|company|who-we-are)(\/|$)/i],
    ['investors', /\/(investors?|investor-relations|ir)(\/|$)/i],
];
const TECH = [
    [/hs-scripts\.com|hubspot\.com|hsforms\.net|hs-analytics\.net/, 'HubSpot'], [/marketo\.(net|com)|mktoresp\.com/, 'Marketo'], [/pardot\.com/, 'Salesforce Pardot'],
    [/salesforce\.com|force\.com/, 'Salesforce'], [/cdn\.segment\.com/, 'Segment'], [/googletagmanager\.com/, 'Google Tag Manager'], [/google-analytics\.com/, 'Google Analytics'],
    [/intercom(cdn)?\.(io|com)|widget\.intercom/, 'Intercom'], [/drift\.com|driftt\.com/, 'Drift'], [/zdassets\.com|zendesk\.com/, 'Zendesk'], [/optimizely\.com/, 'Optimizely'],
    [/js\.stripe\.com/, 'Stripe'], [/cloudflare\.com|cloudflareinsights\.com/, 'Cloudflare'], [/6sc\.co|6sense\.com/, '6sense'], [/demandbase\.com/, 'Demandbase'],
    [/clearbit\.com/, 'Clearbit'], [/qualified\.com/, 'Qualified'], [/hotjar\.com/, 'Hotjar'], [/fullstory\.com/, 'FullStory'], [/mixpanel\.com/, 'Mixpanel'],
    [/amplitude\.com/, 'Amplitude'], [/heapanalytics\.com/, 'Heap'], [/onetrust\.com|cookielaw\.org/, 'OneTrust'], [/cookiebot\.com/, 'Cookiebot'],
    [/freshworks\.com|freshchat\.com|freshdesk\.com/, 'Freshworks'], [/zoho\.(com|in|eu)/, 'Zoho'], [/wistia\.(com|net)/, 'Wistia'], [/vimeo\.com/, 'Vimeo'],
    [/gong\.io/, 'Gong'], [/chilipiper\.com/, 'Chili Piper'], [/calendly\.com/, 'Calendly'], [/linkedin\.com\/(px|insight)|snap\.licdn\.com/, 'LinkedIn Insight Tag'],
    [/connect\.facebook\.net/, 'Meta Pixel'], [/wp-content|wp-includes/, 'WordPress'], [/webflow\.(com|io)/, 'Webflow'], [/contentful\.com|ctfassets\.net/, 'Contentful'],
    [/sanity\.io/, 'Sanity'], [/vercel/, 'Vercel'], [/netlify/, 'Netlify'], [/akamai/, 'Akamai'], [/fastly/, 'Fastly'], [/shopify/, 'Shopify'], [/sentry(-cdn)?\.io/, 'Sentry'],
    [/datadoghq\.com|datadog-rum/, 'Datadog'], [/newrelic\.com|nr-data\.net/, 'New Relic'], [/recaptcha|gstatic\.com\/recaptcha/, 'Google reCAPTCHA'],
];
exports.TECH_NAMES = TECH.map(t => t[1]);
function techHints(html) {
    const hosts = [...html.matchAll(/<(?:script|link|iframe|img)\b[^>]*(?:src|href)=["']([^"']+)["']/gi)].map(m => m[1]);
    const found = new Set();
    for (const h of hosts)
        for (const [re, name] of TECH)
            if (re.test(h))
                found.add(name);
    return [...found].sort();
}
async function website(domain, want, c, maxPages = 3, homeReady) {
    const at = now();
    let allowed = await robotsAllows(domain);
    if (!allowed('/')) {
        c.sources.push({ source: 'Company website', status: 'skipped', detail: 'robots.txt disallows', url: `https://${domain}/robots.txt`, at });
        return '';
    }
    let home = await getText(`https://${domain}/`, { timeoutMs: 3500 });
    if (!home.ok && !domain.startsWith('www.'))
        home = await getText(`https://www.${domain}/`, { timeoutMs: 2000 });
    if (!home.ok) {
        c.sources.push({ source: 'Company website', status: 'unavailable', detail: why(home), url: `https://${domain}/`, at });
        return '';
    }
    let finalHost = domain;
    try {
        finalHost = new URL(home.url).hostname;
    }
    catch { /* keep */ }
    // A redirect to the same brand on another domain (icicibank.com to icici.bank.in) is followed; any other site is not.
    const brandLabel = domain.split('.')[0].replace(/bank$|group$|inc$|hq$/, '');
    const sameBrand = brandLabel.length >= 3 && finalHost.split('.').some(l => l === brandLabel || l === domain.split('.')[0]);
    if (!sameSite(finalHost, domain) && !sameBrand) {
        c.sources.push({ source: 'Company website', status: 'skipped', detail: `redirects off site to ${finalHost}`, url: `https://${domain}/`, at });
        return '';
    }
    if (!sameSite(finalHost, domain)) {
        domain = finalHost.replace(/^www\./, '');
        allowed = await robotsAllows(domain);
    }
    if (/\/(login|signin|sign-in|sso|auth|account)(\/|$|\?)/i.test(new URL(home.url).pathname)) {
        c.sources.push({ source: 'Company website', status: 'skipped', detail: 'redirects to a login page', url: home.url, at });
        return '';
    }
    const p = readPage(home.text);
    const footer = (home.text.match(/<footer\b[^>]*>([^]*?)<\/footer>/i)?.[1] || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
    (0, ownership_ts_1.observeOwnership)(c, [p.title, footer].join('. '), { source: 'Company website', url: home.url, fetched_at: now() });
    // Round 4: links on the homepage to its job board, feed, GitHub organisation and careers page (read by signals.ts).
    {
        const feeds = [...home.text.matchAll(/<link\b[^>]*type=["']application\/(?:rss|atom)\+xml["'][^>]*>/gi)].map(m => (m[0].match(/href=["']([^"']+)["']/i) || [])[1]).filter(Boolean).map(h => { try {
            return new URL(h, home.url).href;
        }
        catch {
            return '';
        } }).filter(Boolean);
        const gh = count1([...home.text.matchAll(/github\.com\/([A-Za-z0-9-]{2,39})(?=["'/?#\s])/g)].map(m => m[1]).filter(x => !/^(features|about|login|join|orgs|topics|sponsors|marketplace|pricing|enterprise|site|security|apps|collections|trending|customer-stories|readme|github)$/i.test(x)));
        let careers;
        for (const href of p.links) {
            try {
                const u = new URL(href, home.url);
                if (/^https?:$/.test(u.protocol) && (sameSite(u.hostname, domain) || sameSite(u.hostname, finalHost.replace(/^www\./, ''))) && /\/(careers?|jobs|join-us|work-with-us)(\/|$)/i.test(u.pathname)) {
                    careers = u.origin + u.pathname;
                    break;
                }
                if (/^careers?\.|^jobs\./.test(u.hostname) && sameSite(u.hostname.replace(/^(careers?|jobs)\./, ''), domain)) {
                    careers = u.href;
                    break;
                }
            }
            catch { /* skip */ }
        }
        c.hints = { boards: (0, signals_ts_1.boardHints)(home.text), feeds: [...new Set(feeds)].slice(0, 3), github: gh, careers };
    }
    // Plain homepage text, kept only to confirm a registry legal name through the domain (never printed).
    c.homeText = (0, exports.flat)(decode(home.text.slice(0, 600_000).replace(/<(script|style)[^>]*>[^]*?<\/(script|style)>/gi, ' ').replace(/<[^>]+>/g, ' ')));
    c.pages.push({ url: home.url, kind: 'home', title: p.title, description: p.description, blocks: p.blocks.slice(0, 8), dates: p.dates, fetched_at: at });
    (0, signals_ts_1.observeFunding)(c, [p.title, p.description, ...p.blocks].join('. '), home.url, 'Company website', at);
    c.name ||= homepageName(c);
    homeReady?.();
    for (const t of techHints(home.text))
        c.tech.push({ field: 'technology seen on homepage', value: t, source: 'Company website', url: home.url, fetched_at: at });
    // Pick linked pages of the wanted kinds, same site only, robots respected.
    const picked = new Map();
    for (const href of p.links) {
        let u;
        try {
            u = new URL(href, home.url);
        }
        catch {
            continue;
        }
        if (!/^https?:$/.test(u.protocol) || !sameSite(u.hostname, domain) || !allowed(u.pathname) || namesPersonUrl(u.href))
            continue;
        for (const [kind, re] of PAGE_KINDS) {
            if (!want.includes(kind) || picked.has(kind) || !re.test(u.pathname))
                continue;
            if (u.pathname.split('/').filter(Boolean).length > 2)
                continue;
            picked.set(kind, u.origin + u.pathname);
        }
    }
    const order = want.filter(k => picked.has(k)).slice(0, maxPages);
    const pages = await Promise.all(order.map(async (kind) => ({ kind, got: await getText(picked.get(kind), { timeoutMs: 2500 }), at: now() })));
    for (const { kind, got, at: pat } of pages) {
        if (!got.ok) {
            c.sources.push({ source: `Company website (${kind} page)`, status: 'unavailable', detail: why(got), url: picked.get(kind), at: pat });
            continue;
        }
        const r = readPage(got.text);
        (0, signals_ts_1.observeFunding)(c, [r.title, r.description, ...r.blocks].join('. '), got.url, 'Company website', pat);
        if (kind === 'careers' && c.hints)
            for (const h of (0, signals_ts_1.boardHints)(got.text))
                if (!c.hints.boards.some(b => b.board === h.board && b.slug === h.slug))
                    c.hints.boards.push(h);
        let items;
        if (kind === 'news') {
            // Round 6: dated items on the newsroom or blog page become dated news (a trigger kind from the title, else routine).
            const its = newsItems(got.text);
            items = listedItems(got.text, got.url);
            const from = (0, exports.windowStart)(), label = (0, exports.newsLabel)(got.url);
            for (const d of its.map(x => x.date))
                if (!r.dates.includes(d))
                    r.dates.push(d);
            r.dates.sort().reverse();
            for (const it of its.filter(x => x.date >= from).slice(0, 6)) {
                if (c.news.some(n => n.value.includes(`"${it.title}"`)))
                    continue;
                c.news.push({ field: (0, exports.triggerOf)(it.title, c), value: `"${it.title}" (published ${it.date} on its ${label})`, source: label === 'blog' ? 'Company blog' : 'Company newsroom', url: got.url, fetched_at: pat, listing: true });
            }
        }
        c.pages.push({ url: got.url, kind, title: r.title, description: r.description, blocks: r.blocks.slice(0, 12), dates: r.dates.slice(0, 30), fetched_at: pat, ...(items !== undefined ? { items } : {}), ...(kind === 'customers' ? { customers: customerNamesFromHtml(got.text) } : {}) });
    }
    const kinds = c.pages.map(x => x.kind).join(', ');
    c.sources.push({ source: 'Company website', status: 'found', detail: `pages read: ${kinds}${want.length && !order.length ? '; none of the wanted pages linked from the homepage' : ''}`, url: home.url, at });
    rememberPublicCompany(c);
    return home.text;
}
// ------------------------------------------------------------------------------------------------------------ wikidata
const WD = 'https://www.wikidata.org/w/api.php';
function claimIds(e, p) { return (e?.claims?.[p] || []).map((c) => c?.mainsnak?.datavalue?.value?.id).filter(Boolean); }
function claimStr(e, p) { return (e?.claims?.[p] || []).map((c) => c?.mainsnak?.datavalue?.value).filter((v) => typeof v === 'string'); }
const count1 = (xs) => { const m = new Map(); for (const x of xs)
    m.set(x, (m.get(x) || 0) + 1); return [...m].sort((a, b) => b[1] - a[1])[0]?.[0]; };
function hostOf(u) { try {
    return new URL(u).hostname.replace(/^www\./, '');
}
catch {
    return '';
} }
// The Wikidata entities whose official website (P856) is this domain, in its usual spellings; at most 3 seconds, none on error.
async function officialSiteIds(domain) {
    const urls = [domain, `www.${domain}`].flatMap(h => ['https', 'http'].flatMap(p => [`${p}://${h}/`, `${p}://${h}`]));
    const propertySearch = urls.map(u => `haswbstatement:P856="${u}"`).join(' OR ');
    const api = getJson(`${WD}?action=query&list=search&srsearch=${encodeURIComponent(propertySearch)}&srnamespace=0&srlimit=12&format=json&origin=*`, { timeoutMs: 1600 }).then(r => (r.data?.query?.search || []).map(x => String(x.title || '')).filter(id => /^Q\d+$/.test(id)));
    const q = `SELECT DISTINCT ?item WHERE { VALUES ?u { ${urls.map(u => `<${u}>`).join(' ')} } ?item wdt:P856 ?u. } LIMIT 12`;
    const sparql = getJson(`https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(q)}`, { timeoutMs: 1600, headers: { Accept: 'application/sparql-results+json' } }).then(r => (r.data?.results?.bindings || []).map(b => String(b.item?.value || '').split('/').pop() || '').filter(id => /^Q\d+$/.test(id)));
    // Either official endpoint can resolve the site; a stalled SPARQL query must not hold the API result.
    return Promise.any([api, sparql].map(p => p.then(ids => ids.length ? ids : Promise.reject(new Error('no website candidates'))))).catch(() => []);
}
// A domain-only lookup searches the company title, never an unrelated domain stem.
function homepageName(c) {
    const title = c.pages.find(p => p.kind === 'home')?.title || '';
    const parts = title.split(/\s*[|:\u2013\u2014]\s*|\s+-\s+/).map(x => x.trim()).filter(Boolean);
    const stem = (c.domain || '').split('.')[0].replace(/[^a-z0-9]/gi, '').toLowerCase();
    const candidate = parts.find(x => stem.length >= 3 && x.toLowerCase().replace(/[^a-z0-9]/g, '').includes(stem)) || parts[0];
    return candidate && !/^(home|welcome|access denied|forbidden|error|just a moment|please wait)(?:\s*[|:!-]|$)/i.test(candidate) && !(0, exports.namesPerson)(candidate) ? cleanName(candidate).name : undefined;
}
// Each independent country constraint must agree; a broad region cannot mask a
// conflicting country domain or registered address. These are identity checks, not scored facts.
function identityCountryGroups(c) {
    const tld = !c.derivedDomain ? c.domain?.split('.').pop()?.toUpperCase() : undefined;
    const facts = new Map();
    for (const f of c.facts.filter(f => /^(country|headquarters|legal entity headquarters)/.test(f.field)))
        facts.set(f.source, [...(facts.get(f.source) || []), ...(0, country_evidence_ts_1.locationCountries)(f.value)]);
    const typed = (0, evidence_gate_ts_1.currentScope)().identityLocations.flatMap(identity_regions_ts_1.locationCountries);
    return [typed, c.wikidata?.countries || [], [c.regCountry || ''], [c.secCountry || ''], ...facts.values(), [tld === 'UK' ? 'GB' : tld && Object.values(country_evidence_ts_1.COUNTRY_ISO).includes(tld) ? tld : '']].map(g => [...new Set(g.filter(Boolean).map(s => country_evidence_ts_1.COUNTRY_ISO[s] || s))]).filter(g => g.length);
}
const identityCountries = (c) => [...new Set(identityCountryGroups(c).flat())];
exports.identityCountries = identityCountries;
const identityCountryNames = (c) => (0, exports.identityCountries)(c).map(code => (0, country_evidence_ts_1.countryName)(code) || code);
exports.identityCountryNames = identityCountryNames;
function sameBrandDomain(a, b) {
    const brand = (s) => (cleanDomain(s) || '').split('.')[0];
    return !!brand(a) && brand(a).length >= 3 && brand(a) === brand(b);
}
// Missing evidence is not a conflict. Recheck exact-name ties after concurrent sources finish.
const withoutIdentitySource = (c, source) => {
    const excluded = new Set([source]);
    for (let i = 0; i < 3; i++)
        for (const r of c.identityMatches || [])
            if (r.dependsOn && excluded.has(r.dependsOn))
                excluded.add(r.source);
    return { ...c, facts: c.facts.filter(f => !excluded.has(f.source)), identityMatches: c.identityMatches?.filter(r => !excluded.has(r.source)), wikidata: excluded.has('Wikidata') ? undefined : c.wikidata, secCountry: excluded.has('SEC EDGAR') ? undefined : c.secCountry };
};
function identityConflict(c, source, countries, websites) {
    // A typed domain matching the record's official website is direct identity
    // evidence; a different country can describe a global parent or registration.
    if (!c.derivedDomain && c.domain && websites.some(w => (hostOf(w) || cleanDomain(w) || '').replace(/^www\./, '') === c.domain.replace(/^www\./, '')))
        return false;
    const copy = withoutIdentitySource(c, source), expected = identityCountryGroups(copy), actual = countries.map(x => country_evidence_ts_1.COUNTRY_ISO[x] || x).filter(Boolean);
    const sites = [!c.derivedDomain && c.domain, ...(copy.identityMatches || []).flatMap(x => x.websites)].filter(Boolean);
    return !!(actual.length && expected.some(group => !actual.some(x => group.includes(x))))
        || !!(websites.length && sites.length && !websites.some(w => sites.some(s => sameSite(hostOf(w) || w, hostOf(s) || s) || sameBrandDomain(w, s))));
}
const AMBIGUOUS_IDENTITY = 'several records share this name; none tied';
function identityNotFound(c, source, at) {
    c.identityUnresolved = true;
    c.sources.push({ source, status: 'not found', detail: AMBIGUOUS_IDENTITY, at });
}
function identityTie(c, source, name, hits, countries, websites, identifier = false, legalName = name) {
    if (identityConflict(c, source, countries, websites))
        return;
    const sites = [!c.derivedDomain && c.domain, ...(withoutIdentitySource(c, source).identityMatches || []).flatMap(x => x.websites)].filter(Boolean);
    if (websites.some(w => sites.some(s => sameSite(hostOf(w) || w, hostOf(s) || s) || sameBrandDomain(w, s))))
        return 'website on record';
    if (identifier)
        return 'identifier on a tied entity';
    if (!c.derivedDomain && c.domain && nameOnSite(c, legalName))
        return 'legal name on the company website';
    const actual = countries.map(s => country_evidence_ts_1.COUNTRY_ISO[s] || s);
    if (identityCountryGroups(withoutIdentitySource(c, source)).some(group => group.length === 1 && actual.includes(group[0])))
        return 'agreeing country';
    // Every single-word name is treated conservatively, including words absent
    // from a finite dictionary. Legal forms never make a name distinctive.
    const knownHits = Math.max(hits, ...(c.identityHits || []).filter(r => norm(r.name) === norm(name)).map(r => r.count));
    if (knownHits === 1 && norm(name).split(' ').filter(Boolean).length > 1)
        return 'exact name';
    return;
}
function registerNameHits(c, source, name, count) {
    const previous = (c.identityHits || []).find(r => r.source === source && norm(r.name) === norm(name));
    if (previous)
        previous.count = Math.max(previous.count, count);
    else
        (c.identityHits ||= []).push({ source, name, count });
}
function identityDependency(c, source, name, countries, websites, tie) {
    if (!tie || tie === 'exact name')
        return;
    // A provisional name match must not corroborate itself through a second register.
    return c.identityMatches?.find(r => r.source !== source && (r.exactOnly || r.dependsOn) && !identityTie(withoutIdentitySource(c, r.source), source, name, 2, countries, websites))?.source;
}
// A direct proof wins over name/country candidates. Multiple direct matches still
// need disambiguation; none is chosen just because it appeared first.
const directTie = (tie) => !!tie && /website|identifier/.test(tie);
function preferDirect(matches) {
    const direct = matches.filter(x => directTie(x.tie));
    return direct.length ? direct : matches;
}
function rememberIdentity(c, source, countries, websites, proof = {}) {
    c.identityMatches = [...(c.identityMatches || []).filter(x => x.source !== source), { source, countries, websites, ...proof }];
}
function reconcileIdentity(c) {
    // A website learned later in this call can independently confirm a record
    // initially reached through a provisional name or another register's ID.
    for (const r of c.identityMatches || []) {
        const independent = { ...withoutIdentitySource(c, r.source), identityMatches: [] };
        if (directTie(identityTie(independent, r.source, r.name || '', 2, r.countries, r.websites))) {
            r.exactOnly = false;
            delete r.dependsOn;
        }
    }
    const rejected = (c.identityMatches || []).filter(r => identityConflict(c, r.source, r.countries, r.websites) || r.exactOnly && !identityTie(c, r.source, r.name || '', 1, r.countries, r.websites));
    for (const r of c.identityMatches || [])
        if (r.dependsOn && rejected.some(x => x.source === r.dependsOn) && !rejected.includes(r))
            rejected.push(r);
    if (rejected.length) {
        c.identityUnresolved = true;
        if (c.domain)
            publicCompanies.delete(c.domain);
    }
    for (const r of rejected) {
        if (c.aliasesBySource)
            delete c.aliasesBySource[r.source];
        if (c.listingChecks && r.source in c.listingChecks)
            delete c.listingChecks[r.source];
        const conflict = identityConflict(c, r.source, r.countries, r.websites);
        c.facts = c.facts.filter(f => f.source !== r.source);
        c.news = c.news.filter(f => f.source !== r.source);
        c.sources = c.sources.filter(s => s.source !== r.source);
        c.ties.how = c.ties.how.filter(h => !h.startsWith('tied by exact name'));
        c.ties.how.push(`${r.source}: identity not tied${conflict ? ' because country or website evidence contradicts the record' : '; ' + AMBIGUOUS_IDENTITY}`);
        c.sources.push({ source: r.source, status: 'not found', detail: conflict ? 'exact name rejected: country or website evidence in this call contradicts the record' : AMBIGUOUS_IDENTITY, at: now() });
        if (c.ownership?.fact.source === r.source)
            delete c.ownership;
        if (r.source === 'Wikidata') {
            const survives = (source) => c.identityMatches?.some(x => x.source === source && !rejected.includes(x));
            if (c.ties.lei === c.wikidata?.lei && !survives('GLEIF'))
                delete c.ties.lei;
            if (Number(c.ties.cik) === Number(c.wikidata?.cik) && !survives('SEC EDGAR'))
                delete c.ties.cik;
            delete c.wikidata;
            delete c.ties.wikidata;
            delete c.wikipediaTitle;
            if (!c.identityMatches?.some(x => x.source === 'Wikipedia' && !rejected.includes(x))) {
                c.facts = c.facts.filter(f => f.source !== 'Wikipedia');
                c.sources = c.sources.filter(s => s.source !== 'Wikipedia');
                if (c.listingChecks)
                    delete c.listingChecks.Wikipedia;
            }
            if (c.ownership?.fact.source === 'Wikipedia')
                delete c.ownership;
            if (c.derivedDomain) {
                delete c.domain;
                c.pages = [];
                c.tech = [];
                c.news = [];
                c.facts = [];
                delete c.hiring;
                delete c.funding;
                delete c.fundingRounds;
                delete c.ownership;
            }
        }
        if (r.source === 'SEC EDGAR') {
            delete c.ties.cik;
            delete c.secListed;
            delete c.secCountry;
        }
        if (r.source === 'GLEIF')
            delete c.ties.lei;
    }
}
function recordDomain(c, domain, source, url, at) {
    if (c.domain && domain && domain !== c.domain) {
        const value = `domain on record differs: ${domain}`;
        c.ties.how.push(value);
        c.facts.push({ field: 'record domain', value, source, url, fetched_at: at });
    }
}
function optionalLookupAllowed(c, source, purpose) {
    if ((0, lookup_budget_ts_1.remainingLookupMs)(1000) >= 1000)
        return true;
    c.sources.push({ source, status: 'skipped', detail: `${purpose} skipped: less than one second of lookup budget remains`, at: now() });
    return false;
}
async function wikidata(c, name, domain, identity) {
    await (0, lookup_budget_ts_1.runWithinLookupBudget)(3000, () => wikidataWork(c, name, domain, identity), () => {
        c.sources.push({ source: 'Wikidata', status: 'unavailable', detail: 'could not check within the 3 second Wikidata budget', at: now() });
    });
    for (const status of c.sources)
        if (status.source === 'Wikidata' && status.status === 'unavailable' && /budget|timed out/.test(status.detail))
            status.detail = 'could not check within the 3 second Wikidata budget';
}
async function wikidataWork(c, name, domain, identity) {
    const at = now();
    const siteIds = domain ? officialSiteIds(domain) : Promise.resolve([]);
    if (!name && identity)
        await identity;
    const term = name || c.name || homepageName(c) || '';
    if (!term && !domain) {
        c.sources.push({ source: 'Wikidata', status: 'skipped', detail: 'no company name or domain', at });
        return;
    }
    // Round 8 (red team round 5, R13: mistral.ai gave "no company entity whose official website is mistral.ai", though Wikidata
    // lists it): with a domain, the entities whose official website is exactly that site are asked for directly, alongside the
    // name search, so a common word name (mistral, the wind) cannot hide the company. Every tool resolves through this one lookup.
    let search, byUrl = [];
    const nameSearch = term ? getJson(`${WD}?action=wbsearchentities&search=${encodeURIComponent(term)}&language=en&type=item&limit=${domain ? 7 : 15}&format=json&origin=*`, { timeoutMs: 1600 }).then(r => { search = r; return (r.data?.search || []).map((x) => x.id); }) : Promise.resolve([]);
    const sites = siteIds.then(ids => { byUrl = ids; return ids; });
    // A slow name search must not hide an entity already tied by its official site.
    await Promise.any([nameSearch, sites].map(async (p) => { const ids = await p; if (!ids.length)
        throw Error('no candidates'); return ids; })).catch(() => undefined);
    const s = search || { data: undefined, got: { ok: false, status: 0, url: WD, text: '', error: 'name search unavailable within the time budget' } };
    if (!s.data && !byUrl.length) {
        c.sources.push({ source: 'Wikidata', status: 'unavailable', detail: why(s.got), at });
        return;
    }
    const ids = [...new Set([...byUrl, ...(s.data?.search || []).map((x) => x.id).filter(Boolean)])].slice(0, 12);
    if (!ids.length) {
        c.sources.push({ source: 'Wikidata', status: 'not found', detail: `no entity for "${term}"`, at });
        return;
    }
    const g = await getJson(`${WD}?action=wbgetentities&ids=${ids.join('|')}&props=claims|labels|aliases|descriptions|sitelinks&languages=en&format=json&origin=*`, { timeoutMs: 4000, maxBytes: 4_000_000 });
    if (!g.data) {
        c.sources.push({ source: 'Wikidata', status: 'unavailable', detail: why(g.got), at });
        return;
    }
    const ents = ids.map(id => g.data.entities?.[id]).filter(Boolean);
    const isBiz = (e) => claimIds(e, 'P31').some(q => company_types_ts_1.BUSINESS.has(q));
    let pick;
    let listingEntities = [];
    // With a domain: the official website (P856) must be that site. A company typed entity is enough; otherwise the entity's
    // label must be the company's own name (so a software package that links to the same site is not taken). The same brand
    // on another top level domain (backmarket.fr for backmarket.com) counts only with that name match.
    const entityNames = (e) => [e.labels?.en?.value, ...(e.aliases?.en || []).map((x) => x.value), ...['P1448', 'P1449'].flatMap(p => (e.claims?.[p] || []).map((x) => x.mainsnak?.datavalue?.value?.text))].filter(Boolean);
    const named = (e) => !!term && entityNames(e).some(l => norm(l) === norm(term));
    const geoIds = [...new Set(ents.flatMap(e => ['P17', 'P159', 'P31', 'P452', 'P793', 'P414', 'P127', 'P749', 'P1366', 'P355'].flatMap(p => claimIds(e, p))))].slice(0, 50);
    const geo = geoIds.length ? await getJson(`${WD}?action=wbgetentities&ids=${geoIds.join('|')}&props=labels&languages=en&format=json`, { timeoutMs: 700 }) : undefined;
    const label = (q) => geo?.data?.entities?.[q]?.labels?.en?.value || identity_regions_ts_1.COUNTRY_LABELS.get(q) || '';
    const hqIds = [...new Set(ents.filter(e => !claimIds(e, 'P17').length).flatMap(e => claimIds(e, 'P159')))].filter(q => !(0, country_evidence_ts_1.locationCountries)(label(q)).length);
    const hqs = hqIds.length ? await getJson(`${WD}?action=wbgetentities&ids=${hqIds.join('|')}&props=claims|labels&languages=en&format=json`, { timeoutMs: 700 }) : undefined;
    const hqCountryIds = [...new Set(hqIds.flatMap(q => claimIds(hqs?.data?.entities?.[q], 'P17')))];
    const hqLabels = hqCountryIds.length ? await getJson(`${WD}?action=wbgetentities&ids=${hqCountryIds.join('|')}&props=labels&languages=en&format=json`, { timeoutMs: 700 }) : undefined;
    const countryOf = (e) => [...new Set([...claimIds(e, 'P17').map(label), ...claimIds(e, 'P159').flatMap(q => [...(0, country_evidence_ts_1.locationCountries)(label(q)), ...claimIds(hqs?.data?.entities?.[q], 'P17').map(id => hqLabels?.data?.entities?.[id]?.labels?.en?.value || identity_regions_ts_1.COUNTRY_LABELS.get(id) || '')])].filter(Boolean).map(x => country_evidence_ts_1.COUNTRY_ISO[x] || x))];
    const activeListings = (e) => (e.claims?.P414 || []).filter((cl) => !cl?.qualifiers?.P582 && cl?.rank !== 'deprecated');
    const statements = (e) => Object.values(e.claims || {}).reduce((n, claims) => n + (Array.isArray(claims) ? claims.length : 0), 0);
    const prefer = (a, b) => activeListings(b).length - activeListings(a).length || statements(b) - statements(a);
    const exact = ents.filter(e => named(e) && isBiz(e));
    registerNameHits(c, 'Wikidata', term, exact.length);
    const onSite = domain ? ents.filter(e => !claimIds(e, 'P31').some(q => ['Q5', 'Q7397', 'Q341', 'Q1130645'].includes(q)) && claimStr(e, 'P856').some(u => sameSite(hostOf(u), domain)) && !identityConflict(c, 'Wikidata', countryOf(e), claimStr(e, 'P856'))) : [];
    const tiedIdentifier = (e) => !!c.ties.lei && claimStr(e, 'P1278').includes(c.ties.lei) || !!c.ties.cik && claimStr(e, 'P5531').some(n => Number(n) === Number(c.ties.cik));
    const eligible = preferDirect(ents.filter(e => isBiz(e) && (exact.includes(e) || tiedIdentifier(e))).map(e => ({ e, tie: identityTie(c, 'Wikidata', term, exact.length, countryOf(e), claimStr(e, 'P856'), tiedIdentifier(e), e.labels?.en?.value || term) })).filter(x => x.tie));
    if (onSite.length) {
        listingEntities = onSite;
        pick = [...onSite].sort(prefer)[0];
    }
    else if (eligible.length === 1)
        pick = eligible[0].e;
    if (!pick) {
        for (const e of exact.slice(0, 6))
            if (!(0, exports.namesPerson)(e.labels?.en?.value || ''))
                (c.ambiguous ||= []).push({ label: e.labels?.en?.value || e.id, description: '', source: 'Wikidata', url: `https://www.wikidata.org/wiki/${e.id}`, website: claimStr(e, 'P856')[0] });
        identityNotFound(c, 'Wikidata', at);
        return;
    }
    const site = claimStr(pick, 'P856').map(hostOf).find(Boolean) || '';
    const tie = identityTie(c, 'Wikidata', term, exact.length, countryOf(pick), claimStr(pick, 'P856'), tiedIdentifier(pick), pick.labels?.en?.value || term);
    c.ties.how.push(onSite.includes(pick) ? `Wikidata official website is ${domain}` : tie === 'exact name' ? `tied by exact name (${term})` : `exact name (${term}) tied by ${tie}`);
    recordDomain(c, site, 'Wikidata', `https://www.wikidata.org/wiki/${pick.id}`, at);
    const dependsOn = tie === 'identifier on a tied entity' ? (claimStr(pick, 'P1278').includes(c.ties.lei || '') ? 'GLEIF' : 'SEC EDGAR') : identityDependency(c, 'Wikidata', pick.labels?.en?.value || term, countryOf(pick), claimStr(pick, 'P856'), tie);
    c.ambiguous = c.ambiguous?.filter(a => a.source !== 'Wikidata');
    if (!c.ambiguous?.length)
        delete c.ambiguous;
    rememberIdentity(c, 'Wikidata', countryOf(pick), claimStr(pick, 'P856'), { name: tie === 'exact name' ? term : pick.labels?.en?.value || term, exactOnly: tie === 'exact name', dependsOn });
    const id = pick.id, url = `https://www.wikidata.org/wiki/${id}`;
    if (!listingEntities.length)
        listingEntities = [pick];
    const refs = [...new Set([...listingEntities.flatMap(e => claimIds(e, 'P414')), ...['P31', 'P452', 'P793', 'P17', 'P159', 'P127', 'P749', 'P1366', 'P355'].flatMap(p => claimIds(pick, p))])].slice(0, 50);
    const labels = Object.fromEntries(Object.entries(geo?.data?.entities || {}).map(([q, e]) => [q, e?.labels?.en?.value || q]));
    const missingRefs = refs.filter(q => !labels[q]);
    if (missingRefs.length) {
        const l = await getJson(`${WD}?action=wbgetentities&ids=${missingRefs.join('|')}&props=labels&languages=en&format=json&origin=*`, { timeoutMs: 3500, maxBytes: 2_000_000 });
        for (const [q, e] of Object.entries(l.data?.entities || {}))
            labels[q] = e?.labels?.en?.value || q;
    }
    // A referenced item with no English label is left out (never printed as a bare Q number).
    const lab = (p, max = 15) => claimIds(pick, p).filter(q => labels[q] && labels[q] !== q).slice(0, max).map(q => labels[q]);
    const hqCountries = countryOf(pick).map(s => (0, country_evidence_ts_1.countryName)(s) || s);
    const emp = (pick.claims?.P1128 || []).map((cl) => ({ n: cl?.mainsnak?.datavalue?.value?.amount, t: cl?.qualifiers?.P585?.[0]?.datavalue?.value?.time }))
        .filter((x) => x.n).sort((a, b) => String(b.t || '').localeCompare(String(a.t || '')))[0];
    const inc = pick.claims?.P571?.[0]?.mainsnak?.datavalue?.value?.time;
    // A listing with an end date on Wikidata is history, not a current listing; each listing keeps its own ticker.
    const live414 = listingEntities.flatMap(activeListings);
    const listed = live414.map((cl) => { const q = cl?.mainsnak?.datavalue?.value?.id; const tk = cl?.qualifiers?.P249?.[0]?.datavalue?.value; return q && labels[q] && labels[q] !== q ? `${labels[q]}${tk ? ` (${tk})` : ''}` : ''; }).filter(Boolean);
    const usTicker = live414.filter((cl) => ['Q13677', 'Q82059'].includes(cl?.mainsnak?.datavalue?.value?.id)).map((cl) => cl?.qualifiers?.P249?.[0]?.datavalue?.value).filter(Boolean)[0];
    const empYear = emp?.t ? Number(String(emp.t).slice(1, 5)) : undefined;
    const thisYear = new Date().getUTCFullYear();
    const w = c.wikidata = {
        id, instanceIds: claimIds(pick, 'P31'), legalName: pick.claims?.P1448?.map((cl) => cl?.mainsnak?.datavalue?.value?.text).find((v) => typeof v === 'string' && !!v), industries: lab('P452'), industryIds: claimIds(pick, 'P452').filter(q => labels[q] && labels[q] !== q), countries: [...new Set([...lab('P17'), ...hqCountries])], countryIds: claimIds(pick, 'P17'),
        listed, usTicker: usTicker ? String(usTicker).toUpperCase() : undefined, lei: claimStr(pick, 'P1278')[0], cik: claimStr(pick, 'P5531')[0],
        parent: lab('P749'), subsidiaries: lab('P355'),
        employees: emp ? `${Number(String(emp.n).replace('+', '')).toLocaleString('en-US')} ${empYear ? `(as of ${empYear}${thisYear - empYear >= 3 ? '; likely out of date' : ''})` : '(no date in Wikidata; may be out of date)'}` : undefined,
        employeesDated: !!empYear && thisYear - empYear < 3,
        inception: inc ? String(inc).slice(1, 5) : undefined, website: claimStr(pick, 'P856')[0],
    };
    rememberIdentity(c, 'Wikidata', w.countries, claimStr(pick, 'P856'), { name: tie === 'exact name' ? term : pick.labels?.en?.value || term, exactOnly: tie === 'exact name', dependsOn });
    c.ties.wikidata = id;
    (c.aliasesBySource ||= {}).Wikidata = entityNames(pick);
    (c.listingChecks ||= {}).Wikidata = true;
    const dissolved = (pick.claims?.P576 || []).filter((cl) => cl.rank !== 'deprecated').map((cl) => cl.mainsnak?.datavalue?.value?.time).find(Boolean);
    if (dissolved)
        c.facts.push({ field: 'company status', value: 'dissolved (Wikidata P576)', event_date: String(dissolved).replace(/^\+/, '').slice(0, 10), source: 'Wikidata', url, fetched_at: at });
    const replaced = (pick.claims?.P1366 || []).find((cl) => cl.rank !== 'deprecated' && !cl.qualifiers?.P582);
    if (replaced)
        c.facts.push({ field: 'company status', value: 'replaced (Wikidata P1366)', event_date: replaced.qualifiers?.P580?.[0]?.datavalue?.value?.time?.replace(/^\+/, '').slice(0, 10), source: 'Wikidata', url, fetched_at: at });
    if (w.lei)
        c.ties.lei = w.lei;
    if (w.cik)
        c.ties.cik = w.cik;
    c.name = name ? c.name || pick.labels?.en?.value : pick.labels?.en?.value || c.name;
    const add = (field, value) => { if (value)
        c.facts.push({ field, value, source: 'Wikidata', url, fetched_at: at }); };
    add('name', pick.labels?.en?.value);
    add('description', pick.descriptions?.en?.value);
    add('instance of', lab('P31').join(', '));
    add('industry', w.industries.join(', '));
    add('country', w.countries.join(', '));
    add('headquarters', lab('P159', 2).join(', '));
    add('employees', w.employees);
    add('founded', w.inception);
    const employeeFact = c.facts.find(f => f.field === 'employees' && f.source === 'Wikidata');
    if (employeeFact && empYear)
        employeeFact.event_date = String(empYear);
    for (const claim of pick.claims?.P793 || []) {
        const label = labels[claim.mainsnak?.datavalue?.value?.id], stage = label && (0, reused_facts_ts_1.structuredFundingStage)(label);
        const date = claim.qualifiers?.P585?.[0]?.datavalue?.value?.time?.replace(/^\+/, '').slice(0, 10);
        if (claim.rank !== 'deprecated' && stage && date)
            c.facts.push({ field: 'funding round', value: `${stage} (Wikidata significant event P793)`, source: 'Wikidata', url, fetched_at: at, event_date: date.replace(/-00-00$/, '') });
    }
    for (const entity of listingEntities) {
        const values = activeListings(entity).map(cl => { const q = cl?.mainsnak?.datavalue?.value?.id, ticker = cl?.qualifiers?.P249?.[0]?.datavalue?.value; return labels[q] && labels[q] !== q ? `${labels[q]}${ticker ? ` (${ticker})` : ''}` : ''; }).filter(Boolean);
        if (values.length)
            c.facts.push({ field: 'stock exchange (as listed on Wikidata)', value: [...new Set(values)].join(', '), source: 'Wikidata', url: `https://www.wikidata.org/wiki/${entity.id}`, fetched_at: at });
    }
    add('parent organisation', w.parent.join(', '));
    add('subsidiaries', w.subsidiaries.length ? `${w.subsidiaries.length} listed, for example ${w.subsidiaries.slice(0, 5).join(', ')}` : undefined);
    const parentProp = ['P127', 'P749', 'P1366'].find(p => (pick.claims?.[p] || []).some((x) => !x.qualifiers?.P582 && x.rank !== 'deprecated'));
    if (parentProp && !optionalLookupAllowed(c, 'Wikidata', 'ownership detail'))
        (0, ownership_ts_1.setOwnership)(c, { status: 'ownership review required', fact: { field: 'ownership', value: 'Wikidata reports an ownership relationship; parent details skipped within the time budget', source: 'Wikidata', url, fetched_at: at } });
    if (parentProp && (0, lookup_budget_ts_1.remainingLookupMs)(1000) >= 1000) {
        const cl = (pick.claims[parentProp] || []).find((x) => !x.qualifiers?.P582 && x.rank !== 'deprecated');
        const parentId = cl?.mainsnak?.datavalue?.value?.id, parent = labels[parentId];
        const parentRecord = parentId ? await getJson(`${WD}?action=wbgetentities&ids=${parentId}&props=claims|labels&languages=en&format=json`, { timeoutMs: 900 }) : undefined;
        const pe = parentRecord?.data?.entities?.[parentId];
        if (parent && !/^Q\d+$/.test(parent) && !claimIds(pe, 'P31').includes('Q5')) {
            const date = (cl.qualifiers?.P580 || cl.qualifiers?.P585)?.[0]?.datavalue?.value?.time?.slice(1, 11);
            (0, ownership_ts_1.setOwnership)(c, { parent, status: parentProp === 'P1366' ? 'merged' : parentProp === 'P127' ? 'acquired' : 'subsidiary', date, fact: { field: 'ownership', value: `${parentProp}: ${parent}${date ? ` since ${date}` : ''}`, source: 'Wikidata', url, fetched_at: at } });
            const exchanges = (pe?.claims?.P414 || []).filter((x) => !x.qualifiers?.P582 && x.rank !== 'deprecated');
            if (exchanges.length && optionalLookupAllowed(c, 'Wikidata', 'parent exchange detail')) {
                const exIds = exchanges.map((x) => x.mainsnak?.datavalue?.value?.id).filter(Boolean);
                const ex = await getJson(`${WD}?action=wbgetentities&ids=${exIds.join('|')}&props=labels&languages=en&format=json`, { timeoutMs: 700 });
                const values = exIds.map((q) => ex.data?.entities?.[q]?.labels?.en?.value).filter((v) => v && !/^Q\d+$/.test(v));
                if (values.length && c.ownership)
                    c.ownership.parentListing = { field: 'stock exchange (parent)', value: `${parent}: ${values.join(', ')}`, source: 'Wikidata', url: `https://www.wikidata.org/wiki/${parentId}`, fetched_at: at };
            }
        }
    }
    c.sources.push({ source: 'Wikidata', status: 'found', detail: pick.labels?.en?.value ? `${pick.labels.en.value} (${id})` : `${id} (no English label on Wikidata)`, url, at });
    if (pick.sitelinks?.enwiki?.title)
        c.wikipediaTitle = String(pick.sitelinks.enwiki.title);
    if (c.wikipediaTitle && optionalLookupAllowed(c, 'Wikipedia', 'linked infobox'))
        await wikipediaListing(c, c.wikipediaTitle);
}
// A Wikipedia infobox must be tied by its website or the already-resolved Wikidata entity.
async function wikipediaListing(c, title) {
    const at = now(), source = 'Wikipedia';
    const get = async (name) => {
        const url = `https://en.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(name)}&prop=wikitext&format=json`;
        const r = await (0, lookup_budget_ts_1.memoLookup)('wikipedia:' + url, () => getJson(url, { timeoutMs: 900, maxBytes: 500_000 }));
        return { r, url, title: name, text: String(r.data?.parse?.wikitext?.['*'] || '') };
    };
    const field = (text, key) => text.match(new RegExp('\\|\\s*(?:' + key + ')\\s*=([^]*?)(?=\\n\\s*\\|\\s*[a-z_]+\\s*=|\\n}})', 'i'))?.[1]?.trim() || '';
    const plain = (s) => s.replace(/<ref[^]*?<\/ref>|<ref[^>]*\/>/gi, '').replace(/[{}[\]]/g, '').replace(/\|/g, ' ').replace(/\s+/g, ' ').trim();
    const tie = (item) => {
        const site = (field(item.text, 'website').match(/(?:https?:\/\/)?(?:www\.)?[a-z0-9.-]+\.[a-z]{2,}/gi) || []).map(cleanDomain).find(Boolean) || '';
        const country = plain(field(item.text, 'location_country|hq_location_country|country'));
        const expected = (0, exports.identityCountries)(c), actual = country_evidence_ts_1.COUNTRY_ISO[country] || country;
        const countryOK = !!actual && expected.includes(actual), conflict = identityConflict(c, 'Wikipedia', actual ? [actual] : [], site ? [site] : []);
        const names = [item.title, plain(field(item.text, 'name|company_name')), ...plain(field(item.text, 'former_names|former_name')).split(/;|,/)].map(norm);
        const exact = [c.name, title, c.wikidata?.legalName].filter(Boolean).some(n => names.includes(norm(n)));
        const direct = !!c.domain && !!site && (sameSite(site, c.domain) || sameBrandDomain(site, c.domain));
        return { ok: !conflict && (direct || exact && countryOK || !!c.ties.wikidata && c.wikipediaTitle === item.title), site, country, dependsOn: direct || exact && countryOK ? undefined : 'Wikidata' };
    };
    let item = await get(title), match = tie(item);
    if (!match.ok && optionalLookupAllowed(c, source, 'title search')) {
        const country = (0, exports.identityCountries)(c)[0] || '';
        const search = await getJson(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(`${title} ${country}`)}&srlimit=3&format=json`, { timeoutMs: 900 });
        if (optionalLookupAllowed(c, source, 'extra title candidates')) {
            const candidates = await Promise.all((search.data?.query?.search || []).slice(0, 3).filter((row) => row.title && row.title !== title).map((row) => get(String(row.title))));
            const next = candidates.find((candidate) => tie(candidate).ok);
            if (next) {
                item = next;
                match = tie(next);
            }
        }
    }
    if (/\{\{\s*infobox (?:person|biography)|\|\s*birth_date\s*=/i.test(item.text)) {
        c.sources.push({ source, status: 'not found', detail: 'person article excluded', at });
        return;
    }
    if (!match.ok) {
        c.sources.push({ source, status: item.r.got.ok ? 'not found' : 'unavailable', detail: 'no infobox tied by website, brand domain or exact name and country', at });
        return;
    }
    const url = `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g, '_'))}`;
    recordDomain(c, match.site, source, url, at);
    rememberIdentity(c, source, match.country ? [match.country] : [], match.site ? [match.site] : [], { name: item.title, dependsOn: match.dependsOn });
    if (/\{\{\s*infobox/i.test(item.text))
        (c.listingChecks ||= {}).Wikipedia = true;
    const traded = field(item.text, 'traded_as');
    if (traded && !/formerly|delisted|defunct|OTC|private/i.test(traded)) {
        const value = plain(traded);
        if (value && !(0, exports.namesPerson)(value))
            c.facts.push({ field: 'stock exchange (Wikipedia traded_as)', value, source, url, fetched_at: at });
    }
    const industry = plain(field(item.text, 'industry'));
    if (industry && !(0, exports.namesPerson)(industry))
        c.facts.push({ field: 'infobox industry', value: industry, source, url, fetched_at: at });
    const employees = plain(field(item.text, 'num_employees|number_of_employees|employees'));
    const employeeYear = plain(field(item.text, 'num_employees_year|employees_year')).match(/20\d{2}/)?.[0] || employees.match(/(?:as of|in|\()\s*((?:19|20)\d{2})/)?.[1];
    const employeeCount = employees.replace(/(?:as of|in)\s+(?:19|20)\d{2}|\((?:19|20)\d{2}\)/gi, '').match(/\b\d[\d,]*/)?.[0];
    if (employeeCount && employeeYear)
        c.facts.push({ field: 'employees (Wikipedia infobox)', value: `${employeeCount} (as of ${employeeYear})`, source, url, fetched_at: at, event_date: employeeYear });
    const funding = plain(field(item.text, 'funding_round|funding_stage|funding')), stage = (0, reused_facts_ts_1.structuredFundingStage)(funding);
    const fundingDateText = plain(field(item.text, 'funding_round_date|funding_date')) || funding;
    const fundingDate = fullDate(fundingDateText.match(/\d{4}-\d{2}-\d{2}/)?.[0] || fundingDateText) || fundingDateText.match(/\b20\d{2}\b/)?.[0];
    if (stage && fundingDate)
        c.facts.push({ field: 'funding round', value: `${stage} (Wikipedia infobox)`, source, url, fetched_at: at, event_date: fundingDate });
    for (const key of ['parent', 'owner', 'successor']) {
        const owner = (0, ownership_ts_1.infoboxOwner)(field(item.text, key), key);
        if (!owner)
            continue;
        let corporate = owner.corporate;
        if (!corporate && !optionalLookupAllowed(c, source, 'owner company verification'))
            continue;
        if (!corporate) {
            const search = await getJson(`${WD}?action=wbsearchentities&search=${encodeURIComponent(owner.parent)}&language=en&type=item&limit=3&format=json`, { timeoutMs: 600 });
            const ids = (search.data?.search || []).map((x) => x.id).filter((id) => /^Q\d+$/.test(id));
            if (ids.length && optionalLookupAllowed(c, source, 'owner entity detail')) {
                const records = await getJson(`${WD}?action=wbgetentities&ids=${ids.join('|')}&props=claims|labels&languages=en&format=json`, { timeoutMs: 600 });
                corporate = Object.values(records.data?.entities || {}).some(e => norm(e.labels?.en?.value || '') === norm(owner.parent) && claimIds(e, 'P31').some(q => company_types_ts_1.BUSINESS.has(q)) && !claimIds(e, 'P31').includes('Q5'));
            }
        }
        if (!corporate)
            continue;
        (0, ownership_ts_1.setOwnership)(c, { parent: owner.parent, date: owner.date, status: owner.status, fact: { field: 'ownership', value: `Wikipedia infobox ${key}: ${owner.parent}${owner.date ? ` (${owner.date})` : ''}`, source, url, fetched_at: at } });
        break;
    }
    c.sources.push({ source, status: 'found', detail: 'infobox tied by website, brand domain or exact name and country', url, at });
}
function listingFact(c) {
    if (c.ownership)
        return c.ownership.parentListing;
    return c.facts.find(f => /^(listing(?: \(|$)|stock exchange|traded_as|regulated market)/i.test(f.field)
        && !/no longer|not listed|unlisted|over the counter|\bOTC\b|formerly|delisted|debt only/i.test(f.value)
        && f.field !== 'listing status');
}
function exchangeCheckNotice(c) {
    return !listingFact(c) && !c.facts.some(f => /listing|stock exchange|traded_as|regulated market/i.test(f.field)) && ['Wikidata', 'Wikipedia', 'SEC EDGAR'].every(source => c.listingChecks?.[source])
        ? 'No exchange record: Wikidata P414, Wikipedia infobox traded_as and SEC submissions were checked and returned none. This does not establish private ownership.' : '';
}
// One source status per call. An observed fact outranks an earlier miss or timeout.
function reconcileSources(c) {
    const weights = { skipped: 0, 'not found': 1, unavailable: 2, found: 3 };
    const statuses = new Map();
    const skips = new Map();
    for (const status of c.sources) {
        if (status.status === 'skipped' && /skipped:/.test(status.detail)) {
            if (!skips.has(status.source))
                skips.set(status.source, new Set());
            skips.get(status.source).add(status.detail);
        }
        const old = statuses.get(status.source);
        if (!old || weights[status.status] >= weights[old.status])
            statuses.set(status.source, status);
    }
    for (const f of [...c.facts, ...c.tech, ...c.news]) {
        const source = /job board$/.test(f.source) ? 'Job boards' : f.source;
        if (statuses.get(source)?.status !== 'found')
            statuses.set(source, { source, status: 'found', detail: 'evidence read in this call', url: f.url, at: f.fetched_at });
    }
    if (listingFact(c))
        c.facts = c.facts.filter(f => f.field !== 'listing status');
    c.sources = [...statuses.values()].map(s => ({ ...s, detail: [s.detail, ...[...(skips.get(s.source) || [])].filter(note => !s.detail.includes(note))].join('; ') }));
}
// --------------------------------------------------------------------------------------------------------------- GLEIF
const SUFFIX = /\b(inc|incorporated|ltd|limited|llc|plc|pvt|private|corp|corporation|co|company|gmbh|ag|sa|sas|bv|nv|pte|pty|ab|oy|spa|srl|kk|holdings?|group)\b\.?/g;
const norm = (s) => s.toLowerCase().replace(/[.,'()&-]/g, ' ').replace(SUFFIX, ' ').replace(/\s+/g, ' ').trim();
async function gleifFacts(c, rec, at, how, dependsOn) {
    const e = rec.attributes.entity;
    if (identityConflict(c, 'GLEIF', [e.legalAddress?.country, e.headquartersAddress?.country].filter(Boolean), [e.website || rec.attributes.website].filter(Boolean))) {
        identityNotFound(c, 'GLEIF', at);
        return;
    }
    rememberIdentity(c, 'GLEIF', [e.legalAddress?.country, e.headquartersAddress?.country].filter(Boolean), [e.website || rec.attributes.website].filter(Boolean), { name: how.startsWith('tied by exact name') ? c.name || e.legalName.name : e.legalName.name, exactOnly: how.startsWith('tied by exact name'), dependsOn: how.includes('LEI on its Wikidata') ? 'Wikidata' : dependsOn });
    const lei = rec.attributes.lei, url = `https://search.gleif.org/#/record/${lei}`;
    c.facts.push({ field: 'legal entity', value: `${e.legalName.name}, LEI ${lei}, registered in ${e.jurisdiction || e.legalAddress?.country || 'MISSING'}, status ${e.status}`, source: 'GLEIF', url, fetched_at: at });
    for (const [kind, status, date] of [['entity', e.status, e.expiration?.date], ['registration', rec.attributes.registration?.status, rec.attributes.registration?.lastUpdateDate]]) {
        if (status)
            c.facts.push({ field: 'company status', value: `GLEIF ${kind} ${status}`, source: 'GLEIF', url, fetched_at: at, event_date: typeof date === 'string' ? date.slice(0, 10) : undefined });
    }
    if (e.legalAddress?.country)
        c.facts.push({ field: 'country', value: Object.entries(country_evidence_ts_1.COUNTRY_ISO).find(([, iso]) => iso === e.legalAddress.country)?.[0] || e.legalAddress.country, source: 'GLEIF', url, fetched_at: at });
    const recordSite = cleanDomain(e.website || rec.attributes.website);
    if (recordSite)
        recordDomain(c, recordSite, 'GLEIF', url, at);
    if (e.headquartersAddress?.country)
        c.facts.push({ field: 'country (headquarters)', value: (0, country_evidence_ts_1.countryName)(e.headquartersAddress.country) || e.headquartersAddress.country, source: 'GLEIF', url, fetched_at: at });
    if (e.headquartersAddress?.city)
        c.facts.push({ field: 'legal entity headquarters (city)', value: `${e.headquartersAddress.city}, ${e.headquartersAddress.country}`, source: 'GLEIF', url, fetched_at: at });
    c.ties.lei = lei;
    c.ties.how.push(how);
    c.sources.push({ source: 'GLEIF', status: 'found', detail: how, url, at });
    await gleifParents(c, String(lei));
}
async function gleifParents(c, lei) {
    if (!optionalLookupAllowed(c, 'GLEIF', 'parent relationships'))
        return;
    const results = await Promise.all(['direct', 'ultimate'].map(async (kind) => {
        const base = `https://api.gleif.org/api/v1/lei-records/${encodeURIComponent(lei)}/${kind}-parent`;
        const [parent, relationship] = await Promise.all([getJson(base, { timeoutMs: 700 }), getJson(`${base}-relationship`, { timeoutMs: 700 })]);
        return { kind, base, parent: parent.data?.data, relationship: relationship.data?.data };
    }));
    for (const r of results) {
        const entity = r.parent?.attributes?.entity;
        if (!entity?.legalName?.name || r.parent?.attributes?.lei === lei || (0, exports.namesPerson)(entity.legalName.name))
            continue;
        const rel = r.relationship?.attributes?.relationship;
        if (rel?.status && rel.status !== 'ACTIVE')
            continue;
        const date = rel?.periods?.find((p) => /RELATIONSHIP/.test(p.type || p.periodType || ''))?.startDate?.slice(0, 10);
        (0, ownership_ts_1.setOwnership)(c, { status: 'subsidiary', parent: entity.legalName.name, date, fact: { field: 'ownership', value: `GLEIF ${r.kind} parent: ${entity.legalName.name}`, source: 'GLEIF', url: r.base, fetched_at: now() } });
    }
}
// A legal name as it reads in plain text: lower case, punctuation as spaces (so "Tredence Inc." and "TREDENCE INC" compare equal).
const flat = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
exports.flat = flat;
// True when the company's own homepage shows this exact legal name (a copyright line or footer): the domain confirms the record.
function nameOnSite(c, legal) {
    const l = (0, exports.flat)(legal);
    return !!c.homeText && l.split(' ').length >= 2 && l.length >= 6 && (' ' + c.homeText + ' ').includes(' ' + l + ' ');
}
// A legal entity record is printed only when it is tied to this company: the LEI on its Wikidata entity; or one active record
// whose exact legal name is shown on the company's own homepage (the domain confirms it); or one active record with exactly the
// company's legal name in the same country as its Wikidata entity or SEC address. Duplicate records of one entity (the same LEI
// returned twice, or a record GLEIF marks as a duplicate, retired or annulled) are merged first. A name alone is never enough.
async function gleif(c, name, identity) {
    const at = now();
    name ||= c.name || c.wikidata?.legalName || homepageName(c);
    if (!name && identity) {
        await identity;
        name = c.name || c.wikidata?.legalName || homepageName(c);
    }
    const lei = c.wikidata?.lei;
    if (lei) {
        const r = await getJson(`https://api.gleif.org/api/v1/lei-records/${encodeURIComponent(lei)}`, { timeoutMs: 4000, headers: { Accept: 'application/vnd.api+json' } });
        if (r.data?.data?.attributes)
            return gleifFacts(c, r.data.data, at, 'tied by the LEI on its Wikidata entity');
        c.sources.push({ source: 'GLEIF', status: 'unavailable', detail: why(r.got), at });
        return;
    }
    const iso = (0, exports.identityCountries)(c).filter(x => /^[A-Z]{2}$/.test(x));
    if (!name) {
        c.sources.push({ source: 'GLEIF', status: 'skipped', detail: 'no company name to search', at });
        return;
    }
    const r = await getJson(`https://api.gleif.org/api/v1/lei-records?filter[fulltext]=${encodeURIComponent(name)}${iso.length === 1 ? `&filter[entity.legalAddress.country]=${iso[0]}` : ''}&page[size]=20`, { timeoutMs: 4000, maxBytes: 2_000_000, headers: { Accept: 'application/vnd.api+json' } });
    if (!r.data) {
        c.sources.push({ source: 'GLEIF', status: 'unavailable', detail: why(r.got), at });
        return;
    }
    if (identity)
        await identity;
    if (c.wikidata?.lei) {
        const linked = await getJson(`https://api.gleif.org/api/v1/lei-records/${encodeURIComponent(c.wikidata.lei)}`, { timeoutMs: 1200, headers: { Accept: 'application/vnd.api+json' } });
        if (linked.data?.data?.attributes)
            return gleifFacts(c, linked.data.data, at, 'tied by the LEI on its Wikidata entity');
    }
    const want = norm(name);
    const ctry = (x) => { const e = x?.attributes?.entity || {}; return [String(e.jurisdiction || '').slice(0, 2), e.legalAddress?.country, e.headquartersAddress?.country].filter(Boolean).map(String); };
    const seen = new Set();
    const live = (r.data.data || []).filter((x) => {
        const a = x?.attributes;
        if (!a || seen.has(a.lei))
            return false;
        seen.add(a.lei);
        return !/DUPLICATE/.test(String(a.registration?.status || ''));
    });
    const legal = (x) => String(x?.attributes?.entity?.legalName?.name || '');
    const aliases = (x) => [legal(x), ...(x?.attributes?.entity?.otherNames || []).map((n) => n.name), ...(x?.attributes?.entity?.transliteratedOtherNames || []).map((n) => n.name)].filter(Boolean);
    const brand = (x) => aliases(x).some(n => norm(n) === want);
    const current = live.filter(x => x.attributes.entity?.status === 'ACTIVE' && !/ANNULLED|RETIRED|MERGED/.test(x.attributes.registration?.status || ''));
    const exact = live.filter(x => brand(x) && !/FUND|SOLE_PROPRIETOR|INTERNATIONAL_ORGANIZATION/i.test(x.attributes.entity.category || '') && (current.includes(x) || !current.some(y => norm(legal(y)) === norm(legal(x)) && ctry(y).join() === ctry(x).join())));
    registerNameHits(c, 'GLEIF', name, exact.length);
    const matches = preferDirect(exact.map(x => ({ x, tie: identityTie(c, 'GLEIF', name, exact.length, ctry(x), [x.attributes.entity.website || x.attributes.website].filter(Boolean), !!c.wikidata?.lei && c.wikidata.lei === x.attributes.lei, legal(x)) })).filter(x => x.tie));
    if (matches.length === 1) {
        const { x, tie } = matches[0];
        return gleifFacts(c, x, at, tie === 'exact name' ? `tied by exact name (${legal(x)})` : `exact name (${legal(x)}) tied by ${tie}`, tie === 'identifier on a tied entity' ? 'Wikidata' : identityDependency(c, 'GLEIF', legal(x), ctry(x), [x.attributes.entity.website || x.attributes.website].filter(Boolean), tie));
    }
    identityNotFound(c, 'GLEIF', at);
}
// --------------------------------------------------------------------------------------------------------------- GDELT
// Compatibility entry point: classification also requires the account identity.
const triggerOf = (text, company) => {
    const event = company ? (0, event_reader_ts_1.eventEvidence)(company, text) : undefined;
    return event?.kind && event.kind !== 'company post' ? event.kind : 'news';
};
exports.triggerOf = triggerOf;
// A publication timestamp does not override an event date stated in the text.
function statedEventDate(text) {
    const body = text.replace(/\((?:posted|published|filed|last modified) \d{4}-\d{2}-\d{2}[^)]*\)/gi, '');
    const event = /\b(?:raise[sd]?|round|series [a-h]|clos(?:ed|es)|secur(?:ed|es)|acquir(?:ed|es)|launch(?:ed|es)|introduc(?:ed|es)|breach|incident|outage|compromised|partnership|partner(?:ed|s) with)\b/i;
    const pattern = new RegExp(`\\b(?:\\d{4}-\\d{2}-\\d{2}|${MON}\\.?\\s+\\d{1,2},?\\s+\\d{4}|\\d{1,2}\\s+${MON}\\s+\\d{4}|(?:in|during|since)\\s+(?:20\\d{2}))\\b`, 'gi');
    for (const m of body.matchAll(pattern)) {
        const start = m.index || 0;
        if (/(?:published|posted|updated|modified|filed|copyright)(?: on)?\s*$/i.test(body.slice(Math.max(0, start - 30), start)))
            continue;
        const context = body.slice(Math.max(0, start - 180), Math.min(body.length, start + m[0].length + 80));
        if (!event.test(context))
            continue;
        const exact = fullDate(m[0]);
        if (exact)
            return exact;
        const year = m[0].match(/(?:in|during|since)\s+(20\d{2})/i)?.[1];
        if (year && Number(year) <= new Date().getUTCFullYear())
            return year;
    }
    return undefined;
}
function newsDate(f) {
    return f.event_date || (f.source !== 'SEC EDGAR' ? statedEventDate(f.value) : undefined)
        || f.value.match(/(?:filed|posted|published|newest|modified) (\d{4}-\d{2}-\d{2})/)?.[1] || '';
}
function olderNews(c) {
    return uniqueNews(c.news).filter(f => { const date = newsDate(f); return !!date && (date.length === 4 ? Number(date) < Number((0, exports.windowStart)().slice(0, 4)) : date < (0, exports.windowStart)()); });
}
async function gdelt(c, name) {
    const at = now();
    if (!name) {
        c.sources.push({ source: 'GDELT news (90 days)', status: 'skipped', detail: 'no company name', at });
        return;
    }
    const q = `"${name.replace(/"/g, '')}"`;
    const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent(q)}&mode=artlist&format=json&maxrecords=15&timespan=90d&sort=datedesc`;
    const r = await getJson(url, { timeoutMs: 4000 });
    if (!r.data) {
        c.sources.push({ source: 'GDELT news (90 days)', status: 'unavailable', detail: why(r.got), at });
        return;
    }
    const low = name.toLowerCase();
    const arts = (r.data.articles || []).filter((a) => String(a.title || '').toLowerCase().includes(low)).slice(0, 6);
    for (const a of arts) {
        const d = String(a.seendate || '');
        c.news.push({ field: (0, exports.triggerOf)(a.title, c), value: `${String(a.title).slice(0, 200)} (${a.domain || hostOf(a.url)}, ${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)})`, source: 'GDELT', url: a.url, fetched_at: at });
    }
    c.sources.push({ source: 'GDELT news (90 days)', status: arts.length ? 'found' : 'not found', detail: `${arts.length} article${arts.length === 1 ? '' : 's'} naming ${name}`, url: 'https://www.gdeltproject.org/', at });
}
let tickersOnce;
async function secTickers() {
    return tickersOnce ||= (async () => {
        const primary = (await getJson('https://www.sec.gov/files/company_tickers.json', { retry: false, timeoutMs: 2500, maxBytes: 6_000_000 })).data;
        if (primary && Object.values(primary).some((r) => r?.cik_str && r?.title))
            return Object.fromEntries(Object.entries(primary).filter(([, r]) => r?.cik_str && r?.title).map(([k, r]) => [k, { cik_str: Number(r.cik_str), title: String(r.title), ticker: String(r.ticker || ''), exchange: '' }]));
        const d = (await getJson('https://www.sec.gov/files/company_tickers_exchange.json', { retry: false, timeoutMs: 2500, maxBytes: 4_000_000, headers: { 'User-Agent': SEC_UA } })).data;
        if (!Array.isArray(d?.data))
            return undefined;
        const out = {};
        d.data.forEach((r, i) => { out[i] = { cik_str: Number(r[0]), title: String(r[1] || ''), ticker: String(r[2] || ''), exchange: String(r[3] || '') }; });
        return out;
    })();
}
const exchangeLabel = (x) => !x || x === 'null' ? 'exchange not given' : /^otc/i.test(x) ? 'OTC, over the counter, not a stock exchange listing' : x;
exports.exchangeLabel = exchangeLabel;
const US_STATES = new Set('AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY PR'.split(' '));
// EDGAR's country codes for business addresses outside the US (the ones this lookup can compare with Wikidata's country).
const SEC_COUNTRY = { X0: 'United Kingdom', K3: 'Hong Kong', U0: 'Singapore', L2: 'Ireland', P7: 'Netherlands', '2M': 'Germany', I0: 'France', L3: 'Israel', F4: "People's Republic of China", K7: 'India', M0: 'Japan', E9: 'Cayman Islands', D0: 'Bermuda' };
const secCountry = (st) => US_STATES.has(st) ? 'United States' : SEC_COUNTRY[st];
const secBusinessCountry = (sub) => secCountry(String(sub?.addresses?.business?.stateOrCountry || '')) || (0, country_evidence_ts_1.countryName)(String(sub?.addresses?.business?.stateOrCountryDescription || sub?.addresses?.business?.country || ''));
// The SEC's own 8-K item titles, shortened.
const ITEM = { '1.01': 'entry into a material definitive agreement', '1.02': 'termination of a material definitive agreement', '2.01': 'completion of acquisition or disposition of assets', '2.02': 'results of operations and financial condition', '2.03': 'creation of a direct financial obligation', '2.05': 'costs associated with exit or disposal activities', '2.06': 'material impairments', '3.01': 'notice of delisting or failure to satisfy a listing rule', '4.01': 'change in certifying accountant', '4.02': 'non-reliance on prior financial statements; accounting problem', '5.02': 'departure or election of directors or certain officers', '5.03': 'amendments to articles or bylaws', '5.07': 'submission of matters to a vote of security holders', '7.01': 'Regulation FD disclosure', '8.01': 'other events', '9.01': 'financial statements and exhibits' };
exports.DAY = 86_400_000;
const windowStart = () => (0, evidence_gate_ts_1.currentScope)().from;
exports.windowStart = windowStart;
async function submissions(cik) {
    return cached('sec:sub:' + cik, async () => (await getJson(`https://data.sec.gov/submissions/CIK${cik.padStart(10, '0')}.json`, { timeoutMs: 4000, maxBytes: 3_000_000, headers: { 'User-Agent': SEC_UA } })).data);
}
const reports = (s) => { const f = s?.filings?.recent || {}; return (f.form || []).map((form, i) => ({ form, date: f.filingDate[i], items: String(f.items?.[i] || ''), acc: f.accessionNumber?.[i], doc: String(f.primaryDocument?.[i] || ''), desc: String(f.primaryDocDescription?.[i] || '') })); };
const PERIODIC = /^(10-K|10-Q|20-F|40-F|6-K)(\/A)?$/;
const DEREG = /^(15-12G|15-12B|15-15D|25-NSE|25)$/;
// A dated SEC filing as a trigger. The line says only what the filing states: its form, its date, the 8-K item numbers with the
// SEC's own item titles, and the document description the filer gave (for a 6-K). The field is a category used to place the
// filing in the HEART read, never printed as a claim. Insider and holder forms (3, 4, 144, 13G) are about people or funds, not
// the company, and are not read.
function chiefRole(text) {
    // Inspect the filing privately; only a role label, never its holder's name, may be printed.
    const plain = strip(text.replace(/<(script|style|noscript)\b[^]*?<\/\1>/gi, ' '));
    const roles = /\b(?:chief\s+executive(?:\s+officer)?|chief(?:\s+[a-z]+){1,4}\s+officer|CEO|CFO|COO|CTO|CISO|CMO|CRO|CPO|CHRO|president)\b/gi;
    for (const m of plain.matchAll(roles)) {
        if (/president/i.test(m[0]) && /\b(?:vice|assistant|deputy)[-\s]+$/i.test(plain.slice(Math.max(0, m.index - 25), m.index)))
            continue;
        return m[0].replace(/\s+/g, ' ');
    }
    return undefined;
}
function filingTrigger(x) {
    const f = x.form.replace(/\/A$/, '');
    if (f === '8-K') {
        const items = x.items.split(',').map(i => i.trim()).filter(Boolean);
        const has = (i) => items.includes(i);
        const role = has('5.02') && !has('2.02') ? chiefRole(x.text || '') : undefined;
        const field = has('4.02') ? 'accounting risk flag' : has('3.01') ? 'listing risk flag' : has('5.02') ? 'leadership change' : has('2.01') ? 'acquisition' : has('1.01') ? 'material agreement' : has('4.01') ? 'auditor change' : has('2.02') ? 'results' : has('2.05') ? 'layoffs' : 'filing';
        if (has('2.02'))
            items.sort((a, b) => Number(b === '2.02') - Number(a === '2.02'));
        return { field, value: `SEC 8-K filed ${x.date}: ${items.length ? items.map(i => `Item ${i}${ITEM[i] ? ` (${ITEM[i]})` : ''}`).join(', ') : 'items not listed'}${role ? `; filing text names the ${role} role` : ''}` };
    }
    const description = cleanPageQuote(x.desc || '');
    const desc = description && !/^(form )?6-K$/i.test(description) ? `: "${description.slice(0, 80)}" (the filer's own description)` : '';
    if (f === 'D')
        return { field: 'funding', value: `SEC Form D filed ${x.date} (notice of securities offering)` };
    if (f === '6-K')
        return { field: 'foreign issuer report', value: `SEC 6-K filed ${x.date}${desc}` };
    if (/^NT /.test(f))
        return { field: 'late filing notice', value: `SEC ${f} filed ${x.date} (notification of late filing)` };
    if (/^(10-K|20-F|40-F)$/.test(f))
        return { field: 'results', value: `SEC ${f} annual report filed ${x.date}` };
    if (f === '10-Q')
        return { field: 'results', value: `SEC 10-Q quarterly report filed ${x.date}` };
    if (/^15(?:-|$)/.test(f))
        return { field: 'deregistration', value: `SEC ${f} filed ${x.date} (certification of termination of registration)` };
    if (/^25/.test(f))
        return { field: 'deregistration', value: `SEC ${f} filed ${x.date} (notification of removal from listing)` };
    if (/^(S-1|F-1)$/.test(f))
        return { field: 'securities offering', value: `SEC ${f} filed ${x.date} (registration statement)` };
    if (/^424B[1-5]$/.test(f))
        return { field: 'securities offering', value: `SEC ${f} filed ${x.date} (prospectus)` };
    if (f === 'DEFM14A' || f === 'PREM14A')
        return { field: 'acquisition', value: `SEC ${f} filed ${x.date} (merger proxy statement)` };
    if (f === 'SC TO-T')
        return { field: 'acquisition', value: `SEC ${f} filed ${x.date} (third party tender offer statement)` };
    if (f === 'SC 14D9')
        return { field: 'acquisition', value: `SEC ${f} filed ${x.date} (solicitation or recommendation statement)` };
    return null;
}
function filingEvents(x) {
    const codes = x.form.replace(/\/A$/, '') === '8-K' ? x.items.split(',').map(s => s.trim()).filter(Boolean) : [];
    if (codes.length)
        return codes.map(code => ({ ...filingTrigger({ ...x, items: code }), code }));
    const event = filingTrigger(x);
    return event ? [{ ...event, code: x.form }] : [];
}
// An SEC record is printed only when tied to this company: the CIK on its Wikidata entity, its US ticker on Wikidata, or one
// registrant on the SEC ticker list whose name is the company's name (or starts with it) and whose business address is in the
// company's country, for a company whose Wikidata entity was found through the website domain given. EDGAR runs for every
// company, US or not (foreign issuers file 20-F and 6-K). A miss is never written as "not an SEC registrant".
async function edgar(c, name, datedEvidence = false) {
    const at = now();
    let w = c.wikidata;
    let cik = w?.cik ? String(Number(w.cik)) : '', how = cik ? 'tied by the CIK on its Wikidata entity' : '';
    let sub, dependency;
    if (!cik) {
        const t = await secTickers();
        w = c.wikidata; // Identifiers may have arrived while the shared ticker fetch was pending.
        if (w?.cik) {
            cik = String(Number(w.cik));
            how = 'tied by the CIK on its Wikidata entity';
        }
        if (!t && !cik) {
            c.sources.push({ source: 'SEC EDGAR', status: 'unavailable', detail: 'the SEC ticker list did not load', at });
            return;
        }
        const rows = Object.values(t || {});
        const names = [...new Set([name, c.name].filter(Boolean).map(s => norm(String(s))))].filter(n => n.length >= 3);
        const uniq = (rs) => [...new Map(rs.map(r => [r.cik_str, r])).values()];
        const exact = uniq(rows.filter(r => names.includes(norm(r.title))));
        for (const n of names)
            registerNameHits(c, 'SEC EDGAR', n, exact.filter(r => norm(r.title) === n).length);
        const ticker = w?.usTicker;
        const byTicker = ticker ? rows.find(r => r.ticker.toUpperCase() === ticker) : undefined;
        if (cik) { /* A tied CIK needs no name search. */ }
        else if (byTicker) {
            cik = String(byTicker.cik_str);
            how = `tied by its US ticker ${w.usTicker} on Wikidata`;
        }
        else {
            const prefix = uniq(rows.filter(r => !exact.includes(r) && names.some(n => norm(r.title).startsWith(n + ' '))));
            const tickerMatches = uniq(rows.filter(r => name && r.ticker.toUpperCase() === name.trim().toUpperCase()));
            const cands = exact.length ? exact : tickerMatches.length ? tickerMatches : prefix;
            if (cands.length > 1 && !optionalLookupAllowed(c, 'SEC EDGAR', 'ambiguity candidates'))
                return;
            const examined = await Promise.all(cands.slice(0, 12).map(async (row) => {
                const sb = await submissions(String(row.cik_str));
                const website = cleanDomain(sb?.website), country = secBusinessCountry(sb);
                const exactName = !!sb?.name && names.includes(norm(String(sb.name)));
                const tie = sb ? identityTie(c, 'SEC EDGAR', sb.name || '', exact.length, country ? [country] : [], website ? [website] : []) : undefined;
                return { row, sb, website, tie: exactName || directTie(tie) ? tie : undefined };
            }));
            if (examined.length && examined.every(x => !x.sb)) {
                c.sources.push({ source: 'SEC EDGAR', status: 'unavailable', detail: 'submissions unavailable within the lookup budget', at });
                return;
            }
            const tied = preferDirect(examined.filter(x => x.tie));
            if (tied.length !== 1) {
                identityNotFound(c, 'SEC EDGAR', at);
                return;
            }
            const hit = tied[0];
            cik = String(hit.row.cik_str);
            sub = hit.sb;
            dependency = identityDependency(c, 'SEC EDGAR', sub.name, [secBusinessCountry(sub) || ''].filter(Boolean), hit.website ? [hit.website] : [], hit.tie);
            how = hit.tie === 'exact name' ? `tied by exact name (${sub.name}; exact registrant name)` : `exact registrant name (${sub.name}) tied by ${hit.tie}${hit.website ? ` (${hit.website})` : ''}`;
            recordDomain(c, hit.website || '', 'SEC EDGAR', `https://data.sec.gov/submissions/CIK${cik.padStart(10, '0')}.json`, at);
        }
    }
    sub = sub || await submissions(cik);
    if (!sub) {
        c.sources.push({ source: 'SEC EDGAR', status: 'unavailable', detail: 'submissions did not load', at });
        return;
    }
    if (identityConflict(c, 'SEC EDGAR', [secBusinessCountry(sub) || ''].filter(Boolean), [cleanDomain(sub.website) || ''].filter(Boolean))) {
        identityNotFound(c, 'SEC EDGAR', at);
        return;
    }
    const url = `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=${cik.padStart(10, '0')}`;
    rememberIdentity(c, 'SEC EDGAR', [secBusinessCountry(sub) || ''].filter(Boolean), [cleanDomain(sub?.website) || ''].filter(Boolean), { name: sub.name, exactOnly: how.startsWith('tied by exact name'), dependsOn: /on (?:its )?Wikidata/.test(how) ? 'Wikidata' : dependency });
    (c.aliasesBySource ||= {})['SEC EDGAR'] = [sub.name].filter(Boolean);
    if (Array.isArray(sub.tickers) && Array.isArray(sub.exchanges))
        (c.listingChecks ||= {})['SEC EDGAR'] = true;
    const rs = reports(sub);
    const periodic = rs.find((x) => PERIODIC.test(x.form));
    const annual = rs.find((x) => /^(10-K|20-F|40-F)$/.test(x.form));
    const ownershipFiling = rs.find((x) => /^(SC TO|DEFM14A|25|15)/.test(x.form));
    if (ownershipFiling)
        (0, ownership_ts_1.setOwnership)(c, { status: 'ownership review required', date: ownershipFiling.date, fact: { field: 'ownership', value: `SEC ${ownershipFiling.form} filed ${ownershipFiling.date}: takeover or delisting record; completion and parent require verification`, source: 'SEC EDGAR', url, fetched_at: at } });
    const dereg = rs.find((x) => DEREG.test(x.form));
    const fy = String(sub.fiscalYearEnd || '');
    c.ties.cik = cik;
    c.ties.how.push(how);
    c.secCountry = secBusinessCountry(sub);
    const add = (field, value) => c.facts.push({ field, value, source: 'SEC EDGAR', url, fetched_at: at });
    add('SEC registrant', `${sub.name} (CIK ${cik}; ${how})`);
    const tickers = (sub.tickers || []).map((tk, i) => `${(0, exports.exchangeLabel)(String(sub.exchanges?.[i] || ''))}: ${tk}`);
    const onExchange = (sub.exchanges || []).some((x) => x && !/^otc/i.test(x));
    // Listing status comes from EDGAR, not Wikidata: current tickers on the filer record, or a deregistration filing.
    const goneSince = dereg && (!periodic || periodic.date <= dereg.date) ? dereg : undefined;
    if (goneSince) {
        add('listing status', `no longer listed: SEC ${goneSince.form} filed ${goneSince.date}, and no periodic report since`);
        c.facts = c.facts.filter(f => !f.field.startsWith('stock exchange'));
        if (w)
            w.listed = [];
    }
    else if (tickers.length && !onExchange) {
        add('listing status', `traded over the counter only (${tickers.join(', ')}): not listed on a stock exchange${periodic ? `; latest report ${periodic.form} filed ${periodic.date}` : ''}`);
        c.facts = c.facts.filter(f => !f.field.startsWith('stock exchange'));
        if (w)
            w.listed = [];
        c.otc = true;
    }
    else if (onExchange && rs.some((x) => /^(10-K|10-Q|20-F|40-F)(\/A)?$/.test(x.form) && x.date <= now().slice(0, 10) && Date.now() - Date.parse(x.date) <= 548 * exports.DAY)) {
        add('listing (SEC EDGAR)', `${tickers.length ? tickers.join(', ') : sub.exchanges.join(', ')}${periodic ? `; latest report ${periodic.form} filed ${periodic.date}` : ''}`);
        if (w)
            w.listed = (sub.tickers || []).map((tk, i) => `${sub.exchanges?.[i] || 'US exchange'} (${tk})`).filter((x) => !/^otc/i.test(x));
        c.secListed = true;
    }
    else if (w?.usTicker && (!periodic || Date.now() - Date.parse(periodic.date) > 548 * exports.DAY)) {
        add('listing status', `Wikidata lists a US listing (${w.usTicker}), but EDGAR shows no current ticker and the last periodic report was ${periodic ? `filed ${periodic.date}` : 'not found'}: likely no longer listed`);
        c.facts = c.facts.filter(f => !f.field.startsWith('stock exchange'));
        w.listed = [];
    }
    if (annual?.form === '20-F' || annual?.form === '40-F')
        add('filer type', `foreign issuer (files ${annual.form} annual reports and 6-K current reports)`);
    if (fy)
        add('fiscal year end', `${fy.slice(2, 4)}/${fy.slice(0, 2)} (day/month), as filed`);
    if (sub.sicDescription)
        add('SEC industry code', `${sub.sic} ${sub.sicDescription}`);
    if (annual)
        add('latest annual report', `${annual.form} filed ${annual.date}`);
    const from = (0, exports.windowStart)();
    let documentsRead = 0;
    const filings = rs.filter((x) => x.date >= from).sort((a, b) => Number(/3\.01|4\.02/.test(b.items)) - Number(/3\.01|4\.02/.test(a.items)) || b.date.localeCompare(a.date)).slice(0, 6);
    for (const x of filings) {
        const events = filingEvents(x);
        if (!events.length)
            continue;
        const documentUrl = /^[\d-]+$/.test(x.acc || '') && /^[a-z0-9_.-]+\.(?:htm|html|txt)$/i.test(x.doc)
            ? 'https://www.sec.gov/Archives/edgar/data/' + Number(cik) + '/' + x.acc.replace(/-/g, '') + '/' + x.doc : url;
        let body = '';
        if (datedEvidence && optionalLookupAllowed(c, 'SEC EDGAR', 'filing detail') && documentsRead < 2 && documentUrl !== url && /^(8-K|6-K)(\/A)?$/.test(x.form)) {
            documentsRead++;
            const document = await getText(documentUrl, { timeoutMs: 1000, maxBytes: 400000 });
            if (document.ok) {
                const read = readPage(document.text);
                (0, signals_ts_1.observeFunding)(c, [read.title, read.description, ...read.blocks].join('. '), documentUrl, 'SEC EDGAR', at, x.date);
                body = read.blocks.filter(t => /\b(ai|artificial intelligence|machine learning|cloud|security|funding|financing|series [a-z])\b/i.test(t)).slice(0, 2).join('; ');
            }
        }
        for (const tr of events)
            c.news.push({ field: tr.field, event_code: tr.code, event_date: x.date, value: tr.value + (body ? ': ' + body : ''), source: 'SEC EDGAR', url: documentUrl, fetched_at: at, ...(documentUrl === url ? { listing: true } : {}) });
    }
    // Several 6-K reports with no description from the filer are one line with their dates.
    const sixK = c.news.filter(n => n.source === 'SEC EDGAR' && n.value.startsWith('SEC 6-K filed ') && !n.value.includes('"'));
    if (sixK.length > 1) {
        const dates = sixK.map(n => n.value.slice(14, 24));
        c.news = c.news.filter(n => !sixK.includes(n));
        c.news.push({ ...sixK[0], value: `SEC 6-K filed ${dates.join(', ')} (${dates.length} reports)` });
    }
    c.sources.push({ source: 'SEC EDGAR', status: 'found', detail: `${sub.name} (CIK ${cik}); ${how}`, url, at });
}
async function companyLookup(nameIn, domainIn, plan = {}) {
    const started = Date.now();
    const nm0 = cleanName(nameIn);
    const name = nm0.name;
    let domain = cleanDomain(domainIn);
    const c = { query: name || domain || '', domain, name, facts: [], sources: [], pages: [], tech: [], news: [], ties: { how: [] } };
    if (nm0.refused)
        c.refused = `${nm0.refused}, so it was not looked up`;
    if (typeof domainIn === 'string' && domainIn.trim() && !domain)
        c.refused = (c.refused ? c.refused + '; ' : '') + 'the domain is not a public company website domain (private, local, numeric or malformed addresses are refused), so it was not looked up';
    // A refused input stops the whole lookup (no fallback to the other field), so a bad value is never half used.
    if (c.refused || (!name && !domain))
        return c;
    const budgetMs = Math.min(7500, plan.budgetMs ?? 6000);
    await (0, lookup_budget_ts_1.runWithinLookupBudget)(budgetMs, async () => {
        let ready;
        const home = new Promise(resolve => { ready = resolve; });
        const source = (label, work, ms = 4500) => (0, lookup_budget_ts_1.runWithinLookupBudget)(ms, async () => {
            try {
                await work();
            }
            catch {
                c.sources.push({ source: label, status: 'unavailable', detail: 'source could not be read', at: now() });
            }
        }, () => { c.sources.push({ source: label, status: 'unavailable', detail: 'could not check within the source time budget', at: now() }); });
        const site = (d) => source('Company website', async () => {
            try {
                if (plan.site !== false && d)
                    await website(d, plan.pages || [], c, plan.maxPages ?? 3, ready);
            }
            finally {
                ready();
            }
        });
        const identityKey = () => JSON.stringify([c.name, c.domain, c.ties, (0, exports.identityCountries)(c), c.hints]);
        const firstIdentity = identityKey();
        const siteP = domain ? site(domain) : Promise.resolve();
        // Identity waits only for the first page, not its linked pages or another registry.
        const identity = domain ? (0, lookup_budget_ts_1.runWithinLookupBudget)(1800, () => home, () => undefined) : Promise.resolve();
        const wdP = plan.wikidata !== false ? source('Wikidata', () => wikidata(c, name, domain, identity)) : Promise.resolve();
        const companyIdentity = (async () => { await identity; if (!name && !c.name)
            await wdP; })();
        const wikiP = plan.wikidata !== false ? source('Wikipedia', async () => {
            if (!name)
                await identity;
            const title = name || c.name || homepageName(c);
            if (title)
                await wikipediaListing(c, title);
        }, 2500) : Promise.resolve();
        const tickerP = plan.edgar !== false ? secTickers() : Promise.resolve(undefined);
        const secP = plan.edgar !== false ? source('SEC EDGAR', async () => {
            await tickerP;
            if (!name)
                await companyIdentity;
            await edgar(c, name || c.name || homepageName(c), plan.datedEvidence);
        }) : Promise.resolve();
        const gleifP = plan.gleif !== false ? source('GLEIF', async () => {
            await gleif(c, name || c.name || homepageName(c), companyIdentity);
        }) : Promise.resolve();
        const signals = (d) => plan.signals === false ? [] : [
            source('Job boards', async () => { if (!name)
                await companyIdentity; await (0, signals_ts_1.jobBoards)(c, d, c.name || name); }),
            source('Company feed', () => (0, signals_ts_1.siteActivity)(c, d)),
            source('GitHub', () => (0, signals_ts_1.githubOrg)(c, d)),
            source('National registers', () => (0, signals_ts_1.registers)(c, d, c.name || name)),
        ];
        const signalPs = domain ? signals(domain) : [];
        await Promise.all([siteP, wdP, wikiP, secP, gleifP, ...signalPs]);
        if (!domain && c.wikidata?.website) {
            domain = cleanDomain(c.wikidata.website);
            c.domain = domain;
            c.derivedDomain = true;
            if (domain)
                await Promise.all([site(domain), ...signals(domain)]);
        }
        // Newly discovered links or legal names can rescue an early miss, without delaying any first attempt.
        const retry = (label, work) => {
            if (c.sources.some(s => s.source === label && s.status === 'found') || identityKey() === firstIdentity)
                return Promise.resolve();
            if (!optionalLookupAllowed(c, label, 'retry with new identity'))
                return Promise.resolve();
            c.sources = c.sources.filter(s => s.source !== label);
            return source(label, work, 1200);
        };
        await Promise.all([
            plan.wikidata !== false && (0, exports.identityCountries)(c).length ? retry('Wikidata', () => wikidata(c, c.name || name, domain)) : Promise.resolve(),
            plan.edgar !== false ? retry('SEC EDGAR', () => edgar(c, c.name || name, plan.datedEvidence)) : Promise.resolve(),
            plan.gleif !== false ? retry('GLEIF', () => gleif(c, c.wikidata?.legalName || c.name || name || homepageName(c))) : Promise.resolve(),
            ...(domain && plan.signals !== false ? [
                retry('Job boards', () => (0, signals_ts_1.jobBoards)(c, domain, c.name || name)),
                retry('GitHub', () => (0, signals_ts_1.githubOrg)(c, domain)),
                retry('Company feed', () => (0, signals_ts_1.siteActivity)(c, domain)),
            ] : []),
        ]);
    }, () => undefined);
    const planned = [plan.site !== false ? 'Company website' : '', plan.wikidata !== false ? 'Wikidata' : '', plan.gleif !== false ? 'GLEIF' : '', plan.edgar !== false ? 'SEC EDGAR' : '', ...(plan.signals !== false && domain ? ['Job boards', 'Company feed', 'Company sitemap', 'GitHub'] : [])].filter(Boolean);
    for (const src of planned)
        if (!c.sources.some(s => s.source === src))
            c.sources.push({ source: src, status: 'unavailable', detail: `no answer within the ${budgetMs / 1000} second lookup budget`, at: now() });
    // A name with no domain that Wikidata could not settle: US registrants whose name starts with it are candidates too.
    if (!domain && name && !c.wikidata && budgetMs - (Date.now() - started) >= 1000 && optionalLookupAllowed(c, 'SEC EDGAR', 'additional ambiguous names')) {
        c.ambiguous ||= [];
        const t = await (0, lookup_budget_ts_1.runWithinLookupBudget)(Math.min(1500, budgetMs - (Date.now() - started)), secTickers, () => undefined);
        const want = norm(name);
        for (const r of Object.values(t || {}).filter(r => { const n = norm(r.title); return n === want || n.startsWith(want + ' '); }).slice(0, 4))
            if (!c.ambiguous.some(a => norm(a.label) === norm(r.title)))
                c.ambiguous.push({ label: r.title, description: `SEC registrant, ticker ${r.ticker}, ${(0, exports.exchangeLabel)(r.exchange)}`, source: 'SEC EDGAR', url: `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=${String(r.cik_str).padStart(10, '0')}` });
        if (!c.ambiguous.length)
            delete c.ambiguous;
    }
    else if (!domain && name && !c.wikidata && budgetMs - (Date.now() - started) < 1000)
        c.sources.push({ source: 'SEC EDGAR', status: 'skipped', detail: 'additional ambiguous names skipped: less than one second of lookup budget remains', at: now() });
    for (const f of c.news)
        if (/acquisition|merger/.test(f.field))
            (0, ownership_ts_1.observeOwnership)(c, f.value, f);
    const snapshot = structuredClone(c);
    reconcileIdentity(snapshot);
    reconcileSources(snapshot);
    rememberPublicCompany(snapshot);
    return snapshot;
}
// Round 4 (red team: for an ambiguous name, state the assumption and still answer): a name with no domain that the registries
// cannot settle is tried as name.com. It is used only when that homepage answers on its own domain and its title names the
// company; the answer then says so at the top and lists the other companies of that name. Otherwise the candidates are listed.
// Round 6 (red team round 3, S12: "Circles" in a telco product context was read as circles.com, a workplace hospitality firm):
// the guess must also fit the seller's context. When other companies share the name, or a context is given, the homepage must
// mention a word of that context (product category or typed industries); otherwise nothing is assumed and the seller is asked.
const CTX_STOP = new Set(['software', 'platform', 'platforms', 'solution', 'solutions', 'service', 'services', 'system', 'systems', 'management', 'tool', 'tools', 'product', 'products', 'company', 'companies', 'business', 'enterprise', 'with', 'from', 'that', 'their', 'your', 'for', 'and', 'the']);
// Round 6 on the uniq6 draft: Circles' hospitality homepage passed on common words ("mobile", "network"), so common words do not
// count, synonyms are distinctive terms only, and with two or more context words at least two must appear (whole words).
const CTX_COMMON = new Set(['mobile', 'operators', 'operator', 'network', 'networks', 'teams', 'team', 'online', 'digital', 'data', 'cloud', 'app', 'apps', 'users', 'customers', 'customer', 'automation', 'modern', 'smart', 'global', 'leading', 'best', 'new']);
const CTX_SYN = { telco: ['telecom', 'telco', 'telecommunications', 'mobile operator', 'carrier', 'bss', 'oss'], telecom: ['telecom', 'telco', 'telecommunications', 'mobile operator', 'carrier'], bss: ['bss', 'billing', 'charging', 'telecom', 'telco'], fintech: ['payment', 'payments', 'banking', 'lending', 'fintech'], logistics: ['logistics', 'shipping', 'freight', 'supply chain'], hr: ['payroll', 'hiring', 'workforce', 'hris'] };
// Round 7 on the uniq7 draft (mercury.com passed "contract review AI for law firms" on body words such as "contractors"): when a
// headline is given (homepage title, description and the top of the page, or a Wikidata description), at least one distinctive
// context word must appear there too, since that is where a company says what it does.
function contextFits(text, context, headline) {
    const all = context.toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length >= 3 && !CTX_STOP.has(w));
    const words = [...new Set(all.filter(w => !CTX_COMMON.has(w)))];
    if (!words.length)
        return true;
    const hasIn = (src) => { const t = ` ${src.toLowerCase().replace(/[^a-z0-9]+/g, ' ')} `; return (x) => t.includes(` ${x} `) || t.includes(` ${x}s `) || (x.length >= 7 && t.includes(` ${x.slice(0, x.length - 2)}`)); };
    // Round 8 (red team round 5, R17: Mercury with "business banking fraud monitoring" was refused, though its headline says
    // banking): with a headline, a distinctive context word in the headline is enough; the body count applies only without one.
    if (headline !== undefined) {
        const inHead = hasIn(headline);
        return words.some(w => (CTX_SYN[w] || [w]).some(inHead));
    }
    const has = hasIn(text);
    const hits = words.filter(w => (CTX_SYN[w] || [w]).some(has)).length;
    return hits >= Math.min(2, words.length);
}
// Round 7 (red team round 4, R8: "Mercury" with "contract review AI for law firms" was read as mercury.com, a bank account
// company): when the context describes the named company itself (selfContext, the seller's own product), a name Wikidata settles
// must fit that context too: its Wikidata description, industry and homepage words. Otherwise nothing is assumed or printed.
async function companyLookupOrGuess(nameIn, domainIn, plan = {}, context = '', selfContext = false) {
    const t0 = Date.now();
    const deadline = t0 + Math.min(7500, plan.budgetMs ?? 7500);
    const c = await companyLookup(nameIn, domainIn, { ...plan, budgetMs: domainIn ? plan.budgetMs : Math.min(3500, plan.budgetMs ?? 3500) });
    const name = cleanName(nameIn).name;
    if (selfContext && !domainIn && name && !c.refused && context.trim() && c.wikidata && !c.ambiguous?.length) {
        const desc = c.facts.find(f => f.field === 'description')?.value || '';
        const text = [desc, c.wikidata.industries.join(' '), c.homeText || ''].join(' ');
        if (!contextFits(text, context, [desc, c.wikidata.industries.join(' '), (c.homeText || '').slice(0, 1500)].join(' '))) {
            const at = new Date().toISOString();
            return { query: name, name, facts: [], sources: [{ source: 'Wikidata', status: 'skipped', detail: 'the company found for this name does not fit your product context, so it was not used', at }], pages: [], tech: [], news: [], ties: { how: [] },
                guessRefused: { domain: c.domain || c.name || name, why: `the company that name resolves to${desc ? ` (${desc.slice(0, 70)})` : ''} does not mention your context (${context.trim().slice(0, 80)}) in its description or homepage` } };
        }
    }
    if (domainIn || !name || c.refused || c.identityUnresolved || (!c.ambiguous?.length && c.wikidata))
        return c;
    if (Date.now() >= deadline)
        return c;
    const guess = `${name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`;
    if (!cleanDomain(guess) || guess.length < 6)
        return c;
    const home = await getText(`https://${guess}/`, { timeoutMs: Math.min(2000, deadline - Date.now()), maxBytes: 400_000 });
    let fin = '';
    try {
        fin = new URL(home.url).hostname.replace(/^www\./, '');
    }
    catch { /* none */ }
    const title = readPage(home.text || '').title;
    const nameRe = new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    // The homepage must name the company: in its title, its og:site_name, or its copyright line.
    const site = (home.text.match(/<meta[^>]+property=["']og:site_name["'][^>]*content=["']([^"']+)["']/i) || [])[1] || '';
    const copy = (home.text.replace(/<[^>]+>/g, ' ').match(new RegExp(`(?:©|&copy;|copyright)\\s*(?:\\d{4}\\s*)?[^.]{0,30}?\\b${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b[^.]{0,30}`, 'i')) || [])[0] || '';
    const how = nameRe.test(title) ? `its homepage title, "${title.slice(0, 80)}", names ${name}` : nameRe.test(site) ? `its homepage site name is ${site.slice(0, 60)}` : copy ? `its homepage copyright line names ${name}` : '';
    if (!home.ok || !sameSite(fin, guess) || !how || /for sale|parked/i.test(title))
        return c;
    const others = (c.ambiguous || []).length > 0;
    if (others || context.trim()) {
        const p = readPage(home.text);
        const footer = (home.text.match(/<footer\b[^>]*>([^]*?)<\/footer>/i)?.[1] || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
        (0, ownership_ts_1.observeOwnership)(c, [p.title, footer].join('. '), { source: 'Company website', url: home.url, fetched_at: now() });
        const pageText = `${p.title} ${p.description} ${home.text.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').slice(0, 40_000)}`;
        const headline = `${p.title} ${p.description} ${pageText.slice((p.title + p.description).length + 2, (p.title + p.description).length + 1502)}`;
        if (!context.trim() || !contextFits(pageText, context, headline)) {
            c.guessRefused = { domain: guess, why: context.trim() ? `its homepage does not mention your context (${context.trim().slice(0, 80)})` : 'other companies share this name and no product context was given to choose between them' };
            return c;
        }
    }
    const left = Math.max(0, deadline - Date.now());
    if (!left)
        return c;
    const g = await companyLookup(name, guess, { ...plan, budgetMs: left });
    g.assumed = { domain: guess, why: how, alternatives: (c.ambiguous || []).filter(a => !a.website || !a.website.includes(guess)) };
    return g;
}
// --------------------------------------------------------------------------------------------------------------- print
// Round 5: escapeText treats every value as if it could start a line, so "(CIK 1544522)" showed as "(CIK 1544522\)" and
// "Remote - Canada" as "Remote \- Canada". A list marker needs the start of a line, so the escape is removed only where the
// digits or the space follow another character on the same line; anything at a line start stays escaped.
const e = (s) => (0, escape_inputs_ts_1.escapeText)(String(s ?? '')).replace(/(?<=[^\n\\0-9][0-9]{1,12})\\\)/g, ')').replace(/(?<=[^\n\s\\] )\\-/g, '-');
exports.e = e;
// A link address is never escaped as text (that would break it): only http(s) addresses pass, with brackets, quotes and spaces percent encoded.
function safeUrl(u) {
    try {
        const x = new URL(u);
        if (!/^https?:$/.test(x.protocol))
            return '';
        return x.href.replace(/[()\[\]<>"'\s\`]/g, ch => '%' + ch.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0'));
    }
    catch {
        return '';
    }
}
const cite = (f) => { const u = safeUrl(f.url); return `${u ? `[${(0, exports.e)(f.source)}](${u})` : (0, exports.e)(f.source)}, fetched ${f.fetched_at.slice(0, 16).replace('T', ' ')} UTC`; };
exports.cite = cite;
function sourcesBlock(cs) {
    const lines = [];
    for (const c of cs) {
        reconcileSources(c);
        lines.push(`- **${(0, exports.e)(c.name || c.query || 'company')}**${c.domain ? ` (${(0, exports.e)(c.domain)})` : ''}: ` + c.sources.map(s => `${(0, exports.e)(s.source)} ${s.status}${s.detail ? ` (${(0, exports.e)(s.detail)})` : ''}`).join('; '));
    }
    return lines.join('\n');
}
// Facts as a numbered list, each with its source link and fetch time (the evidence the answer is built from).
function factsTable(c, fields) {
    const rows = c.facts.filter(f => !fields || fields.includes(f.field));
    if (!rows.length)
        return '_No company facts found in Wikidata, GLEIF, SEC EDGAR, job boards, its own feed and sitemap, GitHub or a national register: MISSING._';
    return rows.map((f, i) => `${i + 1}. **${(0, exports.e)(f.field)}:** ${(0, exports.e)(f.value)} (${(0, exports.cite)(f)})`).join('\n');
}
function found(cs) { return cs.reduce((n, c) => n + c.facts.length + c.tech.length + c.news.length + c.pages.length, 0); }
//# sourceMappingURL=lookup.js.map