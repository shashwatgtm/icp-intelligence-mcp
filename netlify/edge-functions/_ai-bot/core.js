// AI bot visit counter (owner approval 22 Nov 2026, "Yes go ahead and build it").
// Counts page requests from known AI agents and search bots, per UTC day, page path and bot name, in Netlify Blobs.
// Stored per visit: a key made of the day (YYYY-MM-DD), the bot name (a word from BOTS below), the page path and a
// random id. Never stored: the IP address, the full User-Agent, cookies, query strings or anything else the visitor sent.
// A failure here never changes or blocks the page: people's requests are passed through untouched, and for bots the
// counting write runs after the page is returned, with every error swallowed.

// Known agents, checked in order, matched case-insensitively against the User-Agent. Sources: each vendor's crawler
// documentation (OpenAI, Anthropic, Perplexity, Google, Apple, Microsoft, Meta, Amazon, Common Crawl, DuckDuckGo,
// Mistral, Cohere, ByteDance). List reviewed 22 Nov 2026.
// Not here on purpose: Google-Extended and Applebot-Extended are robots.txt tokens only. They never appear in a
// User-Agent (Google crawls with Googlebot, Apple with Applebot), so they cannot be counted from requests.
export const BOTS = [
  ['OAI-SearchBot', /oai-searchbot/i],
  ['ChatGPT-User', /chatgpt-user/i],
  ['GPTBot', /gptbot/i],
  ['Claude-SearchBot', /claude-searchbot/i],
  ['Claude-User', /claude-user/i],
  ['ClaudeBot', /claudebot/i],
  ['anthropic-ai', /anthropic-ai/i],
  ['Perplexity-User', /perplexity-user/i],
  ['PerplexityBot', /perplexitybot/i],
  ['Google-CloudVertexBot', /google-cloudvertexbot/i],
  ['GoogleOther', /googleother/i],
  ['Googlebot', /googlebot/i],
  ['Applebot', /applebot/i],
  ['bingbot', /bingbot/i],
  ['Bytespider', /bytespider/i],
  ['CCBot', /ccbot/i],
  ['Amazonbot', /amazonbot/i],
  ['meta-externalagent', /meta-externalagent/i],
  ['meta-externalfetcher', /meta-externalfetcher/i],
  ['DuckAssistBot', /duckassistbot/i],
  ['MistralAI-User', /mistralai-user/i],
  ['cohere-ai', /cohere-ai/i],
];

export function botOf(userAgent) {
  if (typeof userAgent !== 'string' || !userAgent) return null;
  const ua = userAgent.slice(0, 512);
  for (const [name, re] of BOTS) if (re.test(ua)) return name;
  return null;
}

// Machine-readable files that AI agents read; counted alongside HTML pages.
const EXTRA = new Set(['/robots.txt', '/llms.txt', '/llms-full.txt', '/sitemap.xml']);
// Never counted, even if the edge config were to let them through.
const SKIP = /^\/(?:api|mcp|mcp-sse|\.netlify|_ai-bot-visits)(?:\/|$)|\/api\/|\.(?:css|m?js|map|json|png|jpe?g|gif|svg|webp|avif|ico|woff2?|ttf|otf|eot|pdf|webmanifest|mp4|webm|mp3|zip|gz|csv)$/i;

// One path per page: no query string, no index.html or .html, no trailing slash (except "/"), lower case, capped.
export function normalisePath(pathname) {
  let p = typeof pathname === 'string' ? pathname : '/';
  const cut = p.search(/[?#]/);
  if (cut >= 0) p = p.slice(0, cut);
  try { p = decodeURIComponent(p); } catch { /* keep the raw path */ }
  p = p.toLowerCase().replace(/\/{2,}/g, '/');
  if (!p.startsWith('/')) p = '/' + p;
  p = p.replace(/\/index\.html?$/, '/').replace(/\.html?$/, '');
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return (p || '/').slice(0, 200);
}

export function isCountablePath(pathname) {
  return typeof pathname === 'string' && !SKIP.test(pathname);
}

export function isCountableResponse(pathname, status, contentType) {
  if (status !== 200) return false;
  if (EXTRA.has(normalisePath(pathname))) return true;
  return /^text\/html\b/i.test(contentType || '');
}

// Draft and deploy-id URLs (...--site.netlify.app) and local runs write to a separate test store, so tests never mix
// with real counts.
export function storeNameFor(host) {
  const h = String(host || '').toLowerCase();
  return (/--[^.]+\.netlify\.app$/.test(h) || /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(h)) ? 'ai-bot-visits-test' : 'ai-bot-visits';
}

const b64url = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64url = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)));

export function visitKey(day, bot, path, id) { return `hits/${day}/${bot}/${b64url(path)}/${id}`; }
export function parseVisitKey(key) {
  const m = /^hits\/(\d{4}-\d{2}-\d{2})\/([A-Za-z0-9-]+)\/([A-Za-z0-9_-]+)\/[^/]+$/.exec(key);
  if (!m) return null;
  try { return { date: m[1], bot: m[2], path: unb64url(m[3]) }; } catch { return null; }
}

