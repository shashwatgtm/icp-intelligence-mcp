import type { Company } from './lookup.ts';
export declare function placeCountry(place: string): string | undefined;
export declare function placesAgree(places: string[], country: string): boolean;
export declare function isoDay(v: unknown): string | undefined;
export declare const TEAMS: [string, RegExp][];
export declare const teamOf: (dept: string, title: string) => string;
export type Hiring = {
    board: string;
    url: string;
    total: number;
    capped: boolean;
    teams: [string, number][];
    places: [string, number][];
    recent30: number;
    recentTeams: [string, number][];
    datedTotal?: number;
    datedTeams?: [string, number][];
    window?: string;
    newest?: string;
    how: string;
    at: string;
};
export declare function boardHints(html: string): {
    board: string;
    slug: string;
}[];
export declare function postingText(plain: unknown, html: unknown): string;
export declare function jobBoards(c: Company, domain: string, name: string | undefined): Promise<void>;
export type FeedItem = {
    title: string;
    link: string;
    date: string;
    summary?: string;
};
export declare function parseFeed(xml: string): FeedItem[];
export declare const fundingStage: (t: string) => string | undefined;
export declare function latestFunding(c: Company): Company['funding'];
export declare function fundingIsOld(date: string): boolean;
export declare function observeFunding(c: Company, text: string, url: string, source: string, at: string, publicationDate?: string): void;
export declare function sitemapEntries(text: string, tag: 'url' | 'sitemap'): {
    loc: string;
    mod?: string;
}[];
export declare function siteActivity(c: Company, domain: string): Promise<void>;
export declare function githubOrg(c: Company, domain: string): Promise<void>;
export declare function registers(c: Company, domain: string, name: string | undefined): Promise<void>;
export declare function liveSite(site: string): Promise<{
    ok: boolean;
    url: string;
    why: string;
    unconfirmed?: boolean;
    page?: import('./lookup.ts').Page;
}>;
//# sourceMappingURL=signals.d.ts.map