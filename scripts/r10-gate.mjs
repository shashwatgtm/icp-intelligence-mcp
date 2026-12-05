import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, openSync } from 'node:fs';
const id = process.argv[2];
mkdirSync('.r10-tmp', { recursive: true });
const log = openSync(`.r10-tmp/gate-${id}.log`, 'w');
const run = args => new Promise(resolve => { const p = spawn(process.execPath, args, { stdio: ['ignore', log, log], windowsHide: true }); p.on('exit', code => resolve(code ?? 1)); });
let code = await new Promise(resolve => { const p = spawn(process.env.ComSpec || 'cmd.exe', ['/d', '/c', 'npx tsc --noEmit -p .'], { stdio: ['ignore', log, log], windowsHide: true }); p.on('exit', code => resolve(code ?? 1)); });
if (!code) code = await run(['node_modules/typescript/bin/tsc', '-p', '.']);
if (!code) for (const file of process.argv.slice(3)) { const result = await run(['--import', './tests/setup-lookup-off.mjs', '--test', '--test-concurrency=1', '--test-isolation=none', file]); code ||= result; }
writeFileSync(`.r10-tmp/gate-${id}.json`, JSON.stringify({ code, files: process.argv.slice(3), finished: new Date().toISOString() }));
process.exitCode = code;
