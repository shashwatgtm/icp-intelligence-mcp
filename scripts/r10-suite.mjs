import { spawn } from 'node:child_process';
import { mkdirSync, readdirSync, writeFileSync, openSync, closeSync, readFileSync } from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const dir = path.join(root, '.r10-tmp'); mkdirSync(dir, { recursive: true });
const env = { ...process.env, TEMP: dir, TMP: dir, PH3_BASE: 'F:/Helix-Work/jobs/live-sync-20261204/icp-intelligence-mcp-base' };
delete env.HELIX_LOCAL_ONLY; delete env.HELIX_POOL_DIR; delete env.HELIX_WORK;
const files = readdirSync('tests').filter(f => f.endsWith('.test.mjs')).sort();
const receipt = { started: new Date().toISOString(), files: files.length, completedFiles: 0, tests: 0, passed: 0, failed: 0, skipped: 0, cancelled: 0, results: [] };
const save = () => writeFileSync(path.join(dir, 'suite.json'), JSON.stringify(receipt, null, 2));
save();
for (const file of files) {
  receipt.current = file; save();
  const logPath = path.join(dir, file + '.jsonl'), errPath = path.join(dir, file + '.stderr');
  const out = openSync(logPath, 'w'), err = openSync(errPath, 'w');
  const code = await new Promise(resolve => {
    const p = spawn(process.execPath, ['--max-old-space-size=8192', '--import', './tests/setup-lookup-off.mjs', '--test', '--test-concurrency=1', '--test-isolation=none', '--test-force-exit', '--test-timeout=300000', '--test-reporter=./scripts/r10-reporter.mjs', `tests/${file}`], { env, stdio: ['ignore', out, err], windowsHide: true });
    p.on('error', e => { writeFileSync(errPath, e.message); resolve(1); }); p.on('exit', code => resolve(code ?? 1));
  });
  closeSync(out); closeSync(err);
  const events = readFileSync(logPath, 'utf8').split(/\r?\n/).filter(Boolean).flatMap(line => { try { return [JSON.parse(line)]; } catch { return []; } });
  const summary = events.filter(e => e.type === 'summary').at(-1);
  const counts = summary?.counts || {};
  const row = { file, code, counts, failures: events.filter(e => e.type === 'failure') };
  receipt.results.push(row); receipt.completedFiles++;
  receipt.tests += counts.tests || 0; receipt.passed += counts.passed ?? counts.pass ?? 0; receipt.failed += counts.failed ?? counts.fail ?? 0;
  receipt.skipped += counts.skipped || 0; receipt.cancelled += counts.cancelled || 0; save();
}
delete receipt.current; receipt.finished = new Date().toISOString(); save();
process.exitCode = receipt.results.some(r => r.code) ? 1 : 0;
