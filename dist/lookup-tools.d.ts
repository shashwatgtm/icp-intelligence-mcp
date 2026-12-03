import type { Company, Fact } from './lookup.ts';
export declare const lookupsEnabled: () => boolean;
export declare const LOOKUP_TOOLS: readonly ["buyer_group_analyzer", "icp_deep_dive", "icp_scoring_model", "account_prioritization", "lookalike_signal_generator", "icp_gap_analysis"];
export declare const LOOKUP_INPUTS: Record<string, Record<string, unknown>>;
export declare const ACCOUNT_DOMAIN: {
    type: string;
    maxLength: number;
    description: string;
};
export declare const DESCRIPTION_FIXES: Record<string, [string, string][]>;
export declare const LOOKUP_INSTRUCTIONS = "Helix ICP Intelligence looks up public company facts at call time from free sources: the company website (robots.txt respected), Wikidata, GLEIF and SEC EDGAR. Each of the six tools needs a real company: buyer_group_analyzer target_domain or target_company; icp_deep_dive and icp_gap_analysis seller_domain or company; icp_scoring_model test_accounts (domains) or seller_domain; account_prioritization accounts with a domain; lookalike_signal_generator best_customer_domain or best_customer_name. Without one the tool asks for it. Prefer the website domain: registry records are printed only when tied to the company (an id on its Wikidata entity, its ticker, or its registered name in the same country), and an ambiguous name returns the candidates to choose from. Every fact carries its source link and fetch time; missing data shows MISSING and is never estimated. No personal data is looked up or printed.";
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
type Cell = {
    criterion: string;
    weight: number;
    fact?: Fact;
    shown?: string;
    points?: number;
    matched?: string;
    missing?: string;
};
export declare function scoreCriterion(c: Company, k: {
    criterion?: string;
    importance?: string;
    values?: string[];
}): Cell;
export declare const lookQuery: (inds: string[], self: string, country?: string) => string;
export declare function lookupSection(tool: string, args: Record<string, unknown> | undefined): Promise<LookupResult | null>;
export declare function overLongField(v: unknown, path?: string): string | null;
export declare function trimToCore(tool: string, text: string): string;
export {};
//# sourceMappingURL=lookup-tools.d.ts.map