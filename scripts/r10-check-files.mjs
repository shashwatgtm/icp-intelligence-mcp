import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, openSync, closeSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const root = process.cwd(), cwd = process.env.R10_CHECK_ROOT || root, id = process.argv[2], files = process.argv.slice(3);
if (!id || !files.length) throw Error('Give a receipt id and explicit test files');
const dir = path.join(root, '.r10-tmp'); mkdirSync(dir, { recursive: true });
const env = { ...process.env, TEMP: dir, TMP: dir, PH3_BASE: 'F:/Helix-Work/jobs/live-sync-20261204/icp-intelligence-mcp-base', NODE_OPTIONS: `${process.env.NODE_OPTIONS || ''} --max-old-space-size=8192` };
delete env.HELIX_LOCAL_ONLY; delete env.HELIX_POOL_DIR; delete env.HELIX_WORK;
const receipt = { id, started: new Date().toISOString(), results: [] };
const save = () => writeFileSync(path.join(dir, id + '.json'), JSON.stringify(receipt, null, 2));
const run = (exe, args, out, err) => new Promise(resolve => { const p = spawn(exe, args, { cwd, env, stdio: ['ignore', out, err], windowsHide: true }); p.on('error', () => resolve(1)); p.on('exit', code => resolve(code ?? 1)); });
const gate = openSync(path.join(dir, id + '-compile.log'), 'w');
receipt.typecheck = await run(process.env.ComSpec || 'cmd.exe', ['/d', '/c', 'npx tsc --noEmit -p .'], gate, gate);
receipt.emit = receipt.typecheck || await run(process.execPath, ['node_modules/typescript/bin/tsc', '-p', '.'], gate, gate); closeSync(gate); save();
if (!receipt.emit) for (const file of files) {
  receipt.current = file; save();
  const logPath = path.join(dir, id + '-' + path.basename(file) + '.jsonl'), errPath = logPath + '.stderr';
  const out = openSync(logPath, 'w'), err = openSync(errPath, 'w');
  const code = await run(process.execPath, ['--import', './tests/setup-lookup-off.mjs', '--test', '--test-concurrency=1', '--test-isolation=none', '--test-force-exit', '--test-timeout=300000', `--test-reporter=${pathToFileURL(path.join(root, 'scripts/r10-reporter.mjs')).href}`, file], out, err);
  closeSync(out); closeSync(err);
  const events = readFileSync(logPath, 'utf8').split(/\r?\n/).filter(Boolean).flatMap(line => { try { return [JSON.parse(line)]; } catch { return []; } });
  receipt.results.push({ file, code, counts: events.filter(e => e.type === 'summary').at(-1)?.counts || {}, failures: events.filter(e => e.type === 'failure') }); save();
}
delete receipt.current; receipt.finished = new Date().toISOString(); save();
process.exitCode = receipt.emit || (receipt.results.some(r => r.code) ? 1 : 0);
