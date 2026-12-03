export type Fact = {
    field: string;
    value: string;
    source: string;
    url: string;
    fetched_at: string;
};
export type SourceStatus = {
    source: string;
    status: 'found' | 'not found' | 'unavailable' | 'skipped';
    detail: string;
    url?: string;
    at: string;
};
export type Page = {
    url: string;
    kind: string;
    title: string;
    description: string;
    blocks: string[];
    dates: string[];
    fetched_at: string;
};
export type Company = {
    query: string;
    domain?: string;
    name?: string;
    facts: Fact[];
    sources: SourceStatus[];
    pages: Page[];
    tech: Fact[];
    news: Fact[];
    wikidata?: {
        id: string;
        industries: string[];
        industryIds: string[];
        countries: string[];
        countryIds: string[];
        listed: string[];
        parent: string[];
        subsidiaries: string[];
        employees?: string;
        inception?: string;
        website?: string;
    };
};
type Got = {
    ok: boolean;
    status: number;
    url: string;
    text: string;
    error?: string;
};
export declare function getText(url: string, opts?: {
    timeoutMs?: number;
    maxBytes?: number;
    headers?: Record<string, string>;
}): Promise<Got>;
export declare function cleanDomain(input: unknown): string | undefined;
export declare function readPage(html: string): {
    title: string;
    description: string;
    blocks: string[];
    dates: string[];
    links: string[];
};
export declare function techHints(html: string): string[];
export declare function website(domain: string, want: string[], c: Company, maxPages?: number): Promise<string>;
export declare function wikidata(c: Company, name: string | undefined, domain: string | undefined): Promise<void>;
export declare function gleif(c: Company, name: string | undefined): Promise<void>;
export declare const triggerOf: (t: string) => string;
export declare function gdelt(c: Company, name: string | undefined): Promise<void>;
export declare function edgar(c: Company, name: string | undefined): Promise<void>;
export type LookupPlan = {
    pages?: string[];
    maxPages?: number;
    wikidata?: boolean;
    gleif?: boolean;
    news?: boolean;
    edgar?: boolean;
    site?: boolean;
};
export declare function companyLookup(nameIn: unknown, domainIn: unknown, plan?: LookupPlan): Promise<Company>;
export declare const e: (s: unknown) => string;
export declare function safeUrl(u: string): string;
export declare const cite: (f: {
    source: string;
    url: string;
    fetched_at: string;
}) => string;
export declare function sourcesBlock(cs: Company[]): string;
export declare function factsTable(c: Company, fields?: string[]): string;
export declare function found(cs: Company[]): number;
export {};
//# sourceMappingURL=lookup.d.ts.map