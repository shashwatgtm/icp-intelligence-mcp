# ICP Intelligence MCP: R10 report

Date: 5 December 2026. Worktree: `icp-r10-codex`; branch: `codex/icp-r10-20261205`; starting commit: `2949fc5`.

All 13 requested changes have individual implementation commits and all 39 dedicated R10 tests pass. The complete historical suite is not green; the remaining 109 failed assertions also fail on the starting R9 commit, as detailed below. The regression follow-up `d2cd4e6` adds integration coverage and corrects edge cases found by the broader checks. Work stayed local: no installation, deployment, push, PR or merge. The excluded redteam directory was not read.

## Changes and proof

| Fix | What changed | Offline proof | Implementation commit |
|---|---|---|---|
| 1 | Website, registry and signal work starts concurrently, with source and request deadlines inside the overall budget. Fast transient failures retry once. Domain-only Wikidata searches use the homepage company name; a slow site query cannot block successful name resolution. Returned results are snapshots. All HTTP requests use the required honest client name. | `tests/lookup-r10-fix01.test.mjs`: stalled-source concurrency, retry/client header, homepage-name identity and slow site-query regression. | `bff189e` |
| 2 | SEC resolution reads `company_tickers.json`, checks name/ticker candidates against submissions, and ties them by submissions website or exact normalized company name. Exchange evidence plus a recent periodic report establishes listing status without Wikidata. | `tests/lookup-r10-fix02.test.mjs`: exact-name listing and ticker/website match, with unrelated-site rejection. | `2dec451` |
| 3 | One listing fact reader supports SEC, Wikidata, Wikipedia infobox and already-held regulated-market facts. Listing values score regardless of criterion label. Wikipedia identity can come from its infobox website. Reconciliation emits one status per source and removes contradictory listing-status text. | `tests/lookup-r10-fix03.test.mjs`: five source/field variants, status reconciliation, tied infobox, independent website identity and mismatch rejection. | `6ea285d` |
| 4 | GLEIF searches whenever the account name, Wikidata legal name or homepage name is known. A known country constrains the request; unresolved identity gives a checked miss rather than a skipped search. | `tests/lookup-r10-fix04.test.mjs`: all three name paths and country-bound legal-entity matching. | `a99322f` |
| 5 | Greenhouse, Lever, Ashby and Workable try compact/hyphenated company-name and domain slugs. Posting text/domain or a company-site link establishes a tie without a country requirement. Board metadata or location alone is insufficient. | `tests/lookup-r10-fix05.test.mjs`: all four providers resolve a name slug through posting content; unrelated content is rejected. | `4f84b55` |
| 6 | Industry and product scoring considers homepage title/description and already-read pricing content even when a registry has a generic industry. Homepage pricing statements are usable evidence. | `tests/lookup-r10-fix06.test.mjs`: specific homepage evidence alongside generic registry data, pricing-page product evidence and unsupported-value control. | `99467d7` |
| 7 | Event classification requires event language; generic topics and plan names become company posts worth zero. Explicit event dates override publication dates, and older events are shown as dated facts without trigger points. | `tests/lookup-r10-fix07.test.mjs`: false-positive controls, event language, older round year, explicit date and undated zero-point cases. | `352ec08` |
| 8 | Every stated matching range or stage receives full criterion weight. Order does not discount points; shorthand ranges such as Series A to D include intermediate stages. | `tests/lookup-r10-fix08.test.mjs`: order permutations, all four stages, shorthand range and numeric outside-range zero. | `bef1774` |
| 9 | Only explicit exclude/disqualify/not-a-fit wording creates exclusions. Stated absence or need receives full points when supported. Input guards preserve seller-defined options, including None in any position. Rules print beside criteria. Missing technology tags do not prove absence. | `tests/lookup-r10-fix09.test.mjs`: polarity, explicit exclusions, displayed rules, absence-proof control and complete input-guard coverage. | `931a3d7` |
| 10 | Scoring reads the same dated news, facts and relevant pages used by the other blocks. AI partnerships and hiring bursts can satisfy criteria without a separate board model; old events cannot. | `tests/lookup-r10-fix10.test.mjs`: one AI partnership across triggers/HEART/scoring and dated hiring without a board model. | `b9def8c` |
| 11 | Listed/certified partner-programme membership classifies as partnership before expansion and receives the partnership weight of 5. | `tests/lookup-r10-fix11.test.mjs`: certification, joining, listing and mixed expansion wording, plus ordinary-expansion control. | `589d673` |
| 12 | Purchase-role hypotheses come from the seller's product function and supplied champion role. The target's customers' industry does not supply the buying group. The shared role mapping is used in lookup and typed-response paths. | `tests/lookup-r10-fix12.test.mjs`: function-specific role mapping, irrelevant target-industry page and complete hosted tool response. | `825395d` |
| 13 | Funding stages require their round's own date. Older rounds retain the date and "may be out of date"; later dated rounds take precedence regardless of reading order. An undated higher stage prevents scoring the older stage. Multiple rounds in a sentence retain separate dates. | `tests/lookup-r10-fix13.test.mjs`: no borrowed publication date, stale/later/undated rounds, homepage evidence, summary date and two-round chronology. | `7544eea` |

