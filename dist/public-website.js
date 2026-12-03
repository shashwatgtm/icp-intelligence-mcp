"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizePublicDomain = normalizePublicDomain;
exports.crawlPublicWebsite = crawlPublicWebsite;
const cheerio_1 = require("cheerio");
const promises_1 = require("node:dns/promises");
const node_https_1 = require("node:https");
const node_net_1 = require("node:net");
const node_url_1 = require("node:url");
const promises_2 = require("node:timers/promises");
const node_util_1 = require("node:util");
const AGENT = 'HelixGTMResearch';
const PAGE_LIMIT = 8;
const PAGE_BYTES = 1024 * 1024;
const ROBOTS_BYTES = 512 * 1024;
const REQUEST_MS = 2400;
const CRAWL_MS = 9000;
const REDIRECT_LIMIT = 3;
function normalizeRobotsPath(path) {
    return path.replace(/[^\x00-\x7f]/gu, character => encodeURIComponent(character)).replace(/%([a-f0-9]{2})/gi, (_match, hex) => {
        const character = String.fromCharCode(Number.parseInt(hex, 16));
        return /^[a-z0-9._~-]$/i.test(character) ? character : '%' + hex.toUpperCase();
    });
}
const RESERVED_TLD = /(?:^|\.)(?:local|localhost|internal|test|example|invalid|onion|lan|corp|home|arpa)$/i;
function normalizePublicDomain(value) {
    const raw = value.trim();
    if (!raw || raw.length > 253 || /[\s:/?#@%\\]/u.test(raw))
        return;
    const ascii = (0, node_url_1.domainToASCII)(raw).toLowerCase().replace(/\.$/, '');
    if ((0, node_net_1.isIP)(ascii) || RESERVED_TLD.test(ascii))
        return;
    if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:[a-z]{2,63}|xn--[a-z0-9-]{2,59})$/.test(ascii))
        return;
    return ascii;
}
const reservedIPv4 = new node_net_1.BlockList();
for (const [address, prefix] of [
    ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8],
    ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24],
    ['192.88.99.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['198.51.100.0', 24],
    ['203.0.113.0', 24], ['224.0.0.0', 4], ['240.0.0.0', 4],
])
    reservedIPv4.addSubnet(address, prefix, 'ipv4');
