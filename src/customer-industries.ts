import { clauses, hasSignal } from './text-signals.ts';

// Customer-text evidence only. Longer phrases own overlapping general words
// (medical supply distributors and insurance carriers are not logistics signals).
const RULES: Array<[string, RegExp]> = [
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

export function customerIndustriesIn(text: string): string[] {
  const labels: string[] = [];
  for (const clause of clauses(text)) {
    const matches = RULES.flatMap(([label, rule]) => [...clause.matchAll(rule)].flatMap(m => {
      // readSignal is deliberately case-insensitive; enforce the IT acronym here.
      if (label === 'IT services' && /^it\b/i.test(m[0]) && !/^IT\b/.test(m[0])) return [];
      const exact = new RegExp(`\\b${m[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      return hasSignal(clause, exact) ? [{label, start: m.index!, end: m.index! + m[0].length}] : [];
    }));
    const kept: typeof matches = [];
    for (const m of matches.sort((a, b) => (b.end - b.start) - (a.end - a.start))) {
      if (!kept.some(k => m.start < k.end && k.start < m.end)) kept.push(m);
    }
    for (const m of kept.sort((a, b) => a.start - b.start)) if (!labels.includes(m.label)) labels.push(m.label);
  }
  return labels;
}
