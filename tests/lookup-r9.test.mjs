import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const T = require('../dist/lookup-tools.js');
const L = require('../dist/lookup.js');
const S = require('../dist/signals.js');
const at = new Date().toISOString();
const day = at.slice(0, 10);
const co = (extra = {}) => ({ query: 'amber.test', domain: 'amber.test', name: 'Amber Systems', facts: [], sources: [], pages: [], tech: [], news: [], ties: { how: [] }, ...extra });
const fact = (field, value, url = 'https://amber.test/about') => ({ field, value, url, source: 'Company website', fetched_at: at });
const page = (kind, description, extra = {}) => ({ kind, description, title: '', blocks: [], dates: [], url: `https://amber.test/${kind}`, fetched_at: at, ...extra });

test('R9 fix 1: unsupported industry is no evidence; explicit contradiction is zero', () => {
  const unknown = T.scoreCriterion(co({ facts: [fact('description', 'software company')] }), { criterion: 'Industry', importance: 'critical', values: ['developer tools'] });
  assert.match(unknown.missing, /no evidence/i);
  assert.equal(unknown.points, undefined);
  const contrary = T.scoreCriterion(co({ facts: [fact('employees', '120')] }), { criterion: 'Employee count', importance: 'critical', values: ['500-1000'] });
  assert.equal(contrary.points, 0);
  assert.equal(contrary.missing, undefined);
});

test('R9 fix 1: no evidence contributes neither points nor weight nor tier', async () => {
  const original = L.companyLookup;
  L.companyLookup = async () => co({ facts: [fact('description', 'software company'), fact('employees', '120')] });
  try {
    const answer = await T.lookupSection('icp_scoring_model', { test_accounts: ['amber.test'], scoring_criteria: [
      { criterion: 'Industry', importance: 'critical', values: ['developer tools'] },
      { criterion: 'Employee count', importance: 'important', values: ['100-200'] },
    ] });
    assert.match(answer.text, /Partial score: 15 of 15/);
    assert.match(answer.text, /38% of the weight/);
    assert.match(answer.text, /No tier/);
    assert.match(answer.text, /Industry[^\n]+no evidence[^\n]+left out/);
  } finally { L.companyLookup = original; }
});
