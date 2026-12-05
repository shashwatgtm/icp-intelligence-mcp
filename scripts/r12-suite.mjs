import { existsSync, readdirSync, readFileSync, mkdirSync, writeFileSync, appendFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
const label = process.argv[2] || 'baseline';
const selected = process.argv.slice(3);
const files = (selected.length ? selected : readdirSync('tests')).filter(f => f.endsWith('.test.mjs')).sort();
const dir = resolve(`.r12-suite/${label}`);
mkdirSync(dir, { recursive: true });
const receipt = existsSync(`${dir}/receipt.json`) ? JSON.parse(readFileSync(`${dir}/receipt.json`, 'utf8')) : { label, started: new Date().toISOString(), files: [], notRun: [] };
const exclusions = ['wave4-fix5-sector-icp-intelligence-mcp.test.mjs', 'ph3-faults.test.mjs', 'ph3b-sector.test.mjs'];
receipt.notRun = exclusions.map(file => ({ file, reason: 'NOT RUN (low laptop RAM)' }));
const parse = output => {
  const stat = key => Number(output.match(new RegExp(`^(?:#|\u2139) ${key} (\\d+)`, 'm'))?.[1] || 0);
  const failing = [...new Set([...output.matchAll(/^(?:not ok \d+ - |\u2716 )(.+?)(?: \([\d.]+m?s\))?\r?$/gm)].map(m => m[1]).filter(s => s !== 'failing tests:'))];
  return { tests: stat('tests'), pass: stat('pass'), fail: stat('fail'), skipped: stat('skipped'), failing };
};
receipt.ignoredHarness = [...(receipt.ignoredHarness || []), ...receipt.files.filter(row => !row.file.endsWith('.test.mjs'))];
receipt.files = receipt.files.filter(row => row.file.endsWith('.test.mjs')).map(row => ({ ...row, ...parse(readFileSync(`${dir}/${row.file}.log`, 'utf8')) }));
writeFileSync(`${dir}/receipt.json`, JSON.stringify(receipt, null, 2));
for (const file of files) {
  if (exclusions.includes(file) || receipt.files.some(row => row.file === file)) continue;
  const started = Date.now();
  let output = '';
  writeFileSync(`${dir}/${file}.log`, '');
  const code = await new Promise(resolveExit => {
    const child = spawn(process.execPath, ['--import', './tests/setup-lookup-off.mjs', '--test', '--test-reporter=tap', '--test-concurrency=1', '--test-force-exit', '--test-timeout=120000', `tests/${file}`], {
      env: { ...process.env, PH3_BASE: 'F:\\Helix-Work\\jobs\\live-sync-20261204\\icp-intelligence-mcp-base', NODE_TEST_REPORTER: 'tap' }, windowsHide: true
    });
    receipt.active = { file, pid: child.pid, started: new Date(started).toISOString() };
    writeFileSync(`${dir}/receipt.json`, JSON.stringify(receipt, null, 2));
    console.log(`Starting ${file} (PID ${child.pid})`);
    const collect = b => { output += b; appendFileSync(`${dir}/${file}.log`, b); };
    child.stdout.on('data', collect);
    child.stderr.on('data', collect);
    child.on('close', resolveExit);
  });
  writeFileSync(`${dir}/${file}.log`, output);
  const row = {file, code, ...parse(output), ms: Date.now()-started};
  delete receipt.active;
  receipt.files.push(row);
  writeFileSync(`${dir}/receipt.json`, JSON.stringify(receipt, null, 2));
  console.log(`${receipt.files.length}/${files.length}: ${file}: exit ${code}, tests ${row.tests}, failed ${row.fail}, ${row.ms} ms`);
}
receipt.finished = new Date().toISOString();
receipt.totals = receipt.files.reduce((a,r) => ({files:a.files+1, tests:a.tests+r.tests, pass:a.pass+r.pass, fail:a.fail+r.fail, failedFiles:a.failedFiles+Number(r.code!==0)}),{files:0,tests:0,pass:0,fail:0,failedFiles:0});
writeFileSync(`${dir}/receipt.json`, JSON.stringify(receipt,null,2));
console.log(JSON.stringify(receipt.totals));
