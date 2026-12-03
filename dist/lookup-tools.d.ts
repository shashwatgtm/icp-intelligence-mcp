import type { Company } from './lookup.ts';
export declare const lookupsEnabled: () => boolean;
export declare const LOOKUP_TOOLS: readonly ["buyer_group_analyzer", "icp_deep_dive", "icp_scoring_model", "account_prioritization", "lookalike_signal_generator", "icp_gap_analysis"];
export declare const LOOKUP_INPUTS: Record<string, Record<string, unknown>>;
export declare const ACCOUNT_DOMAIN: {
    type: string;
    description: string;
};
export declare const CUSTOMER_DOMAIN: {
    type: string;
    description: string;
};
export declare const LOOKUP_DESCRIPTIONS: Record<string, string>;
export type LookupResult = {
    text: string;
    found: number;
    companies: number;
};
export declare function heartRead(c: Company, product: string): string;
export declare function lookupSection(tool: string, args: Record<string, unknown> | undefined): Promise<LookupResult | null>;
//# sourceMappingURL=lookup-tools.d.ts.map