import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const labels = process.argv.slice(2);
const finalLabel=process.env.R12_FINAL_LABEL || 'final-r12';
for (const label of labels.length ? labels : ['baseline-r12', 'final-r12']) {
  const path = `.r12-suite/${label}/receipt.json`;
  if (!existsSync(path)) continue;
  const receipt = JSON.parse(readFileSync(path, 'utf8'));
  const totals = receipt.files.reduce((a,r) => ({ files:a.files+1, tests:a.tests+r.tests, pass:a.pass+r.pass, fail:a.fail+r.fail, failedFiles:a.failedFiles+Number(r.code!==0) }), {files:0,tests:0,pass:0,fail:0,failedFiles:0});
  const names = receipt.files.flatMap(r => r.failing.map(n => `${r.file} :: ${n}`));
  const text = `## ${label}\n\n${receipt.finished ? 'Completed' : receipt.status==='superseded' ? 'Superseded incomplete run' : 'In progress'}: ${totals.files} files; ${totals.tests} tests; ${totals.pass} passed; ${totals.fail} failed; ${totals.failedFiles} files exited nonzero.\n\nFailing names:\n\n${names.map(n => '- ' + n).join('\n') || '- None'}\n\nNOT RUN:\n\n${receipt.notRun.map(r => '- ' + r.file + ': ' + r.reason).join('\n')}\n`;
  writeFileSync(`.r12-suite/${label}/summary.md`, text);
  console.log(label, totals);
}
if (existsSync(`.r12-suite/${finalLabel}/receipt.json`)) {
  const baseline = JSON.parse(readFileSync('.r12-suite/baseline-r12/receipt.json', 'utf8'));
  const final = JSON.parse(readFileSync(`.r12-suite/${finalLabel}/receipt.json`, 'utf8'));
  const passed = new Set();
  for (const row of baseline.files) {
    const log = readFileSync(`.r12-suite/baseline-r12/${row.file}.log`, 'utf8');
    for (const m of log.matchAll(/^\s*(?:ok \d+ - |\u2714 )(.+?)(?: \([\d.]+m?s\))?\r?$/gm)) passed.add(row.file + ' :: ' + m[1]);
  }
  const finalFailures = final.files.flatMap(r => r.failing.map(n => r.file + ' :: ' + n));
  const newFailures = finalFailures.filter(n => passed.has(n));
  const triage = JSON.parse(readFileSync('.r12-suite/triage.json', 'utf8'));
  const original66Remaining = triage.filter(row => finalFailures.includes(row.file.replace(/^tests\//, '') + ' :: ' + row.test));
  const comparison = { newFailures, original66Remaining, harnessNamesNotRun: triage.filter(r => r.file.endsWith('/ph3-local.mjs')), baselineFiles: baseline.files.length, finalFiles: final.files.length };
  writeFileSync(`.r12-suite/${finalLabel==='final-r12'?'comparison':'comparison-'+finalLabel}.json`, JSON.stringify(comparison, null, 2));
  console.log({ newFailures: newFailures.length, original66Remaining: original66Remaining.length });
}
