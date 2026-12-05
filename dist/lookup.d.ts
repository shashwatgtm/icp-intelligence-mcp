export { BUSINESS } from './company-types.ts';
export type Fact = {
    field: string;
    value: string;
    source: string;
    url: string;
    fetched_at: string;
    listing?: boolean;
    event_date?: string;
    event_code?: string;
    kind?: import('./evidence-gate.ts').FactKind;
};
export declare function canonicalNewsUrl(raw: string): string;
export declare function uniqueNews(news: Fact[]): Fact[];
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
    items?: number;
    customers?: string[];
};
export type Candidate = {
    label: string;
    description: string;
    source: string;
    url: string;
    website?: string;
};
export type FundingRound = {
    stage: string;
    text: string;
    date: string;
    url: string;
    source: string;
    at: string;
};
export type Company = {
    aliases?: string[];
    aliasesBySource?: Record<string, string[]>;
    listingChecks?: Partial<Record<'Wikidata' | 'Wikipedia' | 'SEC EDGAR', boolean>>;
    ownership?: import('./ownership.ts').Ownership;
    identityMatches?: {
        source: string;
        countries: string[];
        websites: string[];
        name?: string;
        exactOnly?: boolean;
        dependsOn?: string;
    }[];
    identityHits?: {
        source: string;
        name: string;
        count: number;
    }[];
    derivedDomain?: boolean;
    identityUnresolved?: boolean;
    query: string;
    domain?: string;
    name?: string;
    facts: Fact[];
    sources: SourceStatus[];
    pages: Page[];
    tech: Fact[];
    news: Fact[];
    ties: {
        wikidata?: string;
        lei?: string;
        cik?: string;
        how: string[];
    };
    secListed?: boolean;
    secCountry?: string;
    wikipediaTitle?: string;
    homeText?: string;
    ambiguous?: Candidate[];
    hints?: {
        boards: {
            board: string;
            slug: string;
        }[];
        feeds: string[];
        github?: string;
        careers?: string;
    };
    hiring?: import('./signals.ts').Hiring;
    funding?: FundingRound;
    fundingRounds?: FundingRound[];
    undatedFunding?: {
        stage: string;
        text: string;
        url: string;
    }[];
    github?: {
        login: string;
        repos: number;
        pushed30: number;
        latest?: string;
        url: string;
        at: string;
    };
    regEmployees?: {
        low: number;
        text: string;
        year: number;
    };
    regCountry?: string;
    assumed?: {
        domain: string;
        why: string;
        alternatives: Candidate[];
    };
    guessRefused?: {
        domain: string;
        why: string;
    };
    otc?: boolean;
    refused?: string;
    wikidata?: {
        id: string;
        instanceIds?: string[];
        legalName?: string;
        industries: string[];
        industryIds: string[];
        countries: string[];
        countryIds: string[];
        listed: string[];
        usTicker?: string;
        lei?: string;
        cik?: string;
        parent: string[];
        subsidiaries: string[];
        employees?: string;
        employeesDated: boolean;
        inception?: string;
        website?: string;
    };
};
export declare function rememberPublicCompany(c: Company): void;
export declare function recentPublicCompanies(): Company[];
type Got = {
    ok: boolean;
    status: number;
    url: string;
    text: string;
    error?: string;
    contentRange?: string;
};
export declare function privateAddress(ip: string): boolean;
export declare function getText(url: string, opts?: {
    timeoutMs?: number;
    maxBytes?: number;
    headers?: Record<string, string>;
    retry?: boolean;
}): Promise<Got>;
export declare function getJson(url: string, opts?: Parameters<typeof getText>[1]): Promise<{
    data?: any;
    got: Got;
}>;
export declare function cleanDomain(input: unknown): string | undefined;
export declare function cleanName(input: unknown): {
    name?: string;
    refused?: string;
};
export declare function cleanPageQuote(value: string): string;
export declare const namesPerson: (t: string) => boolean;
export declare function namesPersonUrl(raw: string): boolean;
export declare function fullDate(v: string): string | undefined;
export declare function pageDates(html: string): string[];
export declare function newsItems(html: string): {
    title: string;
    date: string;
}[];
export declare function listedItems(html: string, pageUrl: string): number;
export declare const newsLabel: (url: string) => "blog" | "press page" | "newsroom";
export declare function customerNamesFromHtml(html: string): string[];
export declare function readPage(html: string): {
    title: string;
    description: string;
    blocks: string[];
    dates: string[];
    links: string[];
};
export declare function robotsSitemaps(domain: string): Promise<string[]>;
export declare function robotsAllows(domain: string): Promise<(path: string) => boolean>;
export declare const TECH_NAMES: string[];
export declare function techHints(html: string): string[];
export declare function website(domain: string, want: string[], c: Company, maxPages?: number, homeReady?: () => void): Promise<string>;
export declare function hostOf(u: string): string;
export declare function officialSiteIds(domain: string): Promise<string[]>;
export declare function homepageName(c: Company): string | undefined;
export declare const identityCountries: (c: Company) => string[];
export declare const identityCountryNames: (c: Company) => string[];
export declare function sameBrandDomain(a: string, b: string): boolean;
export declare function identityConflict(c: Company, source: string, countries: string[], websites: string[]): boolean;
export declare function reconcileIdentity(c: Company): void;
export declare function optionalLookupAllowed(c: Company, source: string, purpose: string): boolean;
export declare function wikidata(c: Company, name: string | undefined, domain: string | undefined, identity?: Promise<void>): Promise<void>;
export declare function wikipediaListing(c: Company, title: string): Promise<void>;
export declare function listingFact(c: Company): Fact | undefined;
export declare function exchangeCheckNotice(c: Company): string;
export declare function reconcileSources(c: Company): void;
export declare function gleifParents(c: Company, lei: string): Promise<void>;
export declare const flat: (s: string) => string;
export declare function nameOnSite(c: Company, legal: string): boolean;
export declare function gleif(c: Company, name: string | undefined, identity?: Promise<void>): Promise<void>;
export declare const triggerOf: (text: string, company?: Company) => string;
export declare function statedEventDate(text: string): string | undefined;
export declare function newsDate(f: Fact): string;
export declare function olderNews(c: Company): Fact[];
export declare function gdelt(c: Company, name: string | undefined): Promise<void>;
export declare const exchangeLabel: (x: string) => string;
export declare const DAY = 86400000;
export declare const windowStart: () => string;
export declare function filingTrigger(x: {
    form: string;
    date: string;
    items: string;
    desc?: string;
    text?: string;
}): {
    field: string;
    value: string;
} | null;
export declare function filingEvents(x: Parameters<typeof filingTrigger>[0]): {
    code: string;
    field: string;
    value: string;
}[];
export declare function edgar(c: Company, name: string | undefined, datedEvidence?: boolean): Promise<void>;
export type LookupPlan = {
    pages?: string[];
    maxPages?: number;
    wikidata?: boolean;
    gleif?: boolean;
    edgar?: boolean;
    site?: boolean;
    signals?: boolean;
    budgetMs?: number;
    datedEvidence?: boolean;
};
export declare function companyLookup(nameIn: unknown, domainIn: unknown, plan?: LookupPlan): Promise<Company>;
export declare function contextFits(text: string, context: string, headline?: string): boolean;
export declare function companyLookupOrGuess(nameIn: unknown, domainIn: unknown, plan?: LookupPlan, context?: string, selfContext?: boolean): Promise<Company>;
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
//# sourceMappingURL=lookup.d.ts.map