export function createCounter({ getStore, now = () => new Date(), uuid = () => crypto.randomUUID(), timeoutMs = 1500 }) {
  return async function counter(request, context) {
    let bot = null, path = '/', host = '';
    try {
      if (request.method !== 'GET') return;
      bot = botOf(request.headers.get('user-agent'));
      if (!bot) return; // people and unknown agents: untouched, no work done
      const url = new URL(request.url);
      if (!isCountablePath(url.pathname)) return;
      path = url.pathname; host = url.host;
    } catch { return; }
    const response = await context.next();
    try {
      if (isCountableResponse(path, response.status, response.headers.get('content-type'))) {
        const key = visitKey(now().toISOString().slice(0, 10), bot, normalisePath(path), uuid());
        const write = Promise.race([
          Promise.resolve().then(() => getStore(storeNameFor(host)).set(key, '1')),
          new Promise((resolve) => setTimeout(resolve, timeoutMs)),
        ]).catch(() => {});
        if (context && typeof context.waitUntil === 'function') context.waitUntil(write);
      }
    } catch { /* counting never affects the page */ }
    return response;
  };
}

// ---- Read endpoint: GET /_ai-bot-visits?from=YYYY-MM-DD&to=YYYY-MM-DD&format=json|csv[&store=test]
// Header x-ai-bot-visits-key must equal the AI_BOT_VISITS_KEY environment variable (set by the owner in Netlify).
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const addDays = (d, n) => new Date(Date.parse(d + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);

async function sameSecret(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))]);
  const u = new Uint8Array(x), v = new Uint8Array(y);
  let diff = 0;
  for (let i = 0; i < u.length; i++) diff |= u[i] ^ v[i];
  return diff === 0;
}

const csvCell = (s) => (/[",\n\r]/.test(String(s)) ? '"' + String(s).replace(/"/g, '""') + '"' : String(s));
export function toCsv(rows) {
  return ['date,site,path,bot,count', ...rows.map((r) => [r.date, r.site, r.path, r.bot, r.count].map(csvCell).join(','))].join('\n') + '\n';
}

export async function countDay(store, day) {
  const counts = new Map();
  let cursor;
  for (let page = 0; page < 500; page++) {
    const res = await store.list({ prefix: `hits/${day}/`, paginate: false, ...(cursor ? { cursor } : {}) });
    for (const b of res.blobs || []) {
      const v = parseVisitKey(b.key);
      if (!v) continue;
      const k = v.path + '\u0000' + v.bot;
      counts.set(k, (counts.get(k) || 0) + 1);
    }
    cursor = res.cursor || res.next_cursor;
    if (!cursor) break;
  }
  return [...counts].map(([k, count]) => { const [path, bot] = k.split('\u0000'); return { path, bot, count }; });
}

export function createReader({ getStore, getEnv, now = () => new Date() }) {
  return async function reader(request, context) {
    const json = (status, body) => new Response(JSON.stringify(body, null, 1) + '\n', { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
    try {
      if (request.method !== 'GET') return json(405, { error: 'GET only' });
      let secret = '';
      try { secret = getEnv('AI_BOT_VISITS_KEY') || ''; } catch { secret = ''; }
      if (!secret) return json(503, { error: 'Not configured: the AI_BOT_VISITS_KEY environment variable is not set on this site.' });
      const given = request.headers.get('x-ai-bot-visits-key') || '';
      if (!given || !(await sameSecret(given, secret))) return json(401, { error: 'Missing or wrong x-ai-bot-visits-key header.' });
      const url = new URL(request.url);
      const today = now().toISOString().slice(0, 10);
      const to = url.searchParams.get('to') || today;
      const from = url.searchParams.get('from') || addDays(to, -6);
      if (!DAY.test(from) || !DAY.test(to) || from > to) return json(400, { error: 'from and to must be YYYY-MM-DD with from <= to.' });
      if (addDays(from, 92) <= to) return json(400, { error: 'At most 92 days per request.' });
      const storeName = url.searchParams.get('store') === 'test' ? 'ai-bot-visits-test' : 'ai-bot-visits';
      const store = getStore(storeName);
      const site = (context && context.site && context.site.name) || url.host;
      const rows = [], pending = [];
      for (let day = from; day <= to; day = addDays(day, 1)) {
        let dayRows = null;
        // A UTC day is final one hour after it ends; its counts are then saved once as rollup/<day>.json.
        const closed = day < today && now().getTime() - Date.parse(addDays(day, 1) + 'T00:00:00Z') > 3600000;
        if (closed) { try { dayRows = await store.get(`rollup/${day}.json`, { type: 'json' }); } catch { dayRows = null; } }
        if (!Array.isArray(dayRows)) {
          dayRows = await countDay(store, day);
          if (closed) { const snapshot = dayRows; pending.push(Promise.resolve().then(() => store.setJSON(`rollup/${day}.json`, snapshot)).catch(() => {})); }
        }
        for (const r of dayRows) rows.push({ date: day, site, path: r.path, bot: r.bot, count: r.count });
      }
      if (pending.length && context && typeof context.waitUntil === 'function') context.waitUntil(Promise.all(pending));
      rows.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.path < b.path ? -1 : a.path > b.path ? 1 : a.bot < b.bot ? -1 : a.bot > b.bot ? 1 : 0));
      if (url.searchParams.get('format') === 'csv') {
        return new Response(toCsv(rows), { status: 200, headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="ai-bot-visits-${site}-${from}-to-${to}.csv"`, 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
      }
      const totals = {};
      for (const r of rows) totals[r.bot] = (totals[r.bot] || 0) + r.count;
      return json(200, { site, store: storeName, timezone: 'UTC', from, to, totals_by_bot: totals, rows });
    } catch {
      return json(500, { error: 'Could not read the counts; try again.' });
    }
  };
}
