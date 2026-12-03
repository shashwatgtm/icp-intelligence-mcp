import type { Company } from './lookup.ts';
export declare const lookupsEnabled: () => boolean;
export declare const LOOKUP_TOOLS: readonly ["buyer_group_analyzer", "icp_deep_dive", "icp_scoring_model", "account_prioritization", "lookalike_signal_generator", "icp_gap_analysis"];
export declare const LOOKUP_INPUTS: Record<string, Record<string, unknown>>;
export declare const ACCOUNT_DOMAIN: {
    type: string;
    maxLength: number;
    description: string;
};
export declare const DESCRIPTION_FIXES: Record<string, [string, string][]>;
export declare const LOOKUP_DESCRIPTIONS: Record<string, string>;
export type LookupMeta = {
    tool: string;
    as_of: string;
    companies: {
        query: string;
        domain?: string;
        status: 'resolved' | 'ambiguous' | 'refused' | 'not found';
        ties: Company['ties'];
        candidates?: {
            label: string;
            source: string;
            url: string;
        }[];
        sources: {
            source: string;
            status: string;
            detail: string;
            fetched_at: string;
            url?: string;
        }[];
        facts: number;
    }[];
    facts_found: number;
};
export type LookupResult = {
    text: string;
    found: number;
    companies: number;
    meta?: LookupMeta;
};
export declare function heartRead(c: Company, product: string): string;
export declare function lookupSection(tool: string, args: Record<string, unknown> | undefined): Promise<LookupResult | null>;
export declare function overLongField(v: unknown, path?: string): string | null;
export declare function trimToCore(tool: string, text: string): string;
//# sourceMappingURL=lookup-tools.d.ts.map