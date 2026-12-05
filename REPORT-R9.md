# ICP Intelligence R9 — local run

Branch: codex/icp-r9-20261205, based on R8 45f9a08. All fix commits start with R9. No push, PR, deployment or merge.

## Result

- Latest targeted gate: **91 passed, 0 failed** — 24 R9 tests and 67 existing lookup tests. TypeScript checking (npx --no-install tsc --noEmit -p .) passed before each fix commit.
- Full suite, run once, serially: **6,684 tests: 6,573 passed, 105 failed, 6 skipped**. All 107 files completed; no process errors or unrun files. Started 06:33:49 IST and finished 06:44:25 IST on 5 December 2026.
- All four lookup files passed in that full run: R9 24, R8 11, R7 13, uniqueness 43.
- npm run build succeeded. The repository tracks dist; regenerated JavaScript, declarations and maps are included, including both new modules.
- Exact failure names and per-file counts are in [R9-suite.json](R9-suite.json). **The full suite is not green.** The failures have not been classified as pre-existing; the coordinator will compare them against R8 outside the sandbox.

## Fixes and proof

All new cases are in [tests/lookup-r9.test.mjs](tests/lookup-r9.test.mjs). Fixtures are fictional and expected values are handwritten. Test prefixes below identify the cases in that file.

| Fix | Result | Tests proving it | Commit / gate at that point |
|---|---|---|---|
| 1 | Unsupported values remain no evidence and contribute neither points nor denominator weight. Numeric contradictions score zero. Opaque funding/hiring/listing/technology values and overlapping employee bands remain unknown. | Four “R9 fix 1:” cases: unsupported industry versus contradiction; exclusion from score/coverage/tier; opaque values; overlapping versus disjoint intervals. | 0517134 (69 passed), 6ce14c7 (91 passed) |
| 2 | Classify using name and values together. Credit/usage-based values use pricing evidence. “Who they sell to” uses customer evidence, not the company's own industry. Request appropriate pages. | Two “R9 fix 2:” cases cover pricing routing and customer evidence/page requests. | e719bf8 (72 passed) |
| 3 | Rank by the exact score on known criteria; show coverage beside it and use coverage to break ties. | “R9 fix 3: perfect critical partial fit ranks above a fully covered tier D account”. | 8111c23 (70 passed) |
| 4 | Deduplicate triggers by canonical URL and normalized title across feeds, listings and articles. Separate events on a listing page remain separate. | “R9 fix 4: canonical URLs and normalized titles deduplicate across feed, listing and page”; expected total: two events, 25 points. | ede0841 (73 passed) |
| 5 | Type articles from fetched title/body, including neutral URL paths. Funding stage requires content evidence. Filter detected personal names in headlines and decoded URL slugs, including author/profile paths. Absolute name exclusion remains a limitation below. | Two “R9 fix 5:” cases cover misleading URL wording and fictional person names in titles/slugs. | 397c9a4 (75 passed) |
| 6 | Timeouts, blocked checks, transient errors and exhausted budgets say “could not check,” separately from confirmed website failures. | “R9 fix 6: timeout means could not check, never website not live”, including rendered lookalike output. | b811fae (76 passed) |
| 7 | Dated newsroom/feed events, filing content, AI hiring bursts and dated partner pages support initiative criteria. Read up to two tied filing documents when needed. | Four “R9 fix 7:” cases cover source-to-score mapping, a stubbed Ashby board, requested pages/budgets and a tied filing document with its own citation. Stale, undated and negated claims receive no positive points. | 9f5af19 (80 passed) |
| 8 | Add peers from tied SEC same-sector records and recent public company lookups, corroborated with named customer logos, job-board stack and filing sector. Reject a shared board or sector alone; show reasons and citations. Preserve typed constraints and website checks. | Four “R9 fix 8:” cases cover corroboration versus weak matches, logo extraction, same-sector discovery without industry tags and discovery through two shared named customers. | 139bb2c (87 passed) |
| 9 | Scoring and lookalikes share and print country expansion: EMEA, Middle East, all 54 African countries, North Africa, Southeast Asia, Nordics, DACH, Western Europe, UK, India and US. EMEA-only jobs no longer count as confirmed European jobs. | “R9 fix 9: shared region expansion covers requested countries in scoring and search”, with handwritten country/Q-ID cases and visible expansion assertions. | 3b604c0 (81 passed) |
| 10 | Every displayed industry fact has its own source URL and source label. | “R9 fix 10: every displayed industry fact cites its own source URL” checks separate Wikidata and filing citations in the rendered row. | d7a1d2e (82 passed) |
| 11 | Computed weights and points appear under “Calculated scoring model,” with their preset-rule origin stated. Other derived sections are labelled as analysis. | “R9 fix 11: computed weights and points are labelled as calculations”. | d1fa520 (83 passed) |

Additional safeguard: 579f01c imposes a **three-second Wikidata budget** and **7.5-second overall tool budget**. Nested requests inherit remaining time; completed timers are cleared; name/domain fallback no longer adds a minimum wait beyond the deadline. Two “R9 budget:” tests use stalled fixture transports and pass, bringing that gate to 89 tests before the final fix-1 cases.

Superseded older assertions were updated only for required behavior changes: unsupported industry is unknown, blocked HTTP checks are unconfirmed, EMEA is broader than Europe, and computed matrices have calculated provenance. Independent filing fixtures now have separate document URLs; publication-date fixtures contain fictional headlines rather than relying on URL words.

## Validation scope

The coordinator replaced the original full-suite-before-each-commit rule with type-check plus relevant serial tests per fix, and one full suite at the end. That revised gate was used.

The sandbox rejected Node's default test-worker spawn with EPERM. Each file therefore ran in its own serial invocation with --test-concurrency=1 --test-isolation=none. The full pass used [scripts/r9-suite.ps1](scripts/r9-suite.ps1) and the compact reporter. Fetch and DNS fail locally unless explicitly stubbed; no browser or network was used in tests. Temporary files stayed inside the worktree. HELIX_LOCAL_ONLY=1 skips the existing sibling-repository comparison to respect the read boundary; the local pinned-source hash check still runs.

No frozen ten-task set was present in docs. Lookup output assertions cover the available task shapes. The build also regenerates two unrelated public routing files; those rewrites are restored rather than included in R9.

## What remains unresolved

1. **Person recognition is rule-based.** It rejects contextual personal names, honorifics/role attributions, personal paths and matching decoded slugs. Arbitrary unfamiliar names without such context cannot be guaranteed recognizable, so fix 5's absolute “never” guarantee is not claimed.
2. **Cold private-company lookalike discovery remains coverage-limited.** Named-customer discovery reuses public facts fetched in this process; the pool expires after 30 minutes and holds at most 100 companies. A private company absent from industry records and with no corroborated peers in that pool may still return no strong matches. Sector-only or stack-only guesses are not substituted.
3. **Live source availability and real-world latency were not tested.** Tests are offline. Deadline behavior is verified with stalled fixture transports; public endpoint coverage still needs live checks.
4. **105 full-suite failures remain unresolved**, across 26 older test files, including pinned contract/byte-parity, sector and stdio suites. Exact names are in R9-suite.json. No R8 failure comparison was performed here and no claim that all failures are pre-existing is made.
