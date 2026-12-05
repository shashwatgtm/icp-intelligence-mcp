# ICP Intelligence MCP — R11

5 December 2026. Worktree `icp-r11-codex`, branch `codex/icp-r11-20261205`, starting commit `cbc9d62`.

All four implementation fixes are committed separately. The final serial gate passed **69 tests in 19 selected files**, including **23 new R11 tests**. `npx tsc --noEmit -p .`, `npm run build` and `npm run check:current-dist` passed. The full suite was not run.

## Fixes and proof

| Fix | Implementation | Offline proof | Commit |
|---|---|---|---|
| 1. Shared evidence gate | `src/evidence-gate.ts` defines claim kinds and accepted fact kinds. Scoring checks the cited fact against that contract; missing evidence contributes zero with a claim-specific reason. Headline coverage prints N of M criteria verified, suppresses totals below half of critical/important criteria, and keeps unknown weight in the denominator. Trigger checks combine event wording, date and seller relevance. Compliance notices are zero for unrelated sellers and excluded from the leading engagement trigger. Seller windows flow through asynchronous lookup collection and scoring; role hypotheses and first contact use the shared seller-buyer mapping. Lookalikes require buyer-side and industry agreement, exclude industry vendors and consumer mismatches, print their shared facts, and mark outside-region candidates after local peers. | `tests/lookup-r11-gate.test.mjs`: 10 tests, including country/product separation, B2B/consumer separation, 1-of-4 suppression, late filing zero, four-month-old funding inside six months, industry vendors, ordered outside-region peers, dental-customer role isolation, dated hiring counts and a rendered scoring response. Relevant R10 pricing, stage, event, initiative and role files also pass. | `b153d48` |
| 2. Register identity across domains | Wikidata checks labels, aliases and P1448/P1449 names against country or the same brand on another domain ending. Wikipedia adds title search and tied infobox matching. GLEIF fulltext matching includes former/other legal names and country. Alternate domains print `domain on record differs: ...`. SEC name matching requires country agreement or a website tie. Source reconciliation retains one status per source. | `tests/lookup-r11-identity.test.mjs`: 5 tests covering Wikidata labels/aliases, Wikipedia title search, GLEIF former names, alternate domain endings and rejection of same-named records in another country. R10 registry, listing and refused-homepage checks pass. | `64b4f20` |
| 3. Ownership before scoring | Lookup reads Wikidata P127/P749/P1366, GLEIF direct/ultimate parent records and relationship dates, SEC takeover/delisting forms, and homepage title/footer parent wording. Ownership appears before the scoring section, with parent/date when supported and citations. Owned units receive no independent stage/funding points. A child's exchange fact cannot establish the parent's listing; verified parent exchange evidence is used instead. The plan qualifies the unit inside its parent. | `tests/lookup-r11-ownership.test.mjs`: 4 tests covering dated P127 acquisition, parent listing and first-position output, GLEIF ultimate parent, homepage footer, unchanged independent accounts and uncertain SEC transactions. | `3918721` |
| 4. Second job-board tie | Metadata or posting names require a matching posting country, domain or company careers link. Same-name boards without that corroboration are rejected with an explicit reason. Direct domain/company-link ties still support remote or international postings. | `tests/lookup-r11-boards.test.mjs`: 4 tests covering wrong/missing country, two same-named boards in different countries, retained matching country and direct-domain corroboration. R10 provider and metadata fallback tests pass with the second tie represented in their fixtures. | `7283ef8` |

## Validation and fixture changes

The final receipt is `R11-TEST-RECEIPT.json`. It contains each selected file, exit status and assertion counts. Tests ran one file at a time with the existing offline harness; unstubbed HTTP and DNS requests fail locally. New fixtures use invented company names, domains and wording, with hand-written expectations. No real person names were added to fixtures.

R10 fixtures were updated where R11 intentionally changes the contract: unknown criteria now contribute 0 rather than an undefined point value; hiring proof comes from dated job postings; SEC name-only fixtures include a country; Wikipedia entity linkage includes the actual sitelink title; named job boards include a domain or posting country. GLEIF fixtures distinguish search requests from parent-relationship requests. Existing evidence/date assertions remain checked; no snapshots were regenerated from output.

The outer lookup budget remains 7.5 seconds and nested requests inherit it. Existing budget/client-header tests were included. All outbound HTTP continues through the existing honest `HelixGTMResearch/1.0 (+https://gtmhelix.com/bot)` client. No keys, paid sources, browser impersonation, tool-list changes or input-schema changes were introduced.

## Limits and work not claimed

- No live probes were run. Availability and the shape of current live pages still need the planned draft probe. The final test count is not a full-suite result; historical tests outside the selected files were not evaluated this round.
- A takeover offer, merger proxy, Form 25 or Form 15 alone does not prove a completed acquisition or identify its parent. Such records say **ownership review required**, name no invented acquirer and suppress independent stage points until ownership is qualified.
- Missing ownership dates remain “date not found.” Automatic parent exchange retrieval currently uses the parent's Wikidata P414 claims. A GLEIF, SEC or homepage parent without verified parent exchange evidence gets no listing points; the child's listing is never substituted. No bulk FIRDS ingestion was added.
- Thin, ambiguous or unfamiliar buyer/industry wording may produce fewer lookalikes or no role evidence. The gate does not fill gaps from employee counts, country, listing, a shared job board or other background facts. Seller role titles remain purchase hypotheses rather than confirmed authority.
- Time scope recognizes numeric rolling days/weeks/months/years, this year, since a named month, and in a stated year. Region expansion and role vocabulary remain finite and conservative. Missing facts and timed-out sources stay explicit rather than inferred.

