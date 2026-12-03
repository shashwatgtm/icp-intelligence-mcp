type PublicResponse = {
    status: number;
    contentType?: string;
    location?: string;
    body?: string;
};
export type PublicRequest = (url: URL, signal: AbortSignal) => Promise<PublicResponse>;
type Options = {
    focus: 'icp' | 'revenue';
    request?: PublicRequest;
    now?: () => Date;
};
type Page = {
    url: string;
    fetchedAt: string;
    html: string;
};
type Result = {
    domain: string;
    pages: Page[];
    status: 'ok' | 'unavailable';
};
export declare function normalizePublicDomain(value: string): string | undefined;
export declare function crawlPublicWebsite(input: string, { focus, request, now }: Options): Promise<Result>;
export {};
//# sourceMappingURL=public-website.d.ts.map