const publicIPv6 = new node_net_1.BlockList();
publicIPv6.addSubnet('2000::', 3, 'ipv6');
const reservedIPv6 = new node_net_1.BlockList();
for (const [address, prefix] of [['2001::', 23], ['2001:db8::', 32], ['2002::', 16], ['3fff::', 20]]) {
    reservedIPv6.addSubnet(address, prefix, 'ipv6');
}
function isPublicAddress(address) {
    const family = (0, node_net_1.isIP)(address);
    if (family === 4)
        return !reservedIPv4.check(address, 'ipv4');
    return family === 6 && publicIPv6.check(address, 'ipv6') && !reservedIPv6.check(address, 'ipv6');
}
async function send(url, signal) {
    const addresses = await (0, promises_1.lookup)(url.hostname, { all: true, verbatim: true });
    signal.throwIfAborted();
    if (!addresses.length || addresses.some(address => !isPublicAddress(address.address)))
        throw new Error('Public address unavailable');
    const selected = addresses.find(address => address.family === 4) ?? addresses[0];
    return new Promise((resolve, reject) => {
        const outgoing = (0, node_https_1.request)(url, {
            method: 'GET',
            agent: false,
            family: selected.family,
            lookup: (_host, _options, done) => done(null, selected.address, selected.family),
            signal,
            headers: {
                'User-Agent': `${AGENT}/1.0 (+https://gtmhelix.com/)`,
                'Accept': url.pathname === '/robots.txt' ? 'text/plain, */*;q=0.1' : 'text/html,application/xhtml+xml',
                'Accept-Encoding': 'identity',
            },
        }, incoming => {
            const status = incoming.statusCode ?? 502;
            const contentType = incoming.headers['content-type'];
            const location = incoming.headers.location;
            const meta = { status, contentType, location };
            if (status < 200 || status >= 300) {
                resolve(meta);
                incoming.destroy();
                return;
            }
            const limit = url.pathname === '/robots.txt' ? ROBOTS_BYTES : PAGE_BYTES;
            if (Number(incoming.headers['content-length']) > limit) {
                reject(new Error('Public page exceeds size limit'));
                incoming.destroy();
                return;
            }
            const chunks = [];
            let bytes = 0;
            incoming.on('data', (chunk) => {
                bytes += chunk.length;
                if (bytes <= limit)
                    chunks.push(chunk);
                else {
                    reject(new Error('Public page exceeds size limit'));
                    incoming.destroy();
                }
            });
            incoming.on('error', reject);
            incoming.on('end', () => {
                const encoding = /charset\s*=\s*["']?([^;"'\s]+)/i.exec(contentType ?? '')?.[1] ?? 'utf-8';
                let decoder;
                try {
                    decoder = new node_util_1.TextDecoder(encoding);
                }
                catch {
                    decoder = new node_util_1.TextDecoder();
                }
                resolve({ ...meta, body: decoder.decode(Buffer.concat(chunks)) });
            });
        });
        outgoing.on('error', reject);
        outgoing.end();
    });
}
function parseRobots(body) {
    const groups = [];
    let active = { agents: [], rules: [], delayMs: 0 };
    let sawDirective = false;
    for (const line of body.split(/\r?\n/)) {
        const match = /^\s*([\w-]+)\s*:\s*(.*?)\s*(?:#.*)?$/.exec(line);
        if (!match)
            continue;
        const name = match[1].toLowerCase();
        const value = match[2];
        if (name === 'user-agent' && value) {
            if (sawDirective) {
                groups.push(active);
                active = { agents: [], rules: [], delayMs: 0 };
                sawDirective = false;
            }
            active.agents.push(value.toLowerCase());
        }
        else if (active.agents.length && (name === 'allow' || name === 'disallow' || name === 'crawl-delay')) {
            sawDirective = true;
            if (name === 'crawl-delay' && /^\d+(?:\.\d+)?$/.test(value))
                active.delayMs = Math.max(active.delayMs, Number(value) * 1000);
            else if (value.startsWith('/') && value.length <= 2048)
                active.rules.push({ pattern: normalizeRobotsPath(value), allow: name === 'allow' });
        }
    }
    if (active.agents.length)
        groups.push(active);
    const token = AGENT.toLowerCase();
    const selected = groups.filter(group => group.agents.some(agent => agent === token));
    const matching = selected.length ? selected : groups.filter(group => group.agents.includes('*'));
    return { rules: matching.flatMap(group => group.rules), delayMs: Math.max(0, ...matching.map(group => group.delayMs)) };
}
function matchesRule(path, pattern) {
    const anchored = pattern.endsWith('$');
    const parts = (anchored ? pattern.slice(0, -1) : pattern).split('*');
    if (parts.length === 1)
        return anchored ? path === parts[0] : path.startsWith(parts[0]);
    const first = parts.shift() ?? '';
    const last = anchored ? parts.pop() ?? '' : '';
    if (!path.startsWith(first) || !path.endsWith(last))
        return false;
    const end = path.length - last.length;
    let offset = first.length;
    for (const part of parts) {
        const found = path.indexOf(part, offset);
        if (found < 0 || found + part.length > end)
            return false;
        offset = found + part.length;
    }
    return offset <= end;
}
function permitted(path, robots) {
    const normalized = normalizeRobotsPath(path);
    let decisive;
    let specificity = -1;
    for (const rule of robots.rules) {
        if (!matchesRule(normalized, rule.pattern))
            continue;
        const size = rule.pattern.replace(/[*$]/g, '').length;
        if (size > specificity || (size === specificity && rule.allow)) {
            decisive = rule;
            specificity = size;
        }
    }
    return decisive?.allow ?? true;
}
const priorities = {
    icp: [/about|company/i, /product|solution|platform|services|features/i, /customer|case-stud/i, /partner|integration|ecosystem/i, /pric/i, /career|jobs/i, /contact|office/i],
    revenue: [/news|press|blog|announcement|media/i, /product|solution|platform|services|features|\/api\/docs/i, /about|company|leadership|executiv|management/i, /partner|technology|integration|ecosystem/i, /strategy|priorities|commitment/i],
};
const SKIP_PAGE = /(?:\.(?:js|css|pdf|png|jpg|jpeg|zip|ico|xml)$|\/(?:auth|login|log-in|signup|sign-up|signin|sign-in|password|account|admin|logout|settings|checkout|search)(?:\/|$))/i;
async function crawlPublicWebsite(input, { focus, request = send, now = () => new Date() }) {
    const domain = normalizePublicDomain(input);
    const pages = [];
    if (!domain)
        return { domain: '', pages, status: 'unavailable' };
    const primary = domain.startsWith('www.') ? domain.slice(4) : domain;
    const permittedHosts = new Set([domain, primary, `www.${primary}`]);
    const deadline = Date.now() + CRAWL_MS;
    const seen = new Set();
    const robotsByOrigin = new Map();
    const lastRequest = new Map();
    function urlFor(href, base) {
        try {
            const url = new URL(href, base);
            if (url.protocol !== 'https:' || url.port || url.username || url.password || !permittedHosts.has(url.hostname))
                return;
            url.hash = '';
            url.search = '';
            return url;
        }
        catch {
            return;
        }
    }
    async function get(url) {
        const remaining = Math.min(REQUEST_MS, deadline - Date.now());
        if (remaining <= 0)
            return null;
        const signal = AbortSignal.timeout(remaining);
        try {
            return await Promise.race([
                request(url, signal),
                new Promise(resolve => signal.addEventListener('abort', () => resolve(null), { once: true })),
            ]);
        }
        catch {
            return null;
        }
    }
    function policyFor(origin) {
        let pending = robotsByOrigin.get(origin);
        if (!pending) {
            pending = (async () => {
                let robot = new URL('/robots.txt', origin);
                for (let redirects = 0; redirects <= REDIRECT_LIMIT; redirects++) {
                    const response = await get(robot);
                    if (!response)
                        return null;
                    if (response.status === 404 || response.status === 410)
                        return { rules: [], delayMs: 0 };
                    if (response.status >= 200 && response.status < 300 && response.body !== undefined
                        && !/(?:text\/html|application\/xhtml\+xml)/i.test(response.contentType ?? '')
                        && !/^\s*</.test(response.body)) {
                        return parseRobots(response.body);
                    }
                    if (response.status < 300 || response.status >= 400)
                        return null;
                    const moved = urlFor(response.location ?? '', robot.href);
                    if (!moved || moved.pathname !== '/robots.txt' || moved.href === robot.href)
                        return null;
                    robot = moved;
                }
                return null;
            })();
            robotsByOrigin.set(origin, pending);
        }
        return pending;
    }
    async function visit(start) {
        let url = start;
        for (let redirects = 0; redirects <= REDIRECT_LIMIT; redirects++) {
            if (seen.has(url.href) || SKIP_PAGE.test(url.pathname))
                return;
            seen.add(url.href);
            const policy = await policyFor(url.origin);
            if (!policy || !permitted(url.pathname, policy))
                return;
            const pause = (lastRequest.get(url.origin) ?? 0) + policy.delayMs - Date.now();
            if (pause > 0) {
                if (Date.now() + pause >= deadline)
                    return;
                await (0, promises_2.setTimeout)(pause);
            }
            lastRequest.set(url.origin, Date.now());
            const response = await get(url);
            if (!response)
                return;
            if (response.status >= 300 && response.status < 400) {
                const moved = urlFor(response.location ?? '', url.href);
                if (!moved)
                    return;
                url = moved;
                continue;
            }
            if (response.status >= 200 && response.status < 300 && /\b(?:text\/html|application\/xhtml\+xml)\b/i.test(response.contentType ?? '') && response.body && Buffer.byteLength(response.body) <= PAGE_BYTES) {
                return { url: url.href, fetchedAt: now().toISOString(), html: response.body };
            }
            return;
        }
    }
    const home = await visit(new URL(`https://${domain}/`))
        ?? (domain === primary ? await visit(new URL(`https://www.${primary}/`)) : undefined);
    if (!home)
        return { domain, pages, status: 'unavailable' };
    pages.push(home);
    const queue = new Map();
    function enqueueFrom(page) {
        const $ = (0, cheerio_1.load)(page.html);
        for (const element of $('a[href]').slice(0, 500).toArray()) {
            const anchor = $(element);
            const url = urlFor(anchor.attr('href') ?? '', page.url);
            if (!url || seen.has(url.href) || SKIP_PAGE.test(url.pathname) || url.pathname.length > 250)
                continue;
            const category = priorities[focus].findIndex(pattern => pattern.test(url.pathname) || pattern.test(anchor.text().slice(0, 120)));
            if (category < 0)
                continue;
            queue.set(url.href, { url, category, depth: url.pathname.split('/').filter(Boolean).length });
        }
    }
    enqueueFrom(home);
    const used = new Map();
    let attempted = 1;
    while (queue.size > 0 && attempted < PAGE_LIMIT && Date.now() < deadline) {
        const next = [...queue.values()].sort((left, right) => {
            const offset = (used.get(left.category) ?? 0) - (used.get(right.category) ?? 0);
            return offset || left.category - right.category || left.depth - right.depth;
        })[0];
        queue.delete(next.url.href);
        if (seen.has(next.url.href))
            continue;
        attempted++;
        const page = await visit(next.url);
        if (page) {
            pages.push(page);
            used.set(next.category, (used.get(next.category) ?? 0) + 1);
            enqueueFrom(page);
        }
    }
    return { domain, pages, status: 'ok' };
}
//# sourceMappingURL=public-website.js.map