## Validation

Each implementation passed `npx tsc --noEmit -p .` and its relevant test files serially before commit. Test requests are stubbed; the setup disables unstubbed fetch and DNS, including child processes. Added fixtures use invented companies and wording, with hand-written expected values.

- Dedicated R10 coverage: **39 passed across all 13 fix files**.
- Expanded pre-suite regression gate: 109 passed across nine files.
- Final `npx tsc --noEmit -p .`: passed. Final `npm run build`: passed, completed 5 December 2026 at 03:00 UTC.
- Full suite run once, serially: **120 files; 6,760 tests reported; 6,633 passed, 121 failed, 6 skipped**. Windows denied stdio child-process startup in ten Wave 4 files and one release-contract test.
- Targeted reruns with child-process permissions resolved those startup failures. The memory-heavy sector file completed successfully and is byte-for-byte unchanged from R9. No tests were disabled to conceal memory usage or failures.
- Compatibility follow-up `873172c`: 43 tests passed after correcting the browser-asset path, the sector-heading selector and old graded/implicit-negative scoring assertions.
- Guard follow-up `cc4251c`: 151 tests passed. Seller-defined absence values are tested as target options; factual input guards remain checked. Unknown account timing is checked for an open score range, not an old notice string. An explicitly negative outcome pattern still holds the scoring decision.
- Latest result for each file after these targeted reruns: **7,114 tests; 6,999 passed, 109 failed, 6 skipped**, across the same 120 files. This is a reconciliation of the single full pass with affected-file reruns, not a second full pass.

PH3 used `F:/Helix-Work/jobs/live-sync-20261204/icp-intelligence-mcp-base`. Test files ran one at a time with an 8 GiB heap ceiling. The offline runner and aggregate receipts are included: `scripts/r10-suite.mjs`, `scripts/r10-check-files.mjs` and `R10-TEST-RECEIPT.json`. Detailed local logs remain in ignored `.r10-tmp/`.

## Remaining historical-suite failures

A local copy of starting commit `2949fc5` was compiled and tested against the 15 affected original test files, serially and offline. That focused R9 comparison reported 465 tests: 354 passed and 111 failed. Every remaining failing assertion below also fails by the same test name on R9. Three additional R10 failures concerned the intentional preservation of seller-defined absence options; their hand-written expectations were corrected and all now pass. Pinned golden fixtures were not regenerated from tool output.

