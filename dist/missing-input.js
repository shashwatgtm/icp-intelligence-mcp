"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isMissing = isMissing;
exports.missingInput = missingInput;
exports.requiredInputMessages = requiredInputMessages;
exports.isScoringValue = isScoringValue;
exports.missingScoringInputs = missingScoringInputs;
const text_signals_ts_1 = require("./text-signals.js");
const supply = {
    average_contract_value: 'the annual contract value in US dollars',
    total_potential_companies: 'the number of companies that could buy what you sell',
    as_of: 'the date of the assessment with year, month and day',
    target_close_date: 'the agreed close date with year, month and day',
    focus_phase: 'the step you want to see, or choose all for the full framework',
    cta_goal: 'the action you want readers to take',
    proof_points: 'verified results or examples that support the sales claim',
};
function isMissing(value) {
    return value == null || (typeof value === 'string' && value.trim() === '');
}
function missingInput(path, instruction) {
    const label = path.split('.').map(part => /^\d+$/.test(part) ? `entry ${Number(part) + 1}` : (0, text_signals_ts_1.readerLabel)(part)).join(' ');
    const defaultInstruction = /^(?:your|how) /.test(label) ? label : `the ${label}`;
    return `MISSING: ${label}\nSupply ${instruction ?? supply[path] ?? defaultInstruction}.`;
}
function requiredInputMessages(value, schema, path = '') {
    if (Array.isArray(value)) {
        const items = schema.items;
        return items ? value.flatMap((entry, index) => requiredInputMessages(entry, items, `${path}.${index}`)) : [];
    }
    if (value != null && typeof value !== 'object')
        return [];
    const input = (value ?? {});
    const messages = [];
    for (const [field, property] of Object.entries(schema.properties ?? {})) {
        const fieldPath = path ? `${path}.${field}` : field;
        const entry = Object.prototype.hasOwnProperty.call(input, field) ? input[field] : undefined;
        if (schema.required?.includes(field) && (isMissing(entry) || (Array.isArray(entry) && property.minItems && entry.length === 0))) {
            messages.push(missingInput(fieldPath));
        }
        else if (entry != null) {
            messages.push(...requiredInputMessages(entry, property, fieldPath));
        }
    }
    return messages;
}
// A score label is a level, a measurable band, or an attribute with an
// identifiable subject such as an industry, buyer role, or workflow state.
const LEVEL = /^(?:yes|no|none|absent|present|partly|partial|full|planned|exploring|confirmed|documented|not documented|approved|complete|incomplete|active|inactive|high|medium|low|large|small|very high|very low|critical|moderate|strong|weak|this (?:year|quarter|month)|next (?:year|quarter|month))$/i;
const BAND = /^(?:(?:<=?|>=?|under|over|at least|up to|more than|fewer than)\s*)?(?:[$€£]\s*)?\d[\d,]*(?:\.\d+)?\s*(?:[%km]|\+|\s*(?:to|[-–]|or)\s*(?:[$€£]\s*)?\d[\d,]*(?:\.\d+)?|or (?:more|less|fewer))?(?:\s+(?:employees|people|users|seats|sites|branches|locations|days|weeks|months|years|accounts|companies|million|thousand))?$/i;
const ATTRIBUTE_MODIFIER = String.raw `(?:mid[- ]size|mid[- ]market|small|large|enterprise|commercial|industrial|regional|national|global|local|private|public|nonprofit|municipal|federal|state|clinical|digital|financial|operations?|technical|technology|information|business|sales|service|customer|support|marketing|product|security|logistics|retail|telecom(?:munications)?|manufacturing|insurance|education|healthcare|warehouse|wholesale|software|mobile|web|cloud|food and|banking and)`;
const ATTRIBUTE_NAME = String.raw `(?:retail|logistics|insurance|banking|lending|education|markets?|manufacturing|chemicals?|chemical|telecom(?:munications)?|healthcare|fintechs?|software|marketplaces?|government|public sector|hospitality|mining|construction|agriculture|real estate|food and beverage|e-commerce|services|operators?|companies|firms?|chains?|banks?|partners?|buyers?|owners?|users?|accounts?|admins?|administrators?|agents?|developers?|engineers?|managers?|directors?|leaders?|officers?|teams?|apps|devices|infrastructure|cloud|AWS|Azure|SAP|Oracle|Salesforce|CFO|CTO|CEO|COO|CIO|CISO|ERP|CRM)`;
const ATTRIBUTES = new RegExp(String.raw `^(?:${ATTRIBUTE_MODIFIER}\s+){0,4}${ATTRIBUTE_NAME}$`, 'i');
const QUALIFIED_ATTRIBUTE = /^(?:no|named|measured|documented|approved|confirmed|active|assigned|existing|single|multiple)\s+(?:baseline|owner|budget|date|project|system|process|contract|workflow|decision maker|economic buyer|clear industry|business case)(?:\s+(?:this|next)\s+(?:month|quarter|year))?$/i;
function isScoringValue(value) {
    if (typeof value !== 'string')
        return false;
    const label = value.normalize('NFKC').trim().replace(/\s+/g, ' ');
    if (!label)
        return false;
    if (LEVEL.test(label) || BAND.test(label) || QUALIFIED_ATTRIBUTE.test(label))
        return true;
    return ATTRIBUTES.test(label);
}
function missingScoringInputs(criteria) {
    if (!Array.isArray(criteria) || !criteria.length) {
        return [missingInput('scoring_criteria', 'the criteria you use to qualify a lead, the importance of each criterion and the values it scores')];
    }
    return criteria.flatMap((criterion, index) => {
        const path = `scoring_criteria.${index}`;
        const entry = index + 1;
        const gaps = [];
        if (typeof criterion?.criterion !== 'string' || isMissing(criterion.criterion))
            gaps.push(missingInput(`${path}.criterion`, `the name of criterion ${entry}`));
        if (typeof criterion?.importance !== 'string' || isMissing(criterion.importance))
            gaps.push(missingInput(`${path}.importance`, `the importance of criterion ${entry}`));
        const values = criterion?.values;
        if (!Array.isArray(values) || !values.length || values.some(value => !isScoringValue(value))) {
            gaps.push(missingInput(`${path}.values`, `at least one value you score for criterion ${entry}`));
        }
        return gaps;
    });
}
//# sourceMappingURL=missing-input.js.map