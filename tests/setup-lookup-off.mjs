// Offline test runs: the call time company lookups (src/lookup.ts) are switched off so no test reaches the network,
// and every existing answer stays as it was. Child processes started by tests inherit it through NODE_OPTIONS.
import { pathToFileURL, fileURLToPath } from 'node:url';
globalThis.__HELIX_LOOKUP_OFF__ = true;
// An unstubbed request must fail locally, including in tests that call lookup helpers directly.
globalThis.fetch = async () => { throw new Error('Network disabled in tests: supply a fixture'); };
globalThis.__HELIX_DNS__ = async () => { throw new Error('DNS disabled in tests: supply a fixture'); };
if (process.env.HELIX_LOCAL_ONLY === '1') {
  delete process.env.HELIX_POOL_DIR;
  delete process.env.HELIX_WORK;
  process.env.PH3_BASE = fileURLToPath(new URL('../.r9-unavailable-baseline', import.meta.url));
}
const self = pathToFileURL(fileURLToPath(import.meta.url)).href;
if (!(process.env.NODE_OPTIONS || '').includes('setup-lookup-off')) process.env.NODE_OPTIONS = `${process.env.NODE_OPTIONS || ''} --import ${self}`.trim();