| File | Remaining failures | Reason |
|---|---:|---|
| `tests/helix-results.test.mjs` | 1 | Pinned production tools contract predates the current lookup descriptions and schema. |
| `tests/p1-regions-integration.test.mjs` | 69 | Historical tool contract and no-region response hashes. |
| `tests/ph3-faults.test.mjs` | 2 | Exact comparison-build response and tools/list bytes. |
| `tests/ph3b-sector.test.mjs` | 2 | Exact comparison-build scoring response and tools/list bytes. |
| `tests/ph3c-heading.test.mjs` | 13 | Historical heading-only and exact-byte assumptions no longer hold in the supplied comparison build. |
| `tests/release-contract.test.mjs` | 2 | Pinned production tools/list contract, over both HTTP and stdio. |
| `tests/round4-owner-quality.test.mjs` | 1 | Requires the old unstated-business-model sentence. |
| `tests/run16-zero-and-money.test.mjs` | 1 | Requires the old missing-account-score row format. |
| `tests/run20-percent-round.test.mjs` | 1 | Requires the old Unknown timing wording. |
| `tests/run20-r1b-quality.test.mjs` | 2 | Old source-structure and seller-sector wording assertions. |
| `tests/run20-r2-quality.test.mjs` | 2 | Old seller-sector wording assertions; one additional R9 failure now passes. |
| `tests/wave4-icp-remaining.test.mjs` | 9 | Nine case-sensitive Unknown timing wording assertions. |
| `tests/wave4-sector-icp-intelligence-mcp.test.mjs` | 4 | Four selectors omit the current What you sell heading. |

These historical contract, snapshot, source-structure and wording checks remain unresolved. The report does not claim a green full suite. Migrating the remaining pinned contracts and snapshots is separate work; their failing status is preserved in the receipt.

## Limits and remaining verification

- No live account probes were run: the requested test discipline uses offline fixtures. Live-page coverage and endpoint availability still need the planned draft probe.
- GLEIF remains a legal-entity lookup; an LEI by itself never proves a stock listing. The scorer accepts already-held regulated-market evidence from GLEIF/FIRDS, but this change does not add bulk FIRDS ingestion or invent market fields absent from a GLEIF response.
- Funding text without the round's own date remains MISSING. Role titles remain purchase hypotheses until the seller confirms authority.
- Free sources may refuse the honest research client or exceed their individual budgets. Those outcomes remain explicit unavailable statuses, with no browser-client impersonation or paid fallback.

The tracked `dist` build is included in the final delivery. Regenerated `public/llms.txt` and `public/sitemap.xml` are excluded.

## Live fix pass

5 December 2026, following the draft probe of `03280cc`. Five general fixes use invented fixtures and offline requests. Each commit passed `npx tsc --noEmit -p .` followed by its relevant test files, serially.

| Fix | Change and proof | Commit | Gate tests passed |
|---|---|---|---:|
| 1 | P856 property search covers HTTP/HTTPS, www and trailing-slash variants. A refused or nameless homepage resolves through Wikidata and shares its label with SEC, GLEIF and job boards within the same call. `tests/lookup-r10-live01.test.mjs` checks both cases with stalled unrelated sources and listing/industry scoring. | `349cac5` | 10 |
| 2 | Website-tied listed entities outrank thin duplicates; otherwise statement count decides. Exchange claims from every tied candidate retain their entity links; expired listings and unrelated websites are excluded. `tests/lookup-r10-live02.test.mjs` covers selection, aggregation and name-search duplicates. | `fab215d` | 21 |
| 3 | Greenhouse board metadata, Lever/Ashby organization metadata and provider-page metadata establish identity. Greenhouse content=true remains a fallback; unrelated metadata/content still fails. `tests/lookup-r10-live03.test.mjs` covers all three providers and both fallback paths. | `9affe1c` | 35 |
| 4 | Item 5.02 defaults to dated governance worth zero. Filing text must identify a chief executive, president or chief officer role for leadership points; Item 2.02 takes results precedence. Only role labels are printed. `tests/lookup-r10-live04.test.mjs` covers ordinary governance, qualifying roles, mixed items and unreadable filings. | `3447f4f` | 74 |
| 5 | Page, newsroom and feed extraction removes browser warnings, consent subtrees and navigation labels before quoting titles or summaries. Legitimate browser-security and consent-product text remains. `tests/lookup-r10-live05.test.mjs` covers HTML, encoded feed markup and scored trigger output. | `ed840ed` | 64 |

Final combined targeted gate: **20/20 live-fix tests passed**, serially. Final typecheck and `npm run build` passed; rebuilt `dist` is committed in `fa790fb`. The full suite was not rerun; the earlier full-suite counts belong to the initial R10 delivery. No live network probes, deployment or push were performed. Existing changes to `public/llms.txt` and `public/sitemap.xml` were preserved and excluded from commits.
