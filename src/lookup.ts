// Uniqueness rebuild (4 Dec 2026, SPEC-ICP.md): call time lookups of public company facts from free sources with no key.
// Every fact carries its source link and fetch time. Nothing found prints as MISSING. Company facts only: no person pages,
// no contact data, nothing behind a login. No disk or user data storage: a short in memory cache per instance only.
import { escapeText } from './escape-inputs.ts';

export type Fact = { field: string; value: string; source: string; url: string; fetched_at: string };
export type SourceStatus = { source: string; status: 'found' | 'not found' | 'unavailable' | 'skipped'; detail: string; url?: string; at: string };
export type Page = { url: string; kind: string; title: string; description: string; blocks: string[]; dates: string[]; fetched_at: string };
export type Company = {
  query: string; domain?: string; name?: string;
  facts: Fact[]; sources: SourceStatus[]; pages: Page[]; tech: Fact[]; news: Fact[];
  wikidata?: { id: string; industries: string[]; industryIds: string[]; countries: string[]; countryIds: string[]; listed: string[]; parent: string[]; subsidiaries: string[]; employees?: string; inception?: string; website?: string };
};

const UA = 'HelixGTMResearch/1.0 (+https://gtmhelix.com/bot)';
const SEC_UA = 'Helix GTM Consulting research tools (https://gtmhelix.com)';
const now = () => new Date().toISOString();
const EMAIL = /[\w.+-]+@[\w-]+\.[\w.-]+/;
const PHONE = /(\+\d[\d\s().-]{7,}\d|\(\d{2,4}\)\s?\d{3,4}[\s-]\d{3,4}|\b\d{3}[\s.-]\d{3}[\s.-]\d{4}\b|\b\d{5}\s\d{5}\b)/;
const COOKIE = /cookie|consent|privacy preference|accept all/i;

// ---------------------------------------------------------------------------------------------------------------- http
type Got = { ok: boolean; status: number; url: string; text: string; error?: string };
export async function getText(url: string, opts: { timeoutMs?: number; maxBytes?: number; headers?: Record<string, string> } = {}): Promise<Got> {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), opts.timeoutMs ?? 5000);
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'text/html,application/json;q=0.9,*/*;q=0.5', ...(opts.headers || {}) }, redirect: 'follow', signal: ctl.signal });
    const max = opts.maxBytes ?? 1_000_000;
    let text = '';
    if (res.body) {
      const reader = res.body.getReader();
      const dec = new TextDecoder('utf-8');
      let n = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        n += value.byteLength;
        text += dec.decode(value, { stream: true });
        if (n >= max) { try { await reader.cancel(); } catch { /* ignore */ } break; }
      }
    }
    return { ok: res.ok, status: res.status, url: res.url || url, text };
  } catch (e) {
    const msg = e instanceof Error ? (e.name === 'AbortError' ? 'timed out' : e.message) : 'error';
    return { ok: false, status: 0, url, text: '', error: msg.slice(0, 80) };
  } finally { clearTimeout(t); }
}
async function getJson(url: string, opts: Parameters<typeof getText>[1] = {}): Promise<{ data?: any; got: Got }> {
  const got = await getText(url, { ...opts, headers: { Accept: 'application/json', ...(opts?.headers || {}) } });
  if (!got.ok) return { got };
  try { return { data: JSON.parse(got.text), got }; } catch { return { got: { ...got, ok: false, error: 'not JSON' } }; }
}
const why = (g: Got) => g.error || (g.status ? `HTTP ${g.status}` : 'no answer');

const cache = new Map<string, { at: number; value: unknown }>();
async function cached<T>(key: string, fn: () => Promise<T>): Promise<T> {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < 600_000) return hit.value as T;
  const value = await fn();
  cache.set(key, { at: Date.now(), value });
  if (cache.size > 200) cache.delete(cache.keys().next().value as string);
  return value;
}

