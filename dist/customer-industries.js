"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.customerIndustriesIn = customerIndustriesIn;
const text_signals_ts_1 = require("./text-signals.js");
// Customer-text evidence only. Longer phrases own overlapping general words
// (medical supply distributors and insurance carriers are not logistics signals).
const RULES = [
    ['Manufacturing', /\b(?:manufacturers?|manufacturing|factories|plants)\b/gi],
    ['IT services', /\b(?:IT services|IT service providers|information technology services|systems integrators|managed service providers|MSPs)\b/gi],
    ['Distribution', /\b(?:distributors?|distribution companies|wholesalers?)\b/gi],
    ['Medical supply', /\b(?:medical supply(?: distributors?| companies| firms)?|medical device distributors?)\b/gi],
    ['Retail', /\b(?:retailers?|retail chains|D2C brands|ecommerce brands)\b/gi],
    ['Banking and lending', /\b(?:banks?|NBFCs?|lenders?|credit unions)\b/gi],
    ['Insurance', /\b(?:insurers?|insurance(?: companies| brokers| carriers)?)\b/gi],
    ['Healthcare', /\b(?:hospitals?|clinics?|healthcare providers)\b/gi],
    ['Pharma', /\b(?:pharma|pharmaceutical)(?: companies| firms)?\b/gi],
    ['Logistics', /\b(?:logistics(?: companies| providers)?|freight forwarders|third party logistics|3PLs|carriers|trucking companies)\b/gi],
    ['Construction', /\b(?:construction(?: firms| companies)?|contractors)\b/gi],
    ['Software', /\b(?:SaaS (?:companies|firms)|software companies)\b/gi],
    ['Education', /\b(?:schools|universities|colleges|edtech companies)\b/gi],
    ['Telecom', /\b(?:telecom operators|telcos)\b/gi],
    ['Hospitality', /\b(?:hotels|restaurants|hospitality groups)\b/gi],
];
function customerIndustriesIn(text) {
    const labels = [];
    for (const clause of (0, text_signals_ts_1.clauses)(text)) {
        const matches = RULES.flatMap(([label, rule]) => [...clause.matchAll(rule)].flatMap(m => {
            // readSignal is deliberately case-insensitive; enforce the IT acronym here.
            if (label === 'IT services' && /^it\b/i.test(m[0]) && !/^IT\b/.test(m[0]))
                return [];
            const exact = new RegExp(`\\b${m[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
            return (0, text_signals_ts_1.hasSignal)(clause, exact) ? [{ label, start: m.index, end: m.index + m[0].length }] : [];
        }));
        const kept = [];
        for (const m of matches.sort((a, b) => (b.end - b.start) - (a.end - a.start))) {
            if (!kept.some(k => m.start < k.end && k.start < m.end))
                kept.push(m);
        }
        for (const m of kept.sort((a, b) => a.start - b.start))
            if (!labels.includes(m.label))
                labels.push(m.label);
    }
    return labels;
}
//# sourceMappingURL=customer-industries.js.map