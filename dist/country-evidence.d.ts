export declare const COUNTRIES: {
    code: string;
    name: string;
    aliases: string[];
    cities: string[];
    regions: string[];
}[];
export declare const COUNTRY_ISO: Record<string, string>;
export declare const countryCode: (text: string) => string | undefined;
export declare const countryName: (text: string) => string | undefined;
export declare function locationCountries(text: string): string[];
export declare function postingLocation(...values: unknown[]): string;
//# sourceMappingURL=country-evidence.d.ts.map