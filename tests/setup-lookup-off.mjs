// Offline test runs: the call time company lookups (src/lookup.ts) are switched off so no test reaches the network,
// and every existing answer stays as it was. Child processes started by tests inherit it through NODE_OPTIONS.
import { pathToFileURL, fileURLToPath } from 'node:url';
globalThis.__HELIX_LOOKUP_OFF__ = true;
const self = pathToFileURL(fileURLToPath(import.meta.url)).href;
if (!(process.env.NODE_OPTIONS || '').includes('setup-lookup-off')) process.env.NODE_OPTIONS = `${process.env.NODE_OPTIONS || ''} --import ${self}`.trim();
