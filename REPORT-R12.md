# ICP Intelligence MCP — R12

Resumed 5 December 2026 on `codex/icp-r12-20261205`, baseline `1087a84`.

## Resume state

The preserved baseline run is `.r12-suite/baseline-r12/receipt.json`. Its first 65 test files ran against unchanged R11 source. The interrupted `ph3-local.mjs` harness is excluded from test totals. The runner now selects only `tests/*.test.mjs`, recovers failing names from saved Unicode or TAP logs, and resumes unfinished files serially. The three RAM exclusions are explicitly NOT RUN. `PH3_BASE` is set to the worktree specified in the brief. No test runs concurrently with another test file.

The baseline is still running. Source fixes have not started. Next: finish the baseline; classify and resolve the 66 names; implement fixes 1–6 in order; run TypeScript, build, and the second full suite; commit tracked dist and final receipts.

## Scope

No sector/region reference file, Notion reader, Apify actor, database, India register, data.gov.in reader or other government open-data portal reader will be built. Only the explicitly requested Nomis, Eurostat and Census SUSB sizing sources are in scope. Existing official company-status sources remain in place. No installation, deployment, push, PR or merge.

## Validation

- Baseline: in progress, raw logs and per-file receipt preserved under `.r12-suite/baseline-r12/`.
- Final suite: not yet run.
- NOT RUN in both full suites: `wave4-fix5-sector-icp-intelligence-mcp.test.mjs`, `ph3-faults.test.mjs`, `ph3b-sector.test.mjs` (owner-directed RAM exclusions).
- `ph3-local.mjs` is a harness and must never be run as a test. Two names in the supplied 66-name list belong to it; their underlying coverage will be addressed without executing this harness as a test file.

## Fixes

| Fix | State | Tests and commit |
|---|---|---|
| 0. Classify 66 failures and preserve typed champion | Pending baseline completion | Pending |
| 1. Official market sizing | Not started | Pending |
| 2. Events from completed actions | Not started | Pending |
| 3. Seller time window | Not started | Pending |
| 4. Filings and status before scoring | Not started | Pending |
| 5. Reuse same-call facts | Not started | Pending |
| 6. Shared roles path | Not started | Pending |

## 66-name triage

The per-name decision table will be filled after inspecting the completed baseline and each failing assertion.