// ------------------------------------------------------------------------------------------------------------- domains
export function cleanDomain(input: unknown): string | undefined {
  if (typeof input !== 'string') return undefined;
  let s = input.trim().toLowerCase();
  if (!s) return undefined;
  s = s.replace(/^[a-z]+:\/\//, '').replace(/^www\./, '').split(/[/?#\s]/)[0].replace(/:\d+$/, '');
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(s) || s.length > 253) return undefined;
  if (/^(localhost|[\d.]+)$/.test(s) || /\.(local|internal|test|example|invalid)$/.test(s)) return undefined;
  // Person profile and social hosts are never looked up (company facts only).
  if (/(^|\.)(linkedin\.com|facebook\.com|x\.com|twitter\.com|instagram\.com|github\.com|crunchbase\.com|google\.com)$/.test(s)) return undefined;
  return s;
}
const sameSite = (host: string, domain: string) => { const h = host.replace(/^www\./, ''); return h === domain || h.endsWith('.' + domain) || domain.endsWith('.' + h); };

// ------------------------------------------------------------------------------------------------------------- website
function decode(s: string): string {
  return s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;|&rsquo;|&#8217;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&#(\d+);/g, (_, n) => { const c = Number(n); return c > 31 && c < 65536 ? String.fromCharCode(c) : ' '; });
}
const strip = (s: string) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
export function readPage(html: string): { title: string; description: string; blocks: string[]; dates: string[]; links: string[] } {
  const title = strip((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '').slice(0, 200);
  const md = html.match(/<meta[^>]+(?:name|property)=["'](?:description|og:description)["'][^>]*>/i);
  let description = md ? decode((md[0].match(/content=["']([^"']*)["']/i) || [])[1] || '').trim().slice(0, 300) : '';
  if (EMAIL.test(description) || PHONE.test(description)) description = '';
  const body = html.replace(/<(script|style|noscript|svg|nav|footer|header|form|template|iframe|button|select)\b[\s\S]*?<\/\1>/gi, ' ');
  const blocks: string[] = [];
  const seen = new Set<string>();
  for (const m of body.matchAll(/<(h1|h2|h3|p|li|td|blockquote|figcaption)\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
    const t = strip(m[2]);
    if (t.length < 30 || t.length > 280 || seen.has(t) || COOKIE.test(t) || EMAIL.test(t) || PHONE.test(t)) continue;
    seen.add(t); blocks.push(t);
    if (blocks.length >= 40) break;
  }
  const dates = [...new Set([...html.matchAll(/<time[^>]+datetime=["']([^"']+)["']/gi)].map(m => m[1].slice(0, 10)))].slice(0, 10);
  const links = [...html.matchAll(/<a\b[^>]*href=["']([^"'#]+)["']/gi)].map(m => m[1]).slice(0, 600);
  return { title, description, blocks, dates, links };
}

async function robotsAllows(domain: string): Promise<(path: string) => boolean> {
  return cached('robots:' + domain, async () => {
    const got = await getText(`https://${domain}/robots.txt`, { timeoutMs: 2000, maxBytes: 300_000 });
    if (!got.ok) return (_: string) => true;
    // Groups: consecutive User-agent lines share the rules that follow. Rules for our agent win over the * group.
    type Rule = { allow: boolean; re: RegExp; len: number };
    const groups: { agents: string[]; rules: Rule[] }[] = [];
    let cur: { agents: string[]; rules: Rule[] } | null = null, lastWasAgent = false;
    const toRe = (v: string) => {
      const end = v.endsWith('$');
      const body = (end ? v.slice(0, -1) : v).split('*').map(part => part.replace(/[.+?^${}()|[\]\\]/g, ch => '\\' + ch)).join('.*');
      return new RegExp('^' + body + (end ? '$' : ''));
    };
    for (const raw of got.text.split(/\r?\n/)) {
      const line = raw.replace(/#.*/, '').trim();
      const m = line.match(/^([A-Za-z-]+)\s*:\s*(.*)$/);
      if (!m) continue;
      const k = m[1].toLowerCase(), v = m[2].trim();
      if (k === 'user-agent') { if (!cur || !lastWasAgent) { cur = { agents: [], rules: [] }; groups.push(cur); } cur.agents.push(v.toLowerCase()); lastWasAgent = true; continue; }
      lastWasAgent = false;
      if (!cur || !v || (k !== 'allow' && k !== 'disallow')) continue;
      try { cur.rules.push({ allow: k === 'allow', re: toRe(v), len: v.length }); } catch { /* skip a bad rule */ }
    }
    const mine = groups.filter(g => g.agents.some(a => a.includes('helixgtmresearch')));
    const rules = (mine.length ? mine : groups.filter(g => g.agents.includes('*'))).flatMap(g => g.rules);
    return (path: string) => {
      let best: Rule | undefined;
      for (const r of rules) if (r.re.test(path) && (!best || r.len > best.len || (r.len === best.len && r.allow))) best = r;
      return !best || best.allow;
    };
  }) as Promise<(path: string) => boolean>;
}

const PAGE_KINDS: [string, RegExp][] = [
  ['customers', /\/(customers?|case-stud(y|ies)|success-stor(y|ies)|clients?|testimonials?)(\/|$)/i],
  ['industries', /\/(industr(y|ies)|sectors?|verticals?)(\/|$)/i],
  ['solutions', /\/(solutions?|use-cases?|products?|platform)(\/|$)/i],
  ['pricing', /\/(pricing|plans)(\/|$)/i],
  ['careers', /\/(careers?|jobs|join-us|work-with-us)(\/|$)/i],
  ['security', /\/(security|trust|trust-center|compliance)(\/|$)/i],
  ['suppliers', /\/(suppliers?|vendors?|procurement|supplier-portal)(\/|$)/i],
  ['news', /\/(news|newsroom|press|press-releases|media|blog)(\/|$)/i],
  ['about', /\/(about|about-us|company|who-we-are)(\/|$)/i],
  ['investors', /\/(investors?|investor-relations|ir)(\/|$)/i],
];

const TECH: [RegExp, string][] = [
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
export function techHints(html: string): string[] {
  const hosts = [...html.matchAll(/<(?:script|link|iframe|img)\b[^>]*(?:src|href)=["']([^"']+)["']/gi)].map(m => m[1]);
  const found = new Set<string>();
  for (const h of hosts) for (const [re, name] of TECH) if (re.test(h)) found.add(name);
  return [...found].sort();
}

export async function website(domain: string, want: string[], c: Company, maxPages = 3): Promise<string> {
  const at = now();
  let allowed = await robotsAllows(domain);
  if (!allowed('/')) { c.sources.push({ source: 'Company website', status: 'skipped', detail: 'robots.txt disallows', url: `https://${domain}/robots.txt`, at }); return ''; }
  let home = await getText(`https://${domain}/`, { timeoutMs: 3500 });
  if (!home.ok && !domain.startsWith('www.')) home = await getText(`https://www.${domain}/`, { timeoutMs: 2000 });
  if (!home.ok) { c.sources.push({ source: 'Company website', status: 'unavailable', detail: why(home), url: `https://${domain}/`, at }); return ''; }
  let finalHost = domain;
  try { finalHost = new URL(home.url).hostname; } catch { /* keep */ }
  // A redirect to the same brand on another domain (icicibank.com to icici.bank.in) is followed; any other site is not.
  const brandLabel = domain.split('.')[0].replace(/bank$|group$|inc$|hq$/, '');
  const sameBrand = brandLabel.length >= 3 && finalHost.split('.').some(l => l === brandLabel || l === domain.split('.')[0]);
  if (!sameSite(finalHost, domain) && !sameBrand) { c.sources.push({ source: 'Company website', status: 'skipped', detail: `redirects off site to ${finalHost}`, url: `https://${domain}/`, at }); return ''; }
  if (!sameSite(finalHost, domain)) { domain = finalHost.replace(/^www\./, ''); allowed = await robotsAllows(domain); }
  if (/\/(login|signin|sign-in|sso|auth|account)(\/|$|\?)/i.test(new URL(home.url).pathname)) { c.sources.push({ source: 'Company website', status: 'skipped', detail: 'redirects to a login page', url: home.url, at }); return ''; }
  const p = readPage(home.text);
  c.pages.push({ url: home.url, kind: 'home', title: p.title, description: p.description, blocks: p.blocks.slice(0, 8), dates: p.dates, fetched_at: at });
  for (const t of techHints(home.text)) c.tech.push({ field: 'technology seen on homepage', value: t, source: 'Company website', url: home.url, fetched_at: at });
  // Pick linked pages of the wanted kinds, same site only, robots respected.
  const picked = new Map<string, string>();
  for (const href of p.links) {
    let u: URL;
    try { u = new URL(href, home.url); } catch { continue; }
    if (!/^https?:$/.test(u.protocol) || !sameSite(u.hostname, domain) || !allowed(u.pathname)) continue;
    for (const [kind, re] of PAGE_KINDS) {
      if (!want.includes(kind) || picked.has(kind) || !re.test(u.pathname)) continue;
      if (u.pathname.split('/').filter(Boolean).length > 2) continue;
      picked.set(kind, u.origin + u.pathname);
    }
  }
  const order = want.filter(k => picked.has(k)).slice(0, maxPages);
  const pages = await Promise.all(order.map(async kind => ({ kind, got: await getText(picked.get(kind)!, { timeoutMs: 2500 }), at: now() })));
  for (const { kind, got, at: pat } of pages) {
    if (!got.ok) { c.sources.push({ source: `Company website (${kind} page)`, status: 'unavailable', detail: why(got), url: picked.get(kind), at: pat }); continue; }
    const r = readPage(got.text);
    c.pages.push({ url: got.url, kind, title: r.title, description: r.description, blocks: r.blocks.slice(0, 12), dates: r.dates, fetched_at: pat });
  }
  const kinds = c.pages.map(x => x.kind).join(', ');
  c.sources.push({ source: 'Company website', status: 'found', detail: `pages read: ${kinds}${want.length && !order.length ? '; none of the wanted pages linked from the homepage' : ''}`, url: home.url, at });
  return home.text;
}

// ------------------------------------------------------------------------------------------------------------ wikidata
const WD = 'https://www.wikidata.org/w/api.php';
const BUSINESS = new Set(['Q4830453', 'Q783794', 'Q6881511', 'Q891723', 'Q1058914', 'Q18388277', 'Q43229', 'Q161726', 'Q1589009', 'Q167037', 'Q219577', 'Q2659904', 'Q22687', 'Q658255', 'Q15911314', 'Q1331793', 'Q1320047', 'Q210167']);
function claimIds(e: any, p: string): string[] { return (e?.claims?.[p] || []).map((c: any) => c?.mainsnak?.datavalue?.value?.id).filter(Boolean); }
function claimStr(e: any, p: string): string[] { return (e?.claims?.[p] || []).map((c: any) => c?.mainsnak?.datavalue?.value).filter((v: any) => typeof v === 'string'); }
function hostOf(u: string): string { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } }

export async function wikidata(c: Company, name: string | undefined, domain: string | undefined): Promise<void> {
  const at = now();
  const term = name || (domain ? domain.split('.')[0] : '');
  if (!term) { c.sources.push({ source: 'Wikidata', status: 'skipped', detail: 'no company name or domain', at }); return; }
  const s = await getJson(`${WD}?action=wbsearchentities&search=${encodeURIComponent(term)}&language=en&type=item&limit=7&format=json&origin=*`, { timeoutMs: 4000 });
  if (!s.data) { c.sources.push({ source: 'Wikidata', status: 'unavailable', detail: why(s.got), at }); return; }
  const ids: string[] = (s.data.search || []).map((x: any) => x.id).filter(Boolean);
  if (!ids.length) { c.sources.push({ source: 'Wikidata', status: 'not found', detail: `no entity for "${term}"`, at }); return; }
  const g = await getJson(`${WD}?action=wbgetentities&ids=${ids.join('|')}&props=claims|labels|descriptions&languages=en&format=json&origin=*`, { timeoutMs: 4000, maxBytes: 4_000_000 });
  if (!g.data) { c.sources.push({ source: 'Wikidata', status: 'unavailable', detail: why(g.got), at }); return; }
  const ents: any[] = ids.map(id => g.data.entities?.[id]).filter(Boolean);
  const isBiz = (e: any) => claimIds(e, 'P31').some(q => BUSINESS.has(q)) || claimIds(e, 'P452').length > 0 || (e.claims?.P1128 || []).length > 0 || claimIds(e, 'P159').length > 0;
  let pick: any;
  // With a domain: the official website (P856) must be that site. A company typed entity is enough; otherwise the entity's
  // label must be the company's own name (so a software package that links to the same site is not taken). The same brand
  // on another top level domain (backmarket.fr for backmarket.com) counts only with that name match.
  const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const brand = domain ? domain.split('.')[0] : '';
  const named = (e: any) => { const l = squash(e.labels?.en?.value || ''); return !!l && (l === squash(term) || l === squash(brand)); };
  if (domain) pick = ents.find(e => claimStr(e, 'P856').some(u => { const h = hostOf(u); return h && (h === domain || sameSite(h, domain)); }) && (isBiz(e) || named(e)))
    || ents.find(e => named(e) && isBiz(e) && claimStr(e, 'P856').some(u => hostOf(u).split('.')[0] === brand));
  else pick = ents.filter(e => isBiz(e) && (e.labels?.en?.value || '').toLowerCase() === term.toLowerCase());
  if (Array.isArray(pick)) {
    if (pick.length !== 1) {
      c.sources.push({ source: 'Wikidata', status: 'not found', detail: pick.length ? `${pick.length} companies named "${term}"; add the company's website domain to pick one` : `no company entity for "${term}"${domain ? '' : '; add the website domain'}`, at });
      return;
    }
    pick = pick[0];
  }
  if (!pick) { c.sources.push({ source: 'Wikidata', status: 'not found', detail: `no company entity whose official website is ${domain}`, at }); return; }
  const id = pick.id, url = `https://www.wikidata.org/wiki/${id}`;
  const refs = [...new Set(['P31', 'P452', 'P17', 'P159', 'P414', 'P749', 'P355'].flatMap(p => claimIds(pick, p)))].slice(0, 50);
  const labels: Record<string, string> = {};
  if (refs.length) {
    const l = await getJson(`${WD}?action=wbgetentities&ids=${refs.join('|')}&props=labels&languages=en&format=json&origin=*`, { timeoutMs: 3500, maxBytes: 2_000_000 });
    for (const [q, e] of Object.entries<any>(l.data?.entities || {})) labels[q] = e?.labels?.en?.value || q;
  }
  // A referenced item with no English label is left out (never printed as a bare Q number).
  const lab = (p: string, max = 15) => claimIds(pick, p).filter(q => labels[q] && labels[q] !== q).slice(0, max).map(q => labels[q]);
  const emp = (pick.claims?.P1128 || []).map((cl: any) => ({ n: cl?.mainsnak?.datavalue?.value?.amount, t: cl?.qualifiers?.P585?.[0]?.datavalue?.value?.time }))
    .filter((x: any) => x.n).sort((a: any, b: any) => String(b.t || '').localeCompare(String(a.t || '')))[0];
  const inc = pick.claims?.P571?.[0]?.mainsnak?.datavalue?.value?.time;
  const ticker = (pick.claims?.P414 || []).map((cl: any) => cl?.qualifiers?.P249?.[0]?.datavalue?.value).filter(Boolean)[0];
  const w = c.wikidata = {
    id, industries: lab('P452'), industryIds: claimIds(pick, 'P452').filter(q => labels[q] && labels[q] !== q), countries: lab('P17'), countryIds: claimIds(pick, 'P17'),
    listed: lab('P414').map(x => ticker ? `${x} (${ticker})` : x), parent: lab('P749'), subsidiaries: lab('P355'),
    employees: emp ? `${Number(String(emp.n).replace('+', '')).toLocaleString('en-US')}${emp.t ? ` (as of ${String(emp.t).slice(1, 5)})` : ''}` : undefined,
    inception: inc ? String(inc).slice(1, 5) : undefined, website: claimStr(pick, 'P856')[0],
  };
  c.name = c.name || pick.labels?.en?.value;
  const add = (field: string, value: string | undefined) => { if (value) c.facts.push({ field, value, source: 'Wikidata', url, fetched_at: at }); };
  add('name', pick.labels?.en?.value); add('description', pick.descriptions?.en?.value);
  add('industry', w.industries.join(', ')); add('country', w.countries.join(', ')); add('headquarters', lab('P159', 2).join(', '));
  add('employees', w.employees); add('founded', w.inception); add('stock exchange', w.listed.join(', '));
  add('parent organisation', w.parent.join(', ')); add('subsidiaries', w.subsidiaries.length ? `${w.subsidiaries.length} listed, for example ${w.subsidiaries.slice(0, 5).join(', ')}` : undefined);
  add('official website', w.website);
  c.sources.push({ source: 'Wikidata', status: 'found', detail: `${pick.labels?.en?.value || id} (${id})`, url, at });
}

// --------------------------------------------------------------------------------------------------------------- GLEIF
const SUFFIX = /\b(inc|incorporated|ltd|limited|llc|plc|pvt|private|corp|corporation|co|company|gmbh|ag|sa|sas|bv|nv|pte|pty|ab|oy|spa|srl|kk|holdings?|group)\b\.?/g;
const norm = (s: string) => s.toLowerCase().replace(/[.,'()&-]/g, ' ').replace(SUFFIX, ' ').replace(/\s+/g, ' ').trim();
export async function gleif(c: Company, name: string | undefined): Promise<void> {
  const at = now();
  if (!name) { c.sources.push({ source: 'GLEIF', status: 'skipped', detail: 'no company name', at }); return; }
  const r = await getJson(`https://api.gleif.org/api/v1/lei-records?filter[fulltext]=${encodeURIComponent(name)}&page[size]=10`, { timeoutMs: 4000, maxBytes: 2_000_000, headers: { Accept: 'application/vnd.api+json' } });
  if (!r.data) { c.sources.push({ source: 'GLEIF', status: 'unavailable', detail: why(r.got), at }); return; }
  const want = norm(name);
  const recs: any[] = (r.data.data || []).filter((x: any) => norm(x?.attributes?.entity?.legalName?.name || '') === want && x?.attributes?.entity?.status === 'ACTIVE');
  if (!recs.length) { c.sources.push({ source: 'GLEIF', status: 'not found', detail: `no active legal entity named "${name}"`, at }); return; }
  const country = c.wikidata?.countries || [];
  const e = recs[0].attributes.entity, lei = recs[0].attributes.lei, url = `https://search.gleif.org/#/record/${lei}`;
  c.facts.push({ field: 'legal entity', value: `${e.legalName.name}, LEI ${lei}, registered in ${e.jurisdiction || e.legalAddress?.country || 'MISSING'}, status ${e.status}`, source: 'GLEIF', url, fetched_at: at });
  if (e.headquartersAddress?.city) c.facts.push({ field: 'legal entity headquarters (city)', value: `${e.headquartersAddress.city}, ${e.headquartersAddress.country}`, source: 'GLEIF', url, fetched_at: at });
  if (recs.length > 1) c.facts.push({ field: 'other legal entities with the same name', value: `${recs.length - 1} more (${recs.slice(1, 4).map((x: any) => x.attributes.entity.jurisdiction || x.attributes.entity.legalAddress?.country).join(', ')}); confirm which one signs`, source: 'GLEIF', url: `https://search.gleif.org/#/search/simpleSearch=${encodeURIComponent(name)}`, fetched_at: at });
  c.sources.push({ source: 'GLEIF', status: 'found', detail: `${recs.length} active record${recs.length > 1 ? 's' : ''}${country.length ? '' : ''}`, url, at });
}

// --------------------------------------------------------------------------------------------------------------- GDELT
const TRIGGERS: [string, RegExp][] = [
  ['funding', /\b(raises?|raised|funding|series [a-f]|investment round|valuation)\b/i], ['acquisition', /\b(acquires?|acquired|acquisition|merger|buys)\b/i],
  ['leadership change', /\b(appoints?|appointed|names? new|new (ceo|cfo|cto|ciso|cro|cmo)|steps down|resigns?)\b/i], ['layoffs', /\b(layoffs?|job cuts|cuts jobs|redundanc)/i],
  ['expansion', /\b(expands?|expansion|opens? (new|office)|launch(es|ed)? in|enters)\b/i], ['partnership', /\b(partners? with|partnership|alliance)\b/i],
  ['regulation', /\b(regulator|fined|penalty|compliance|licen[cs]e|sanction)/i], ['outage or breach', /\b(outage|breach|hack(ed)?|ransomware|cyberattack|data leak)\b/i],
  ['product launch', /\b(launch(es|ed)?|unveils?|introduces?|announces? new)\b/i], ['results', /\b(results|revenue|profit|earnings|quarter)\b/i],
];
export const triggerOf = (t: string) => (TRIGGERS.find(([, re]) => re.test(t)) || ['news'])[0];
export async function gdelt(c: Company, name: string | undefined): Promise<void> {
  const at = now();
  if (!name) { c.sources.push({ source: 'GDELT news (90 days)', status: 'skipped', detail: 'no company name', at }); return; }
  const q = `"${name.replace(/"/g, '')}"`;
  const url = `https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent(q)}&mode=artlist&format=json&maxrecords=15&timespan=90d&sort=datedesc`;
  const r = await getJson(url, { timeoutMs: 4000 });
  if (!r.data) { c.sources.push({ source: 'GDELT news (90 days)', status: 'unavailable', detail: why(r.got), at }); return; }
  const low = name.toLowerCase();
  const arts = (r.data.articles || []).filter((a: any) => String(a.title || '').toLowerCase().includes(low)).slice(0, 6);
  for (const a of arts) {
    const d = String(a.seendate || '');
    c.news.push({ field: triggerOf(a.title), value: `${String(a.title).slice(0, 200)} (${a.domain || hostOf(a.url)}, ${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)})`, source: 'GDELT', url: a.url, fetched_at: at });
  }
  c.sources.push({ source: 'GDELT news (90 days)', status: arts.length ? 'found' : 'not found', detail: `${arts.length} article${arts.length === 1 ? '' : 's'} naming ${name}`, url: 'https://www.gdeltproject.org/', at });
}

// ----------------------------------------------------------------------------------------------------------- SEC EDGAR
async function secTickers(): Promise<Record<string, { cik_str: number; ticker: string; title: string }> | undefined> {
  return cached('sec:tickers', async () => (await getJson('https://www.sec.gov/files/company_tickers.json', { timeoutMs: 4000, maxBytes: 3_000_000, headers: { 'User-Agent': SEC_UA } })).data);
}
export async function edgar(c: Company, name: string | undefined): Promise<void> {
  const at = now();
  const listedUS = (c.wikidata?.listed || []).some(x => /nasdaq|new york stock exchange|nyse/i.test(x));
  if (!listedUS) { c.sources.push({ source: 'SEC EDGAR', status: 'skipped', detail: 'not shown as US listed on Wikidata', at }); return; }
  const t = await secTickers();
  if (!t) { c.sources.push({ source: 'SEC EDGAR', status: 'unavailable', detail: 'ticker list did not load', at }); return; }
  const tick = ((c.wikidata?.listed || []).join(' ').match(/\(([A-Z.]{1,6})\)/) || [])[1];
  const want = norm(name || c.name || '');
  const row = Object.values(t).find(r => (tick && r.ticker === tick) || norm(r.title) === want);
  if (!row) { c.sources.push({ source: 'SEC EDGAR', status: 'not found', detail: 'no matching registrant', at }); return; }
  const cik = String(row.cik_str).padStart(10, '0');
  const s = await getJson(`https://data.sec.gov/submissions/CIK${cik}.json`, { timeoutMs: 4000, maxBytes: 3_000_000, headers: { 'User-Agent': SEC_UA } });
  if (!s.data) { c.sources.push({ source: 'SEC EDGAR', status: 'unavailable', detail: why(s.got), at }); return; }
  const url = `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=${cik}`;
  const f = s.data.filings?.recent || {};
  const i10k = (f.form || []).indexOf('10-K');
  const fy = String(s.data.fiscalYearEnd || '');
  if (fy) c.facts.push({ field: 'fiscal year end', value: `${fy.slice(2, 4)}/${fy.slice(0, 2)} (day/month)`, source: 'SEC EDGAR', url, fetched_at: at });
  if (s.data.sicDescription) c.facts.push({ field: 'SEC industry code', value: `${s.data.sic} ${s.data.sicDescription}`, source: 'SEC EDGAR', url, fetched_at: at });
  if (i10k >= 0) c.facts.push({ field: 'latest annual report (10-K)', value: `filed ${f.filingDate[i10k]}`, source: 'SEC EDGAR', url, fetched_at: at });
  if (f.form?.[0]) c.facts.push({ field: 'latest filing', value: `${f.form[0]} filed ${f.filingDate[0]}`, source: 'SEC EDGAR', url, fetched_at: at });
  c.sources.push({ source: 'SEC EDGAR', status: 'found', detail: `${row.title} (CIK ${row.cik_str})`, url, at });
}

// ---------------------------------------------------------------------------------------------------------- orchestrate
export type LookupPlan = { pages?: string[]; maxPages?: number; wikidata?: boolean; gleif?: boolean; news?: boolean; edgar?: boolean; site?: boolean };
export async function companyLookup(nameIn: unknown, domainIn: unknown, plan: LookupPlan = {}): Promise<Company> {
  const name = typeof nameIn === 'string' && nameIn.trim() ? nameIn.trim().slice(0, 120) : undefined;
  let domain = cleanDomain(domainIn);
  const c: Company = { query: name || domain || '', domain, name, facts: [], sources: [], pages: [], tech: [], news: [] };
  const budget = new Promise<void>(res => setTimeout(res, 6000));
  const site = (d: string | undefined) => plan.site !== false && d ? website(d, plan.pages || [], c, plan.maxPages ?? 3) : Promise.resolve(void c.sources.push({ source: 'Company website', status: 'skipped', detail: 'no website domain given or found', at: now() }));
  const work = (async () => {
    // With a domain, the website is read at the same time as Wikidata; without one, Wikidata first finds the official website.
    const siteEarly = domain ? site(domain) : null;
    if (plan.wikidata !== false) await wikidata(c, name, domain);
    if (!domain && c.wikidata?.website) { domain = cleanDomain(c.wikidata.website); c.domain = domain; }
    const nm = c.name || name;
    await Promise.all([
      siteEarly ?? site(domain),
      plan.gleif !== false ? gleif(c, nm) : Promise.resolve(),
      plan.news ? gdelt(c, nm) : Promise.resolve(),
      plan.edgar ? edgar(c, nm) : Promise.resolve(),
    ]);
  })();
  await Promise.race([work, budget]);
  return c;
}

// --------------------------------------------------------------------------------------------------------------- print
export const e = (s: unknown) => escapeText(String(s ?? ''));
// A link address is never escaped as text (that would break it): only http(s) addresses pass, with brackets, quotes and spaces percent encoded.
export function safeUrl(u: string): string {
  try { const x = new URL(u); if (!/^https?:$/.test(x.protocol)) return ''; return x.href.replace(/[()\[\]<>"'\s\`]/g, ch => '%' + ch.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0')); } catch { return ''; }
}
export const cite = (f: { source: string; url: string; fetched_at: string }) => { const u = safeUrl(f.url); return `${u ? `[${e(f.source)}](${u})` : e(f.source)}, fetched ${f.fetched_at.slice(0, 16).replace('T', ' ')} UTC`; };
export function sourcesBlock(cs: Company[]): string {
  const lines: string[] = [];
  for (const c of cs) {
    lines.push(`- **${e(c.name || c.query || 'company')}**${c.domain ? ` (${e(c.domain)})` : ''}: ` + c.sources.map(s => `${e(s.source)} ${s.status}${s.detail ? ` (${e(s.detail)})` : ''}`).join('; '));
  }
  return lines.join('\n');
}
export function factsTable(c: Company, fields?: string[]): string {
  const rows = c.facts.filter(f => !fields || fields.includes(f.field));
  if (!rows.length) return '_No company facts found in Wikidata, GLEIF or SEC EDGAR: MISSING._';
  return ['| Fact | Value | Source |', '|---|---|---|', ...rows.map(f => `| ${e(f.field)} | ${e(f.value).replace(/\|/g, '/')} | ${cite(f)} |`)].join('\n');
}
export function found(cs: Company[]): number { return cs.reduce((n, c) => n + c.facts.length + c.tech.length + c.news.length + c.pages.length, 0); }
