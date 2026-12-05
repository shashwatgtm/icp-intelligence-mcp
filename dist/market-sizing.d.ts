type Industry = {
    aliases: string[];
    sic: string;
    nace: string;
    naics: string;
    label: string;
    usLabel: string;
};
export declare const SIZING_INDUSTRIES: Industry[];
export declare const sizingIndustry: (s: unknown) => Industry | undefined;
type Band = {
    low: number;
    high: number;
    label: string;
};
export declare function sizingBand(raw: unknown): Band | undefined;
export declare function csvRows(text: string): string[][];
type Count = {
    count?: number;
    source: string;
    year?: string;
    code: string;
    label: string;
    url: string;
    why?: string;
};
export declare const clearSizingCache: () => void;
export declare function officialCount(ind: Industry, band: Band, region: string): Promise<Count>;
export declare function marketSizing(a: Record<string, unknown>): Promise<{
    text: string;
    found: number;
    companies: number;
}>;
export {};
//# sourceMappingURL=market-sizing.d.ts.map