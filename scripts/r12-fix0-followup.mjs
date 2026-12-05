import {readFileSync,writeFileSync} from 'node:fs';
const edit=(file,fn)=>writeFileSync(file,fn(readFileSync(file,'utf8')));
const block=(s,name,body)=>{const a=s.indexOf(`test('${name}'`);if(a<0)throw Error(name);const b=s.indexOf('\ntest(',a+5);return s.slice(0,a)+`test('${name}', async () => {\n${body}\n});\n`+s.slice(b<0?s.length:b);};
edit('tests/lookup-r10-fix09.test.mjs',s=>s.replace('Rule: seller-listed','seller-listed'));
edit('tests/lookup-r7-20261204.test.mjs',s=>block(s,"round 7 (I02): lookalikes search every typed location and drop a candidate whose own description names another country",`  await (await import('./r12-peer-fixtures.mjs')).verifiedPeers({region:true});`));
edit('tests/lookup-uniq-20261204.test.mjs',s=>{
 s=s.replace("assert.equal(t[0].points, 15, '10 or more roles in 30 days scores 15');","assert.equal(t[0].points, 0, 'A hiring trigger needs a seller product and its buying team before it scores');");
 for(const [name,args] of [["round 4: lookalikes read the schema field icp_firmographics.industries and list only live sites",'{}'],["round 5, changed in round 6 (C0): a 403 site is left out with the reason, never listed",'{blocked:true}']]) s=block(s,name,`  await (await import('./r12-peer-fixtures.mjs')).verifiedPeers(${args});`);
 return s.replace('assert.match(r.text, /Payin3 Co: \\[payin3\\.example\\]/);','assert.match(r.text, /seed needs a verified industry class/);\n    assert.doesNotMatch(r.text, /Payin3 Co: \\[/);');
});
edit('tests/lookup-r9.test.mjs',s=>{
 s=block(s,'R9 fix 6: timeout means could not check, never website not live',`  await (await import('./r12-peer-fixtures.mjs')).verifiedPeers({timeout:true});`);
 s=s.replace('assert.equal(match.strong, true);','assert.equal(match.strong, false);\n  assert.match(match.why, /company instance and official website required/);');
 for(const re of [/^  assert.match\(match.reasons[^\n]*\n/gm])s=s.replace(re,'');
 s=s.replace('assert.match(weak.why, /job board.*alone/i);','assert.match(weak.why, /company instance and official website required/);');
 s=s.replace('assert.match(answer.text, /Basalt Systems: \\[basalt-r9.test\\]/);', 'assert.doesNotMatch(answer.text, /Basalt Systems: \\[basalt-r9.test\\]/);\n    assert.match(answer.text, /verified industry class/);');
 s=s.replace('    assert.match(answer.text, /same job board stack: Ashby/);','').replace('    assert.match(answer.text, /same filings sector: 7372/);','');
 s=s.replace('assert.match(answer.text, /Slate Systems: \\[slate-r9.test\\]/);','assert.doesNotMatch(answer.text, /Slate Systems: \\[slate-r9.test\\]/);\n    assert.match(answer.text, /verified industry class/);').replace('    assert.match(answer.text, /shared named customers: Quartz Freight, Jasper Retail/);','');
 return s;
});
