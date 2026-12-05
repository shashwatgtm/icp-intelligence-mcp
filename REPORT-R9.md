# ICP Intelligence R9

Local branch: `codex/icp-r9-20261205`. No push, PR, deployment or merge.

## Completed fixes

| Fix | Change | Proof | Gate |
|---|---|---|---|
| 1 | Unsupported industry values are no evidence, excluded from score and coverage; a contradictory employee count still scores zero. | `tests/lookup-r9.test.mjs`: `R9 fix 1: unsupported industry is no evidence; explicit contradiction is zero`; `R9 fix 1: no evidence contributes neither points nor weight nor tier`. Updated the superseded R8 zero-score assertion. | TypeScript clean; 69/69 relevant tests passed (2 R9, 11 R8, 13 R7, 43 uniqueness). |

## Validation and constraints

Deadline hardening: Wikidata has a three-second budget; the entire lookup tool has a 7.5-second budget. Requests inherit the remaining time, completed timers are cleared, and name/domain fallbacks cannot extend a deadline with a minimum wait. `R9 budget` tests use stalled fixture transports to prove both limits. TypeScript clean; 89/89 relevant tests passed (22 R9 + 67 existing).

Fix 1 follow-up: uninterpretable funding/hiring/listing/technology values remain no evidence. Employee intervals score only when the whole observed band supports a value; overlapping intervals remain unknown and disjoint intervals contradict. Two additional `R9 fix 1` tests cover these cases. TypeScript clean; **91/91 relevant tests passed (24 R9 + 67 existing)**.

Fix 3: rank by the exact score on known criteria, with coverage beside it and as the tie-breaker. Proof: `R9 fix 3: perfect critical partial fit ranks above a fully covered tier D account`. TypeScript clean; 70/70 relevant tests passed (3 R9 + 67 existing).

Fix 2: route pricing and downstream customer industry criteria from the name and values together; request relevant website pages. Proof: `R9 fix 2: name and values route credit and usage based pricing to pricing evidence`; `R9 fix 2: who they sell to uses customer evidence and requests customer pages`. TypeScript clean; 72/72 relevant tests passed (5 R9 + 67 existing).

Fix 4: deduplicate scored and buying-role triggers by canonical URL and normalized title across feeds, listings and article pages. Listing pages retain separate titled events. Proof: `R9 fix 4: canonical URLs and normalized titles deduplicate across feed, listing and page`. Corrected an old independent-filing fixture to give each filing its own URL; points expectations unchanged. TypeScript clean; 73/73 relevant tests passed.

Fix 5: type sitemap articles from their fetched title/body; read neutral URL paths too; funding stage requires article words. Drop detected person names in trigger text and decoded URL slugs, including author/profile paths. Proof: both `R9 fix 5` tests (content versus URL and fictional personal names). Updated the old publication-date fixture with actual headlines. TypeScript clean; 75/75 relevant tests passed. Person detection is rule-based; arbitrary names without role, attribution or personal-path context cannot be guaranteed recognizable.

Fix 6: timeouts, transient errors, blocked requests and checks that exceed the remaining budget are unconfirmed. Output separates `could not check` from confirmed `website not live`. Proof: `R9 fix 6: timeout means could not check, never website not live`, including rendered lookalike output. Updated the superseded R6 HTTP 403 wording assertion. TypeScript clean; 76/76 relevant tests passed.

Fix 7: score dated AI/cloud/security initiatives from newsroom/feed events, filing document text, topic-specific hiring bursts and dated partner pages. Fetch up to two tied filing documents only when a scoring criterion needs them; source URLs identify the actual documents. Proof: four `R9 fix 7` tests cover source-to-score mapping, a stubbed Ashby board, requested lookup pages/budgets and a tied filing document. Undated, stale and negated claims do not receive positive points. TypeScript clean; 80/80 relevant tests passed.

Fix 9: scoring and lookalikes share country expansion, printed in the answer. Coverage includes EMEA, Middle East, all 54 African countries, North Africa, Southeast Asia, Nordics, DACH, Western Europe, UK/US abbreviations and India. Proof: `R9 fix 9: shared region expansion covers requested countries in scoring and search` uses handwritten country/Q-ID cases and checks visible expansion. Corrected an old assertion that treated EMEA-only roles as European. TypeScript clean; 81/81 relevant tests passed.

Fix 10: every industry fact in a scoring cell has its own citation; source labels come from the actual fact. Proof: `R9 fix 10: every displayed industry fact cites its own source URL` checks the rendered row for separate Wikidata and filing links. TypeScript clean; 82/82 relevant tests passed.

Fix 11: computed scoring matrices appear under `Calculated scoring model`, with their preset-rule origin explained. Other derived sections are labelled as analysis. Proof: `R9 fix 11: computed weights and points are labelled as calculations`. Updated the old attribution assertion. TypeScript clean; 83/83 relevant tests passed.

Fix 8: add discovery from tied SEC same-sector directory records and recent public company lookups, corroborated with named customer logos, job-board stack and filing sector. A job board or sector alone is rejected with a reason; retained peers cite both companies' evidence and pass a live-site check. Typed locations and industries still restrict the additional candidates. Four `R9 fix 8` tests cover comparison/rejection, customer extraction, a cold same-sector lookup without industry tags and two-customer overlap discovery. TypeScript clean; 87/87 relevant tests passed (20 R9 + 67 existing). The public pool expires after 30 minutes and holds at most 100 companies in memory. Cold private-company discovery still depends on available industry records or previously fetched public customer evidence; live source availability was not tested.

Per the coordinator's updated gate, type-check and relevant tests run before each fix commit; the full suite is reserved for the end. Tests use fixtures with fetch and DNS disabled unless explicitly stubbed. New R9 fixtures are fictional; expected values are handwritten.

The sandbox refuses Node test-worker spawning (`spawn EPERM`). Each test file runs in its own serial invocation with `--test-concurrency=1 --test-isolation=none`; no browser or network is used.

No frozen ten-task set was present in `docs`. The existing lookup regression suites provide output and fixture checks.

## Outstanding

All eleven fixes have targeted coverage; the person-recognition and cold private-company discovery limitations above remain. Final build and full-suite receipt pending.
