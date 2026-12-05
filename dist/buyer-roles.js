"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.safeBuyerRole = void 0;
exports.buyerRolesFor = buyerRolesFor;
exports.buyerRoleList = buyerRoleList;
exports.firstContactFor = firstContactFor;
const evidence_gate_ts_1 = require("./evidence-gate.js");
// Only role vocabulary is accepted; arbitrary proper names are never echoed as titles.
const safeBuyerRole = (s) => s && /^(?:(?:head|director|vp|vice president|chief|manager|lead|owner|senior|executive|managing|general|business|unit|founder|president|svp|evp|global|regional|national|of|and|the|analytics|revops|experience|enablement|strategy|transformation|intelligence|insights|growth|audit|assurance|sourcing|merchandising|facilities|sustainability|environment|health|safety|sre|reliability|sales|revenue|marketing|engineering|engineer|architect|data|security|information|technology|finance|financial|controller|accounts|payable|treasury|operations|operating|people|human|resources|talent|customer|success|support|product|it|hr|officer|procurement|legal|compliance|clinical|cloud|devops|platform|infrastructure|network|qa|quality|assurance|portfolio|investment|research|risk|logistics|last|mile|fleet|distribution|merchant|acquiring|digital|supply|chain|test|testing|cfo|cto|cio|ciso|coo|cmo|cro|ceo)[\s,/-]*)+$/i.test(s.trim()) ? s.trim() : undefined;
exports.safeBuyerRole = safeBuyerRole;
function buyerRolesFor(product, statedRole = (0, evidence_gate_ts_1.currentScope)().role) {
    const purpose = product.split(/\s+(?:for|sold to|serving|used by)\s+/i)[0];
    const common = { technical: 'IT and security evaluator', blocker: 'Procurement and legal reviewer' };
    const rows = [
        [/investment strateg|portfolio|investment research|asset management/i, { economic: 'Chief Investment Officer', champion: 'Head of Manager Research', technical: 'Head of Risk', user: 'Portfolio Manager', blocker: 'Compliance Officer', teams: ['Finance and legal'] }],
        [/last[- ]mile|fleet routing|dispatch|route planning/i, { economic: 'Chief Operating Officer', champion: 'Head of Last-Mile Operations', technical: 'Head of IT', user: 'Fleet Manager', blocker: 'Finance (checks the cost per delivery)', teams: ['People and operations'] }],
        [/logistics|freight|shipping/i, { economic: 'Chief Operating Officer', champion: 'Head of Logistics Operations', technical: 'Head of IT', user: 'Operations Manager', blocker: 'Finance (checks the cost of the change)', teams: ['People and operations'] }],
        [/spend management|expense/i, { economic: 'Chief Financial Officer', champion: 'Finance Controller', technical: 'Head of IT', user: 'Head of Accounts Payable', blocker: 'Internal Audit Lead', teams: ['Finance and legal'] }],
        [/sales force automation|field sales automation|retail execution|distributor management/i, { economic: 'National Sales Head', champion: 'Head of Sales Operations', technical: 'CIO', user: 'Regional Sales Manager', blocker: 'Head of Distribution', teams: ['Sales'] }],
        [/construction management/i, { economic: 'Managing Director or business owner', champion: 'Head of Operations', technical: 'Head of IT', user: 'The team that uses it every day', blocker: 'Finance (checks the cost and the contract terms)', teams: ['People and operations'] }],
        [/sd[- ]wan|enterprise connectivity|business internet/i, { economic: 'Chief Information Officer', champion: 'Head of IT Infrastructure', technical: 'CISO', user: 'Network Manager', blocker: 'Head of Procurement', teams: ['Engineering'] }],
        [/managed it|it services|it outsourcing|managed service desk/i, { economic: 'Chief Information Officer', champion: 'VP IT Operations', technical: 'Security and access review (CISO or security lead)', user: 'Business Unit Head', blocker: 'Head of Procurement', teams: ['Engineering'] }],
        [/cloud[- ](?:native[- ])?security/i, { economic: 'CISO', champion: 'Cloud Security Lead', technical: 'Security Architect', user: 'Head of Security Operations', blocker: 'Head of Risk and Compliance', teams: ['Security', 'Engineering'] }],
        [/developer platform/i, { economic: 'VP Engineering', champion: 'Platform Engineering Lead', technical: 'Engineering Manager', user: 'Developers', blocker: 'Security Lead', teams: ['Engineering'] }],
        [/api testing|qa automation/i, { economic: 'VP Engineering', champion: 'Engineering Lead', technical: 'Engineering Manager', user: 'The engineers who use it every day', blocker: 'Security Lead', teams: ['Engineering'] }],
        [/secur|compliance|identity|threat|vulnerab|risk/i, { economic: 'Security budget owner', champion: 'Security Lead', technical: 'Security Architect', user: 'Security Operations team', teams: ['Security', 'Engineering'] }],
        [/sales|crm|revenue|prospect|outbound|lead gen/i, { economic: 'Revenue budget owner', champion: 'Sales Operations Lead', user: 'Sales team', teams: ['Sales'] }],
        [/marketing|seo|content|advertis|campaign|brand/i, { economic: 'Marketing budget owner', champion: 'Marketing Operations Lead', user: 'Marketing team', teams: ['Marketing'] }],
        [/\bhr\b|people|payroll|recruit|talent|applicant|hiring/i, { economic: 'People function budget owner', champion: 'People Operations Lead', user: 'People Operations team', teams: ['People and operations'] }],
        [/financ|accounting|spend|billing|procure|invoice|\btax|expense|treasury/i, { economic: 'Finance budget owner', champion: 'Finance Operations Lead', user: 'Finance Operations team', teams: ['Finance and legal'] }],
        [/support|customer success|\bcx\b|helpdesk|help desk|contact cent/i, { economic: 'Customer Support budget owner', champion: 'Customer Support Lead', user: 'Customer Support team', teams: ['Customer success and support'] }],
        [/data|analytics|warehouse|observab|devops|developer|\bapi\b|database|cloud|infrastructure|monitoring|testing|\bai\b/i, { economic: 'Engineering or data budget owner', champion: 'Engineering or Data Lead', technical: 'Engineering evaluator', user: 'Engineering or data team', teams: ['Engineering', 'Product and design'] }],
    ];
    const selected = rows.find(([re]) => re.test(purpose))?.[1];
    const role = (0, exports.safeBuyerRole)(statedRole);
    const proof = (0, evidence_gate_ts_1.evidenceGate)('role', [{ field: 'seller buyer', kind: role ? 'seller role' : 'seller buyer function', value: role || (selected ? purpose : ''), source: 'Seller input', url: '', fetched_at: new Date().toISOString() }]);
    return proof.verified ? { ...common, ...(selected || { economic: 'Budget owner for this purchase', champion: role, user: 'Team using this purchase', teams: [] }), ...(role ? { champion: role } : {}) } : { economic: 'no evidence: missing seller buyer function', champion: 'no evidence: missing seller buyer function', technical: 'no evidence: missing seller buyer function', user: 'no evidence: missing seller buyer function', blocker: 'no evidence: missing seller buyer function', teams: [] };
}
// Shared ordering for every suggested buying group. Seller champion comes first.
function buyerRoleList(product = (0, evidence_gate_ts_1.currentScope)().product, statedRole = (0, evidence_gate_ts_1.currentScope)().role) {
    const r = buyerRolesFor(product, statedRole);
    return [...new Set([r.champion, r.economic, r.technical, r.user, r.blocker])].filter(x => !x.startsWith('no evidence'));
}
function firstContactFor(product = (0, evidence_gate_ts_1.currentScope)().product, statedRole = (0, evidence_gate_ts_1.currentScope)().role) {
    const r = buyerRolesFor(product, statedRole);
    return r.champion.startsWith('no evidence') ? 'First contact: not established; supply the buyer function or champion role for this purchase.' : 'First contact: ' + r.champion + ' (role hypothesis; confirm purchase authority).';
}
//# sourceMappingURL=buyer-roles.js.map