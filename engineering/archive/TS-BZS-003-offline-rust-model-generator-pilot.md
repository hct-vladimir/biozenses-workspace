---
id: TS-BZS-003
type: technical-specification
spec_id: TS-BZS-003
version: 0.1.0
status: Superseded
change_type: enabler
owners: [BZS engineering maintainers]
product_refs: []
source_refs:
  - "Founder request transferred from Medic Hub Portal, 2026-10-01: evaluate and prepare an isolated offline Rust code-generator pilot using biozenses-db"
acceptance_refs: []
repositories: [biozenses-workspace]
implementation_refs: []
created: 2026-10-01
last_reviewed: 2026-10-02
---

# TS-BZS-003: Offline Rust Model Generator Pilot

## Summary And Source Requirements

Evaluate versioned PostgreSQL DDL -> validated ORM-independent intermediate representation (IR) -> C# application entities, context and interface. Rust is the generator language; the backend remains .NET 8. This engineering request authorizes an isolated experiment, not product-model regeneration or a database operation. [TS-BZS-002](TS-BZS-002-b2c-foundation-clean-database-bilingual-catalog.md) remains authoritative for product persistence. Statements about pending verification below describe this pilot's historical source state; the later founder-confirmed closure is recorded in TS-BZS-002.

No new product acceptance criterion or behavior is introduced. The API checkout is a verification oracle and source of custom integration files only; generation consumes the DB bootstrap and a versioned convention profile, never API implementation text. Future behavior generation requires explicit structured contracts in canonical specs; SQL/prose cannot establish authorization, business rules, workflows or ownership policy.

## Current-State Evidence

Inspected 2026-10-01; all three affected Git working trees initially clean.

| Boundary | Observed evidence | Classification |
|---|---|---|
| Workspace | `ae506fc3d462c2b2ff0488ba2929f8c212e33fec`; framework alias/remote/HEAD match lock `4d72269f0edebad501f991b87a19adf041547cd2` | Observed |
| DB | `516b1fbb4ea5b2b0211099c228f3d4a00f5fcf65`; three `tables/tbl_*.sql`, seven Identity tables, 4 ordered source files in `scripts/Build-Schema.ps1` | Observed |
| API | `bc72044bfb0716b0fd32ece0453ba716134ada0e`; EF/tool 8.0.25, Npgsql EF 8.0.11, Identity/audit partials, T4 templates | Observed |
| Scaffold | `scripts/Sync-DatabaseModel.ps1` selects `public`, generates interface from DbSets after T4; templates do not write the interface themselves | Observed statically; fresh execution pending |
| External FK | SQL has `user_profiles.user_id -> identity."AspNetUsers"."Id"`; current context and Identity partial have no corresponding EF relationship | Observed statically; provider scaffold treatment unverified |
| Tests | Existing integration factory opens SQLite in memory; it is not PostgreSQL/scaffold equivalence evidence | Observed |

## Target Behavior And Scope

An engineer supplies the complete fresh-install DDL and the pilot profile. The CLI validates every statement and all relationships including excluded Identity dependencies, then emits only the three public entity classes, `ApplicationDbContext`, `IApplicationDbContext`, IR and ownership manifest beneath an isolated output directory. Identity types, audit assignment and active filters stay in existing custom partials. No database connection is accepted.

In scope: full pertinent DDL syntax inventory, strict semantic validation, deterministic output, readable/JSON diagnostics, non-writing check mode, manifest ownership, isolated .NET compilation and EF metadata comparison. Excluded: seeds/DML, migrations, live scaffold, PostgreSQL execution, product writes, full PostgreSQL grammar support, performance claims, authorization/behavior generation, Medic Hub edits and agentic integration.

## Architecture And Data Flow

```text
Build-Schema.ps1 deterministic bootstrap (read-only drift verification)
  -> sqlparser 0.61.0 PostgreSQL AST
  -> allowlisted lowering + relational validation -> versioned IR
  -> versioned Biozenses convention profile -> direct Rust C# emitter
  -> isolated compilation with existing custom partials -> EF/API parity oracle
```

