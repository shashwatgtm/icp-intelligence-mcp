"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isMissing = isMissing;
exports.missingInput = missingInput;
exports.requiredInputMessages = requiredInputMessages;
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
        if (!Array.isArray(values) || !values.length || values.some(value => typeof value !== 'string')) {
            gaps.push(missingInput(`${path}.values`, `at least one value you score for criterion ${entry}`));
        }
        return gaps;
    });
}
//# sourceMappingURL=missing-input.js.map