## Delivery

The rebuilt tracked `dist` and generated `src/build-profile.ts` accompany this report in the final build commit. `public/llms.txt` and `public/sitemap.xml` were regenerated by the build and deliberately left uncommitted. No installation, deployment, push, PR or merge was performed. The excluded redteam directory was not accessed.

## Live fix pass

Completed against `02e96a4`, using invented fixtures only. These changes supersede the earlier exact-name, buyer-side and outside-region rules above.

| Fix | Change and proof | Commit |
|---|---|---|
| 1. Missing identity facts | SEC, Wikidata and GLEIF accept exact normalized business names when country or recorded website is missing, label the tie, and reject actual conflicts, including facts arriving later in the call. `lookup-r11-live01.test.mjs`: 6 tests; its serial gate passed 15 tests. | `8f57e7b` |
| 2. Posting locations | All four board providers read posting locations and country codes. Shared country/city vocabulary and same-call register facts establish the second tie, including headquarters and late-arriving records. `lookup-r11-live02.test.mjs`: 7 tests; gate passed 23. | `1924963` |
| 3. Infobox ownership | Wikipedia parent, owner and successor fields provide corporate ownership, year and article citation. Percentage shareholder lists and historical owners are excluded. Exact-name Wikidata fallback reads ownership even without a domain tie; infobox ownership is checked even when a listing exists. `lookup-r11-live03.test.mjs`: 6 tests; gate passed 20. | `5953893` |
| 4. Regional company peers | Discovery requires company-class ancestry, an official website, shared industry membership and the asked country through P17 or headquarters. Unknown buyer side is labelled and allowed; vendor/consumer conflicts are rejected. Cached candidates use the same gate. City vocabulary now covers every expanded region. `lookup-r11-live04.test.mjs`: 7 tests; final serial gate passed 40. | `1680dee` |

Across the four gates, **67 distinct tests in 13 selected files passed**, including **26 new tests**. Each gate ran `npx tsc --noEmit -p .` before serial test files. The receipt is `R11-LIVE-TEST-RECEIPT.json`. Two older identity fixtures gained explicit company instances; the earlier outside-region expectation now asserts exclusion. Existing timing and honest-client assertions still pass.

`npm run build` passed; rebuilt `dist` and the build profile are committed in `bcdd27d`. After normalizing Windows source line endings, `npm run check:current-dist` verified all **188 tracked dist files** against a fresh build. Generated public files remain uncommitted. No full suite, live probes, deployment, push, PR or merge was run. No tool or input schema changed. Live-page effectiveness remains for the planned draft probe; unsupported industry classes and unverified regions still return fewer candidates rather than inferred peers.

- Exact-name amendment: typed and same-call countries/regions, headquarters and country domains now constrain every SEC, Wikidata and GLEIF tie, including identifiers. Duplicate hits require corroboration and invalidate dependent provisional facts and cached matches; unresolved identities cannot use guessed domains. Conservatively, every single-word name requires a second tie; only a unique distinctive multi-word name stands alone.
- Validation: 65 selected tests across 9 files passed, including 24 new offline fixtures; TypeScript and `npm run build` passed. The unchanged timing file needed an isolated run with its own process at AboveNormal priority after load-related deadline failures (recorded in `R11-LIVE-TEST-RECEIPT.json`). Rebuilt `dist` is included in this single amendment commit; no full suite, deployment or push.


## Live fix pass 3

Completed against `4fe072a`, with invented offline fixtures only.

- **Tool budget (`bbb7fb3`):** shared deadline cancellation now aborts outstanding requests and prevents follow-up requests after expiry. Independent discovery runs concurrently, repeated requests share in-flight results, Wikipedia infoboxes are reused within a call, and SEC ticker catalogues are fetched at most once per process. Optional ownership, ambiguity and extra-candidate work is explicitly skipped below one second remaining. Indexed country normalization removes a nested scan that could block deadline timers on large boards. Timed-out sources remain unavailable. The new budget and ticker files prove a tool returns within eight seconds when every source delays twenty seconds, cancellation stops pending requests, optional work is skipped, 2,000 unknown locations stay fast, and concurrent/subsequent calls reuse one ticker fetch.
- **Direct identity ties (`8daa12c`):** recorded websites, legal names on the company's own site, and tied identifiers take precedence over name/country candidates. SEC and GLEIF recheck identifiers arriving during concurrent discovery. Final reconciliation retains independently confirmed records when provisional name ties are rejected. The 15 new direct-tie tests cover shared names, two UK dot-com domains, CIK/ticker/LEI links, legal footer evidence, concurrent discovery and country contradictions; the prior 24 identity-amendment tests still pass.

Validation: `npx tsc --noEmit -p .` and **81 tests across 11 selected files** passed serially, including **20 new tests**. `npm run build` passed; this report's build commit includes tracked `dist` and `src/build-profile.ts`. Evidence: `R11-LIVE3-TEST-RECEIPT.json`. The generated `public/llms.txt` and `public/sitemap.xml` remain uncommitted. No full suite, live probes, deploy, push, PR, merge, tool or schema change.

Limits: live-host latency and source availability still require the planned draft probe. The once-per-process ticker promise also retains a failed catalogue attempt until process restart; a tied CIK can still resolve submissions directly. Missing optional evidence is reported rather than inferred. No requested fix remains unimplemented.