The direct emitter is an experimental route, not the final portfolio architecture decision. The .NET design-time/T4 adapter remains a later comparative experiment. `sqlparser` is selected for the first executable trial; its syntax acceptance is not PostgreSQL semantic validity. `pg_query` remains a candidate requiring its native build/toolchain and a real corpus trial. Neither parser is implemented using regex.

## Contract Changes

### Database, API, Frontend, Events And Providers

No product contract changes. DDL and normal scaffold remain untouched. No EF migrations, connection strings, paid calls, runtime Rust service or deployment is introduced.

### C-IR: Intermediate Representation

Version 1 contains sorted schema-qualified tables with ordered columns, nullability, normalized store type, length, scalar defaults and generation strategy; ordered named PK/unique keys, named FKs with ordered columns/targets/delete/update actions; named indexes with uniqueness and ordered columns; table comments and statement counts. Quoted identifiers retain case; unquoted identifiers fold lowercase. Included and excluded schemas remain distinguishable. Every FK resolves against the complete input, with matching key cardinality/types and a PK/unique target. Duplicate/unknown objects and unsupported forms are errors.

Only observed types (`integer`, `smallint`, `boolean`, `text`, bounded `varchar`, `timestamptz`, Identity `serial`) and observed constructs are initially allowed. CREATE SCHEMA, CREATE TABLE, plain CREATE [UNIQUE] INDEX, COMMENT ON TABLE are covered. Unsupported ALTER, CHECK, views, triggers, functions, expressions, partial indexes, identity options and other relevant modifiers fail before output. Future grammar extensions require tests and an IR version/profile decision when semantics change.

### C-PROFILE: C# Compatibility

Versioned configuration supplies explicit table/entity/DbSet names and public relationship navigation names. Naming overrides are technical conventions, not product facts. Property names derive from validated snake_case identifiers. Nullable references/value types, lengths, boolean defaults, identity-always keys and the internal FK match the checked-in application API. Unique constraints map to the current EF unique-index shape for parity; IR retains their SQL constraint origin separately.

Identity tables are dependency-only: no application entities/DbSets emitted. External FK is retained/validated in IR and reported as a visible `EXTERNAL_FK` diagnostic; the baseline-compatible emitter omits its EF relationship. This preserves the current application shape but prevents any claim of complete DDL/EF equivalence. Adding that EF mapping requires a separate reviewed product-model change. Custom Identity/audit/active behavior is compiled into the experiment from existing separate files, never inferred from column names. Executable inspection additionally shows four public index-name differences caused by the naming plugin and twelve Identity identifier columns represented as `text` in EF versus `varchar(450)` in DDL; the report preserves these as baseline gaps rather than fixing product code.

### C-CLI: Diagnostics And Output Ownership

CLI uses explicit input/profile/output paths; `--check` compares expected outputs and manifest without writing. Failures use stable diagnostic codes with source path, optional statement index and message; JSON diagnostics are selected with `--json`. Exit 0 means success, 1 invalid input/unsafe output/IO, 2 output drift. No current timestamp, host path or nondeterministic ordering enters generated bytes.

Manifest version 1 records generator/profile/input identities and per-file SHA-256. Writes refuse existing unowned targets and any edited/missing owned file. Removed outputs are reported and removed only when their old manifest hashes still match. All ownership/path checks precede mutations. Paths cannot escape the output root or traverse symlinks/junctions. No automatic writes into implementation repos. Crash-atomic publication/concurrent writers are outside this exploratory release; serialize invocations and regenerate a fresh isolated folder after an interrupted write.

## Security, Privacy And Data Scope

No credentials, user records or database sessions. Only versioned schema and technical conventions enter generation. Output cannot authorize access or assign audit actors. Current single-tenant/private-user/global-catalog behavior belongs to TS-BZS-002 and custom application code. Unsupported SQL and invalid/path-traversing manifests fail closed; output path ownership protects manual files. The manifest is a trusted local ownership record, not a cryptographically authenticated artifact; untrusted output directories must not be adopted. Ordinary output excludes Identity C# classes.

## Failure And Recovery

