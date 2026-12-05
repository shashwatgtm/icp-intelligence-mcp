"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withinBudget = withinBudget;
exports.compareLookalikeEvidence = compareLookalikeEvidence;
exports.evidencePeers = evidencePeers;
// Additional public lookalike evidence. The pool is an expiring in-memory cache of
// company lookups, never caller-written customer lists. Cold discovery uses SEC SIC.
const lookup_ts_1 = require("./lookup.js");
const evidence_gate_ts_1 = require("./evidence-gate.js");
const lookup_budget_ts_1 = require("./lookup-budget.js");
const signals_ts_1 = require("./signals.js");
async function withinBudget(work, ms, fallback) {
    let timer;
    try {
        return await Promise.race([work.catch(() => fallback), new Promise(resolve => { timer = setTimeout(() => resolve(fallback), Math.max(0, ms)); })]);
    }
    finally {
        if (timer)
            clearTimeout(timer);
    }
}
const sector = (c) => c.facts.find(f => f.field === 'SEC industry code' && /^\d{4}\b/.test(f.value));
const customerFacts = (c) => c.pages.filter(p => p.kind === 'customers').flatMap(p => (p.customers || []).map(value => ({ field: 'named customer', value, source: 'Company customer page', url: p.url, fetched_at: p.fetched_at })));
const boardFacts = (c) => {
    const facts = c.tech.filter(f => f.field === 'job board in use');
    const home = c.pages.find(p => p.kind === 'home');
    if (home)
        for (const b of c.hints?.boards || [])
            if (!facts.some(f => f.value === b.board))
                facts.push({ field: 'job board in use', value: b.board, source: 'Company website', url: home.url, fetched_at: home.fetched_at });
    return facts;
};
const key = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
function compareLookalikeEvidence(a, b) {
    const gate = (0, evidence_gate_ts_1.peerGate)(a, b);
    if (!gate.verified)
        return { strong: false, score: 0, reasons: [], why: gate.reason };
    const ac = customerFacts(a), bc = customerFacts(b);
    const shared = ac.filter(x => bc.some(y => key(x.value) === key(y.value)));
    const ab = boardFacts(a), bb = boardFacts(b), board = ab.find(x => bb.some(y => y.value === x.value));
    const sa = sector(a), sb = sector(b), sameSector = !!sa && !!sb && sa.value.slice(0, 4) === sb.value.slice(0, 4);
    const reasons = [`${gate.shared}; ${gate.facts.filter(f => !(0, lookup_ts_1.namesPerson)(f.value)).map(f => `${(0, lookup_ts_1.e)(f.value)} (${(0, lookup_ts_1.cite)(f)})`).join('; ')}`];
    if (shared.length)
        reasons.push(`shared named customers: ${shared.map(f => (0, lookup_ts_1.e)(f.value)).join(', ')} (${(0, lookup_ts_1.cite)(shared[0])}; ${(0, lookup_ts_1.cite)(bc.find(f => key(f.value) === key(shared[0].value)))})`);
    if (board)
        reasons.push(`same job board stack: ${(0, lookup_ts_1.e)(board.value)} (${(0, lookup_ts_1.cite)(board)}; ${(0, lookup_ts_1.cite)(bb.find(f => f.value === board.value))})`);
    if (sameSector)
        reasons.push(`same filings sector: ${(0, lookup_ts_1.e)(sa.value.slice(0, 4))} (${(0, lookup_ts_1.cite)(sa)}; ${(0, lookup_ts_1.cite)(sb)})`);
    const strong = gate.verified;
    return { strong, score: shared.length * 3 + (sameSector ? 2 : 0) + (board ? 1 : 0), reasons,
        why: strong ? '' : board && !shared.length && !sameSector ? 'a shared job board alone is too weak' : sameSector ? 'a shared filing sector alone is too weak' : shared.length ? 'one shared customer without corroboration is too weak' : 'no shared named customers, job board or filing sector was verified' };
}
async function evidencePeers(reference, deadline, locations, locationIds) {
    const remaining = (cap) => (0, lookup_budget_ts_1.remainingLookupMs)(Math.max(0, Math.min(cap, deadline - Date.now())));
    const pool = (0, lookup_ts_1.recentPublicCompanies)().filter(c => c.domain !== reference.domain && compareLookalikeEvidence(reference, c).reasons.length).slice(0, 8);
    const dropped = [];
    const sic = sector(reference);
    if (sic && remaining(1000) < 1000)
        dropped.push('Additional sector candidates skipped: less than one second of lookup budget remains');
    if (sic && remaining(1000) >= 1000) {
        const url = `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&SIC=${sic.value.slice(0, 4)}&owner=exclude&count=20`;
        const directory = await withinBudget((0, lookup_ts_1.getText)(url, { timeoutMs: remaining(1000), maxBytes: 250_000 }), remaining(1000), undefined);
        const seeds = [];
        if (directory?.ok)
            for (const row of directory.text.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
                const cik = row[1].match(/[?&](?:amp;)?CIK=(\d+)/i)?.[1];
                const cells = [...row[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map(m => m[1].replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim());
                const name = cells.find(s => /[a-z]{3}/i.test(s) && !/^CIK\b/.test(s));
                if (cik && name && !(0, lookup_ts_1.namesPerson)(name) && name.length < 120 && !seeds.some(s => s.cik === cik))
                    seeds.push({ name, cik });
                if (seeds.length >= 4)
                    break;
            }
        await Promise.all(seeds.map(async (seed) => {
            if (remaining(1200) < 1000) {
                dropped.push(`${(0, lookup_ts_1.e)(seed.name)}: extra candidate skipped: less than one second of lookup budget remains`);
                return;
            }
            const peer = await withinBudget((0, lookup_ts_1.companyLookupOrGuess)(seed.name, undefined, { site: false, edgar: false, gleif: false, signals: false, budgetMs: remaining(1200) }), remaining(1200), undefined);
            if (!peer?.domain || Number(peer.wikidata?.cik || peer.ties.cik) !== Number(seed.cik)) {
                dropped.push(`${(0, lookup_ts_1.e)(seed.name)}: could not tie the sector record to an official website`);
                return;
            }
            if (peer.domain === reference.domain || pool.some(c => c.domain === peer.domain))
                return;
            peer.facts.push({ field: 'SEC industry code', value: sic.value, source: 'SEC same-sector directory', url, fetched_at: new Date().toISOString() });
            pool.push(peer);
        }));
    }
    const rows = [];
    await withinBudget(Promise.all(pool.slice(0, 6).map(async (peer) => {
        if (remaining(1600) < 1000) {
            dropped.push(`${(0, lookup_ts_1.e)(peer.name || peer.domain)}: extra candidate skipped: less than one second of lookup budget remains`);
            return;
        }
        if (!peer.pages.some(p => p.kind === 'customers'))
            await withinBudget((0, lookup_ts_1.website)(peer.domain, ['customers'], peer, 1), remaining(1600), '');
        if (locations.length) {
            const countries = peer.wikidata?.countries || peer.facts.filter(f => f.field === 'country').flatMap(f => f.value.split(/[,;]/));
            if (!peer.wikidata?.countryIds.some(q => locations.includes(q)) && !countries.some(c => locationIds(c).some(q => locations.includes(q)))) {
                dropped.push(`${(0, lookup_ts_1.e)(peer.name || peer.domain)}: required country not verified`);
                return;
            }
        }
        const match = compareLookalikeEvidence(reference, peer);
        if (!match.strong) {
            dropped.push(`${(0, lookup_ts_1.e)(peer.name || peer.domain)}: ${match.why}`);
            return;
        }
        if ((0, lookup_ts_1.namesPersonUrl)(`https://${peer.domain}/`) || remaining(1500) < 1000) {
            dropped.push(`${(0, lookup_ts_1.e)(peer.name || peer.domain)}: could not check within the time budget`);
            return;
        }
        const live = await withinBudget((0, signals_ts_1.liveSite)(`https://${peer.domain}/`), remaining(1500), { ok: false, unconfirmed: true, url: '', why: 'could not check within the time budget' });
        if (!live.ok) {
            dropped.push(`${(0, lookup_ts_1.e)(peer.name || peer.domain)}: ${live.unconfirmed ? 'could not check' : 'website not live'} (${(0, lookup_ts_1.e)(live.why)})`);
            return;
        }
        rows.push({ company: peer, reasons: match.reasons, score: match.score, url: (0, lookup_ts_1.safeUrl)(live.url) });
    })), remaining(3000), []);
    return { rows: rows.sort((a, b) => b.score - a.score || String(a.company.domain).localeCompare(String(b.company.domain))), dropped };
}
//# sourceMappingURL=lookalike-evidence.js.map