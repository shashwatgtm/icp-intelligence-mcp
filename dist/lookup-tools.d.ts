import type { Company, Fact } from './lookup.ts';
export { locationQs, locationCountries } from './identity-regions.ts';
export { compareLookalikeEvidence } from './lookalike-evidence.ts';
export declare const lookupsEnabled: () => boolean;
export declare const LOOKUP_TOOLS: readonly ["buyer_group_analyzer", "icp_deep_dive", "icp_scoring_model", "account_prioritization", "lookalike_signal_generator", "icp_gap_analysis", "tam_sam_som_calculator"];
export declare const LOOKUP_INPUTS: Record<string, Record<string, unknown>>;
export declare const ACCOUNT_DOMAIN: {
    type: string;
    maxLength: number;
    description: string;
};
export declare const FIT_SCORE: {
    type: string;
    minimum: number;
    maximum: number;
    description: string;
};
export declare const DESCRIPTION_FIXES: Record<string, [string, string][]>;
export declare const LOOKUP_INSTRUCTIONS = "Helix ICP Intelligence looks up public company facts at call time from free keyless sources: the company website and its own feed and sitemap (robots.txt respected), public job boards (Greenhouse, Lever, Ashby, Workable), GitHub, Wikidata, GLEIF, SEC EDGAR and free national registers (France, Norway). Six tools need a real company; tam_sam_som_calculator instead accepts an annual USD contract value and a seller count or official industry/country/size lookup (ONS Nomis, Eurostat SBS, Census SUSB): buyer_group_analyzer target_domain or target_company; icp_deep_dive and icp_gap_analysis seller_domain or company; icp_scoring_model test_accounts (domains) or seller_domain; account_prioritization accounts with a domain; lookalike_signal_generator best_customer_domain or best_customer_name. Without one the tool asks for it. Prefer the website domain: registry records are printed only when tied to the company (an id on its Wikidata entity, its ticker, or its registered name in the same country), and a name with no domain is read as name.com only when that homepage names the company (said at the top, with the other companies of that name); otherwise the candidates are listed to choose from. Every fact carries its source link and fetch time; missing data shows MISSING and is never estimated. No personal data is looked up or printed.";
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
    omitTemplate?: boolean;
};
export declare function assumedLine(c: Company): string;
export declare const hostOnly: (w: string) => string;
export declare function heartRead(c: Company, product: string): string;
type Cell = {
    criterion: string;
    weight: number;
    rule?: string;
    fact?: Fact;
    shown?: string;
    evidence?: {
        label: string;
        fact: Fact;
    }[];
    points?: number;
    matched?: string;
    missing?: string;
    verified?: boolean;
};
type Criterion = {
    criterion?: string;
    importance?: string;
    values?: string[];
};
export declare function datedEvidence(c: Company): Fact[];
export declare function scoreCriterion(c: Company, k: Criterion): Cell;
export declare function industrySupports(text: string, v: string): number;
type Trig = {
    kind: string;
    text: string;
    date: string;
    points: number;
    source: string;
    url: string;
};
export declare function triggersOf(c: Company): Trig[];
export declare const lookQuery: (inds: string[], self: string, country?: string | string[]) => string;
export declare function lookupSection(tool: string, args: Record<string, unknown> | undefined): Promise<LookupResult | null>;
export declare function overLongField(v: unknown, path?: string): string | null;
export declare function tidyProse(text: string): string;
export declare function trimToCore(tool: string, text: string): string;
//# sourceMappingURL=lookup-tools.d.ts.map