| Failure | Behavior | Recovery |
|---|---|---|
| SQL parse/lowering or relational error | Diagnostic; no outputs written | Correct input or extend supported subset with evidence |
| Missing profile convention / unsupported shape | Diagnostic; no fallback guessing | Review/version profile |
| Edited/manual output or unsafe path | Refuse entire plan before writes | Review edits; use a fresh isolated directory |
| Drift in check mode | Exit 2; no writes | Review expected change, then explicit normal invocation |
| Interrupted write | Non-atomic experimental limitation | Keep old artifacts for review; generate a fresh directory |

## Technical Acceptance Criteria

| ID | Given/when | Expected result and evidence |
|---|---|---|
| TAC-001 | Given the exact current bootstrap, when parsed/lowered | All 10 tables, columns, keys, FKs, indexes, schema/comment statements accounted; 3 emitted application tables and 7 dependency-only tables; input hash and inventory recorded |
| TAC-002 | Given invalid/unsupported pertinent SQL, when generation runs | Nonzero readable/JSON diagnostic; no partial output; negative tests include missing targets, duplicate objects, incompatible types, unsupported modifiers and expressions |
| TAC-003 | Given pinned versions and unchanged inputs, when generated twice/check run | Byte-identical artifacts/manifest and exit 0 check; mutation yields exit 2 without writes |
| TAC-004 | Given manual/edited files and stale generated files, when write runs | Protect manual/edited files; remove only hash-verified stale files; reject traversal/reparse paths; filesystem tests |
| TAC-005 | Given isolated emitted C# plus existing custom partials, when compiled/model compared offline | Same public entities/navigation types/nullability, context constructor/DbSets/interface and normalized EF model including provider types, defaults, value generation, key/index/FK names/actions, filters and Identity metadata; textual comparison reported separately |
| TAC-006 | Given the actual DDL and current baseline, when gap report runs | Explicit external Identity FK and SQL-unique-constraint versus EF-index distinction; no false complete schema/scaffold parity claim |
| TAC-007 | Given validation results, when handoff prepared | Reproducible commands, source identities, limitations and Medic Hub portability checklist; no unmeasured token-saving claim |

## Implementation Plan

| Task | Location / deliverable | Contract | Depends on | Satisfies | Verification |
|---|---|---|---|---|---|
| TASK-001 | `engineering/experiments/rust-model-generator`: pinned Rust CLI, profile, IR | C-IR/C-PROFILE | None | TAC-001/002 | Real bootstrap and adversarial corpus |
| TASK-002 | CLI emitter/output planner and filesystem tests | C-CLI/C-PROFILE | TASK-001 | TAC-003/004 | Repeated generation/check and ownership tests |
| TASK-003 | Isolated .NET verification harness; baseline/model/API/text reports | C-PROFILE | TASK-002 | TAC-005/006 | Build/model comparison without opening connections |
| TASK-004 | Evidence/runbook/checklist, workspace index and validator exclusions for disposable cache/pilot outputs | All | TASK-003 | TAC-007 | `npm ci`, `npm run validate`, diff checks |

## Verification Plan

Rust: pinned toolchain, Cargo.lock, `cargo test --locked`, real bootstrap generation twice and `--check`. .NET: isolated `net8.0` harness pinned to EF 8.0.25/Npgsql 8.0.11, compare current and candidate compiled APIs and full normalized metadata without connections. Build-Schema drift check must not leave DB changes. Workspace: `npm ci`, `npm run validate`, `git diff --check`, independent repo status.

No current test authorizes SQLite connections or PostgreSQL operations in this chat; EF model inspection can construct provider options without opening a connection. PostgreSQL conformance and normal scaffold trials require specific later authorization.

## Rollout And Rollback

Experimental outputs remain workspace-owned and isolated. No deployment or normal workflow replacement. Reversal removes only the reviewed pilot artifacts; API/DB repositories require no rollback. Adoption into the normal sync path requires full criteria, reviewed generated diff and separately authorized PostgreSQL/scaffold parity trial.

## Risks, Decisions And Open Questions

