import test from 'node:test';
import assert from 'node:assert/strict';
import { S, co, day, json, network } from './r10-fixtures.mjs';
for (const country of ['Germany', undefined]) test(`R11 boards: name alone rejected when country is ${country || 'missing'}`,async()=>{
  await network(async url=>url.includes('api.lever.co')?json([{text:'Platform Engineer',organizationName:'Velvet Orbit',descriptionPlain:'Work at Velvet Orbit',categories:{location:country||'Remote'},createdAt:Date.now()}]):json({},404),async()=>{const c=co({regCountry:'United Kingdom'});await S.jobBoards(c,c.domain,c.name);assert.equal(c.hiring,undefined);assert.match(c.sources[0].detail,/board was not tied.*second tie/);});
});
test('R11 boards: same name in two countries keeps only matching posting country',async()=>{
  await network(async url=>{
    if(url.includes('greenhouse')&&url.endsWith('/departments'))return json({departments:[{name:'Engineering',jobs:[{id:1,title:'Platform Engineer',location:{name:'Berlin, Germany'},first_published:day}]}]});
    if(url.includes('greenhouse')&&!url.includes('/jobs?'))return json({name:'Velvet Orbit'});
    if(url.includes('api.lever.co'))return json([{text:'Platform Engineer',organizationName:'Velvet Orbit',descriptionPlain:'Internal tools',categories:{location:'London, United Kingdom'},createdAt:Date.now()}]);
    return json({},404);
  },async()=>{const c=co({regCountry:'United Kingdom'});await S.jobBoards(c,c.domain,c.name);assert.equal(c.hiring.board,'Lever');assert.equal(c.hiring.total,1);assert.match(c.hiring.how,/posting country agrees with United Kingdom/);assert.match(c.sources[0].detail,/same-name boards were not tied/);});
});
test('R11 boards: posting domain or company careers link corroborates globally remote roles',async()=>{
  await network(async url=>url.includes('api.ashbyhq.com')?json({organizationName:'Velvet Orbit',jobs:[{title:'Platform Engineer',descriptionPlain:'Work at velvet-orbit.test',location:'Remote',publishedAt:day}]}):json({},404),async()=>{const c=co();await S.jobBoards(c,c.domain,c.name);assert.equal(c.hiring.board,'Ashby');assert.match(c.hiring.how,/postings name velvet-orbit.test/);});
});
