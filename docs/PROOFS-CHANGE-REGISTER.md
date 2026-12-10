# Public evidence change register

Baseline website commit `c50a53468673d6c43faa5578eabb6de83fd80fd0`. Audit performed against the public page, the redacted source reports and hosted GitHub Actions run 48543094556.

| Claim or presentation | Previous | Replacement | Evidence and status |
| --- | --- | --- | --- |
| Proofs headline and order | Controlled Proofs & Public Submissions, engineering first | Evidence of Execution, Control and Operational Impact, with execution, resilience, impact and engineering sections | Confirmed against page structure |
| Companion hero | Latest verified main build, short hash and date | Link to outcome evidence. Build provenance is on a linked evidence page | Verified structural change |
| Main build | `040ce16249ecb8518d3f6db4ab2ecf62de47085f`, run 41724213064, 4 November 2026 | `e3fa99680785889f3d1aa90b15e8ff4add91d450`, run 48543094556, 10 December 2026 Sydney time | Successful push run on main. All five jobs passed |
| Unit suite | 1,036 tests and 111 files | 1,382 tests and 143 files | Verification job 149140022144, direct summary |
| Firestore integration | 79 tests and 4 files, November baseline | Passing hosted Firestore suite with 7 configured test files. Full per-test count withheld | Job 149140021555 confirms the Firestore integration stage and PASS. Seven files are explicitly selected by `test:emulator` at the pinned commit. The retained logs do not contain the full suite summary. Later storage diagnostics cover a subset and are excluded |
| Verification gates | 4 jobs, emulator retry noted | 5 jobs, including activation continuity. Architecture, type checks and package boundaries recorded in linked provenance | Workflow job list and step conclusions. Emulator retry skipped on the successful attempt |
| Enterprise qualification | No consolidated count | Completed named proofs and hosted gates shown in their own scopes. No EQP programme total | No completed, approved qualification manifest established in this audit |
| Data centre execution | Combined figure for controlled executions, receipts and verified outcomes | 1,157 authorised effective executions, 1,157 durable receipts, 0 duplicate effects and 0 unresolved executions | Detailed report 04 and companion 05 describe the same run |
| Rogue Fleet | Metrics in a dense report card | 10,000 simulated agents, 100,000 commands, 0 unauthorised and 0 duplicate effective executions, 3 recovered mid-transaction crashes | Report 02, executive conclusion and crash recovery. Reproduction is excluded from the main counts |
| Separate-route denial | Embedded among documents | 9 routes, 100,000 attempts, 90,000 denials, 10,000 authorised effects, 0 unauthorised and duplicate effects | Report 06; hosted job 149140022102 corroborates the result and checked 10,000 receipts |
| Quantum simulation | Report card with inline results | 40/40 normal cases, 0 effects across 32 withdrawals, 8 permitted once, 40 completed replays without connector calls, 1 separate deliberate bypass detected | Report 01. Controlled software simulation |
| Infrastructure assessment | Count and workload in prose | 5,000 assessed, 4,323 verified, 86.46%, 420,000 rows and 84 days | Reports 04 and 05. Rate calculated from the verified and assessed counts |
| Financial and emissions impact | A$616.6K summary and 1,336.1 t on companion page | A$616,678 and 1,336.1 t CO₂-e modelled exposure on the proof page | Reports 04 and 05. Rounded from A$616,678.14 and 1,336.136 t. The model uses A$0.30/kWh and 0.65 kg CO₂-e/kWh |
| Mobility fleet | Slash-separated metrics | Individual 1,000-service and 5,000-service results with Urbyte and KƎƎLO™ roles stated | Report 03. Appendix 07 is supporting documentation |
| Historical evidence and submissions | Mixed with completed proof cards | Supporting documents under Engineering Verification | All 13 original public PDFs retained and validated against their registered SHA-256 values. GitHub Actions provenance access is labelled |
| Visual design | Watermark behind main content, dense prose and repeated headings | Existing dark blue palette, existing KƎƎLO™ icon, responsive metric grid, skip link, focus rings and descriptive evidence links | Responsive browser and keyboard checks |

## Updating evidence

Review the completed source report or successful hosted run for the pinned main commit. Update `published-evidence.json`, the dated hosted log extract where applicable, and this register in a pull request. For new PDF evidence, record the reviewed artifact’s checksum in the evidence register and update the validator’s expected register size. Run `node scripts/publish-evidence.mjs --write` to regenerate the static figures, then run `node scripts/publish-evidence.mjs` to check them. The Vercel build validates the checked-in output, PDF integrity, arithmetic and local destinations. New claims require a review of the source before the repository update. The build never imports new development activity.
