// Purchase-role hypotheses derive from the seller's product function, never the target's customer industries.
export type PurchaseRoles = { economic: string; champion: string; technical: string; user: string; blocker: string; teams: string[] };
import { evidenceGate, currentScope } from './evidence-gate.ts';
// Only role vocabulary is accepted; arbitrary proper names are never echoed as titles.
export const safeBuyerRole = (s?: string): string | undefined => s && /^(?:(?:head|director|vp|vice president|chief|manager|lead|owner|senior|global|of|and|the|sales|revenue|marketing|engineering|data|security|information|technology|finance|financial|operations|operating|people|human|resources|talent|customer|success|support|product|it|hr|officer|procurement|legal|compliance|clinical|cfo|cto|cio|ciso|coo|cmo|cro|ceo)\s*)+$/i.test(s.trim()) ? s.trim() : undefined;
export function buyerRolesFor(product: string, statedRole = currentScope().role): PurchaseRoles {
  const purpose = product.split(/\s+(?:for|sold to|serving|used by)\s+/i)[0];
  const common = { technical: 'IT and security evaluator', blocker: 'Procurement and legal reviewer' };
  const rows: [RegExp, Omit<PurchaseRoles, 'technical' | 'blocker'> & Partial<PurchaseRoles>][] = [
    [/secur|compliance|identity|threat|vulnerab|risk/i, { economic: 'Security budget owner', champion: 'Security Lead', technical: 'Security Architect', user: 'Security Operations team', teams: ['Security', 'Engineering'] }],
    [/sales|crm|revenue|prospect|outbound|lead gen/i, { economic: 'Revenue budget owner', champion: 'Sales Operations Lead', user: 'Sales team', teams: ['Sales'] }],
    [/marketing|seo|content|advertis|campaign|brand/i, { economic: 'Marketing budget owner', champion: 'Marketing Operations Lead', user: 'Marketing team', teams: ['Marketing'] }],
    [/\bhr\b|people|payroll|recruit|talent|applicant|hiring/i, { economic: 'People function budget owner', champion: 'People Operations Lead', user: 'People Operations team', teams: ['People and operations'] }],
    [/financ|accounting|spend|billing|procure|invoice|\btax|expense|treasury/i, { economic: 'Finance budget owner', champion: 'Finance Operations Lead', user: 'Finance Operations team', teams: ['Finance and legal'] }],
    [/support|customer success|\bcx\b|helpdesk|help desk|contact cent/i, { economic: 'Customer Support budget owner', champion: 'Customer Support Lead', user: 'Customer Support team', teams: ['Customer success and support'] }],
    [/data|analytics|warehouse|observab|devops|developer|\bapi\b|database|cloud|infrastructure|monitoring|testing|\bai\b/i, { economic: 'Engineering or data budget owner', champion: 'Engineering or Data Lead', technical: 'Engineering evaluator', user: 'Engineering or data team', teams: ['Engineering', 'Product and design'] }],
  ];
  const selected = rows.find(([re]) => re.test(purpose))?.[1];
  const role = safeBuyerRole(statedRole);
  const proof = evidenceGate('role', [{ field: 'seller buyer', kind: role ? 'seller role' : 'seller buyer function', value: role || (selected ? purpose : ''), source: 'Seller input', url: '', fetched_at: new Date().toISOString() }]);
  return proof.verified ? { ...common, ...(selected || { economic: 'Budget owner for this purchase', champion: role!, user: 'Team using this purchase', teams: [] }), ...(role ? { champion: role } : {}) } : { economic: 'no evidence: missing seller buyer function', champion: 'no evidence: missing seller buyer function', technical: 'no evidence: missing seller buyer function', user: 'no evidence: missing seller buyer function', blocker: 'no evidence: missing seller buyer function', teams: [] };
}
