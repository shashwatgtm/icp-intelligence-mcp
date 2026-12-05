"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONVERSATION_INSTRUCTIONS = void 0;
exports.conversationDefinition = conversationDefinition;
const build_profile_ts_1 = require("./build-profile.js");
exports.CONVERSATION_INSTRUCTIONS = "For market sizing, ask what they sell, the buyers? industry and country (or their own company count), and the annual contract value before calling. The tool can read free official Nomis, Eurostat SBS or national Census SUSB firm counts. Never invent a count. Clarify unlabelled numbers and percentage fractions. This calculator displays USD only: do not treat rupees as dollars or invent an exchange rate. Ask for a user-confirmed USD amount. Defaults are examples, not research.";
const TOOL_NAME = "tam_sam_som_calculator";
const DESCRIPTION = "Helps you decide how big your market is, counted bottom up. Use when someone says size my market, market sizing, or how big is my market. Before calling, ask for the annual USD contract value and either a seller company count or buyers? industry and country. The tool can read free official Nomis, Eurostat SBS or national Census SUSB counts; never invent a count. Clarify what unlabelled numbers mean. You get TAM, SAM and SOM calculated from the labelled seller figures or official counts. Values are displayed in USD only; for rupees ask for a USD amount the user confirms, never relabel or invent a conversion. Rates use 0 to 100 percentage points: ask whether 0.2 means 0.2% or a fraction meaning 20%. Omitted rates are labelled examples. Read-only for business data. It needs no sign-in and stores no inputs or outputs. Hosted usage metadata is recorded. Missing required fields or invalid values return an error naming what to supply or correct. Use this instead of impact_anchor_market when you have a chosen market and need bottom-up market arithmetic.";
const FIELDS = {
    "total_potential_companies": "Optional seller figure for companies that could buy. If missing, use the official country, industry and size lookup; never invent a count. Format is a JSON number. For example, 12.",
    "average_contract_value": "Annual contract value in USD, confirmed by the user. This tool displays dollars only. Do not pass rupees as dollars or invent an exchange rate; ask for a confirmed USD amount. Format is a JSON number. For example, 12.",
    "icp_percentage": "Percentage of potential companies that match the ideal customer profile, from 0 to 100. A value of 0.2 means 0.2%, not 20%. Clarify fraction notation first; convert an explicitly confirmed fraction to percentage points. Omitted: 30%, labelled as an example. Format is a JSON number.",
    "year1_market_share_target": "Year 1 share as percentage points from 0 to 100. Clarify fractions: 0.03 means 0.03%, not 3%. Use only a confirmed value; omitted: 3%, labelled as an example. Format is a JSON number.",
    "product_category": "Ask what they sell before calling. Use their words for the product or service; do not invent a category. Used for context, not arithmetic. Format is text. For example, \"invoice review service\"."
};
function conversationDefinition(definition) {
    if (build_profile_ts_1.BUILD_PROFILE.profile === "current" || definition.name !== TOOL_NAME)
        return definition;
    const schema = definition.inputSchema;
    return { ...definition, description: DESCRIPTION, inputSchema: { ...schema, properties: Object.fromEntries(Object.entries(schema.properties).map(([key, value]) => [key, FIELDS[key] ? { ...value, description: FIELDS[key] } : value])) } };
}
//# sourceMappingURL=conversation-guidance.js.map