| ID | Type | Description | Owner / checkpoint |
|---|---|---|---|
| TD-001 | Experimental decision | Direct Rust emitter first; final direct/hybrid architecture remains open until compatibility results | BZS engineering / pilot review |
| TD-002 | Risk | Syntax parser accepts some PostgreSQL-invalid SQL; strict IR checks are bounded and not server conformance | BZS engineering / before adoption |
| TD-003 | Pending | Fresh provider scaffold handling of external Identity FK remains unverified; TS-BZS-002 evidence is not completed here | BZS engineering / authorized DB trial |
| TD-004 | Pending | Token/time savings require paired agent-task measurements including failures/review work | Founder / later agentic trial |
| TD-005 | Risk | Current .NET 8 profile review date has elapsed; preserve approved stack and migration scope, do not claim target-profile conformance | BZS engineering / existing 2026-10-30 checkpoint |

## Completion Evidence

Fresh local execution on 2026-10-01 is recorded in the [experiment runbook](../experiments/rust-model-generator/README.md), [source packet](../experiments/rust-model-generator/evidence/source-state.json) and [comparison report](../experiments/rust-model-generator/evidence/comparison.json). At that pilot execution this spec remained In Delivery; no implementing commit/reference or portfolio adoption was claimed. The 2026-10-02 supersession below records the subsequent extraction.

| Claim/TAC | Source/environment/method | Result and limitations |
|---|---|---|
| TAC-001 | DB `516b1fb`; actual bootstrap, Rust AST/IR inventory; Windows Rust 1.90.0 | Pass: 27 statements, 10 tables, 71 columns, 13 PK/unique keys, 8 FKs, 9 explicit indexes. Modular reconstruction matches bootstrap bytes without a write. |
| TAC-002/003/004 | Generator/fixture digests in source packet; `cargo test --locked --offline`, real CLI repeat/check/unsupported-JSON trial | Pass: 10 tests including junction rejection; byte-identical output; unsupported SQL creates no output; manual edits, stale files and invalid ownership paths covered. Non-atomic/concurrent publication remains excluded. |
| TAC-005 | SDK 8.0.425, net8.0, EF 8.0.25/Npgsql 8.0.11/naming 8.0.3; two isolated builds and normalized metadata/reflection comparison | Pass for existing baseline: 0 warnings/errors, identical public API and normalized model; 45 public structural checks. Five C# artifacts differ textually. No DB connection or application integration test. |
| TAC-006 | IR versus compiled metadata independently of baseline equality | Pass: external FK, unique-key representation, FK update-action, four public index-name and twelve excluded Identity type differences reported. DDL/EF exact equivalence and fresh normal-scaffold parity are not claimed. |
| TAC-007 | Runbook and Medic Hub checklist; `npm ci`, `npm run validate`, tracked/untracked whitespace checks | Pass: workspace validation covers 32 Markdown files / 17 identified artifacts; no product source changes or token-saving claim. |

The initial NuGet restore attempted its network vulnerability audit and failed on an inaccessible service. Locked offline harness restore/build subsequently passed with audit disabled only for that command; dependency security acceptance is unverified. The first workspace validation encountered upstream package README links inside the ignored Rust cache; the validator now excludes `.cache` and explicit pilot build/output directories while continuing to validate authored pilot documentation and evidence links. Product implementation repositories remain clean; TS-BZS-002 remains unchanged and active.

## Governing Sources

[Technical specification standard](../../.saas/framework/standards/technical/TECHNICAL_SPEC_STANDARDS.md), [evidence standard](../../.saas/framework/standards/quality/VERIFICATION_AND_EVIDENCE_STANDARD.md), [DB standards](../../biozenses-db/docs/DATABASE_STANDARDS.md), [API standards](../../biozenses-api/docs/CODING_STANDARDS.md).

## Supersession, 2026-10-02

Superseded by [TS-BZS-004](TS-BZS-004-toolkit-modelgen-consumer.md), which consumes the extracted SaaS Toolkit engine. The original pilot's 17 authored files were preserved in a verified SHA-256 archive in the SaaS Toolkit workspace before retiring its active sources. Original [evidence](../experiments/rust-model-generator/evidence/source-state.json) remains attributable to this pilot. This supersession does not close TS-BZS-002's PostgreSQL/scaffold gates.
