#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { lookupCompanyProfiles } from './company-profile.ts';
export declare const SERVER_NAME = "icp-intelligence-mcp";
export declare const SERVER_VERSION = "1.3.0";
export declare function toolReaderLabel(name: string): string;
export declare function createServer(options?: {
    crawlPublicWebsite?: Parameters<typeof lookupCompanyProfiles>[1];
}): Server;
//# sourceMappingURL=index.d.ts.map