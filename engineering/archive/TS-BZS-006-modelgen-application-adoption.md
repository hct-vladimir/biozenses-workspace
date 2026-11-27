---
id: TS-BZS-006
type: technical-specification
spec_id: TS-BZS-006
version: 0.1.0
status: Implemented
change_type: enabler
owners: [BZS engineering maintainers]
product_refs: [PE-BZS-002]
source_refs:
  - "Founder authorization, 2026-10-05: adopt toolkit-generated application files; founder will validate existing journeys from the frontend"
acceptance_refs: []
repositories: [biozenses-api, biozenses-workspace]
implementation_refs:
  - "biozenses-api@4dca29cc72438c387e5b26ad0650282c3ecb98d6"
  - "biozenses-api@34e010e696c31fc2c8e21368d1423a41cc480158"
  - "biozenses-api local uncommitted adoption; exact implementation/application hashes in the TS-BZS-006 delivery packet"
  - "engineering/verification/modelgen/evidence/2026-10-05-application-adoption/adoption-summary.json"
created: 2026-10-05
last_reviewed: 2026-11-27
---

# TS-BZS-006: Modelgen Application Adoption

## Summary and source requirements

Adopt the five C# files produced by the backend-owned SaaS Toolkit consumer into the application directories. Preserve the existing account, profile and catalog behavior defined by [PE-BZS-002](../../product/specs/PE-BZS-002-mobile-first-mindfulness-mvp.md) and [TS-BZS-002](TS-BZS-002-b2c-foundation-clean-database-bilingual-catalog.md). This enabler adds no product behavior.

## Local Closure, 2026-11-27

The founder confirmed the frontend journey and PostgreSQL verification steps and authorized local commits. The backend revision above contains the accepted implementation. Closure rechecked all 67 application/project files and 26 backend inputs against the original packet without differences; CheckApplication passes. The [closure record](../verification/foundation-closure.md) distinguishes this human confirmation from independent runtime execution and retains the exact limitations. References to pending/uncommitted delivery below describe the original 2026-10-05 evidence, which remains historical.

## Current-state evidence

Observed on 2026-10-05: [TS-BZS-005](../archive/TS-BZS-005-backend-modelgen-consumer.md) owns offline Generate/Check/Verify in the API; its pinned executable generates three entities, a context and an interface into ignored cache. A file diff shows equivalent public members/mappings with formatting and generated-header differences. Manual Identity, query filters and auditing are separate context partials. Biozenses.Test has SQLite-backed HTTP integration coverage for registration, rollback, login/session, preferences/isolation, localization, Free/Premium access and static files. API application targets are initially clean; unrelated tooling/workspace edits already exist and must survive.

## Target behavior, architecture and contracts

Keep Generate/Check/Verify semantics. Add Plan (prepare cached output and show the exact five target hashes without writing application files), Apply (verify compatibility, guard ownership, back up, apply, build and test), CheckApplication (read-only generated/application consistency, exit 0/2/1), and Rollback with an explicit local adoption ID. The workspace remains a thin delegator.

The application adoption boundary is fixed:

| Generated path | Application target |
|---|---|
| Entities/Practice.cs | Biozenses.Domain/Entities/Practice.cs |
| Entities/PracticeContent.cs | Biozenses.Domain/Entities/PracticeContent.cs |
| Entities/UserProfile.cs | Biozenses.Domain/Entities/UserProfile.cs |
| ApplicationDbContext.cs | Biozenses.Infrastructure/Persistence/Contexts/ApplicationDbContext.cs |
| IApplicationDbContext.cs | Biozenses.Application/Common/Interfaces/IApplicationDbContext.cs |

Versioned adoption baseline hashes authorize the first replacement of the inspected files. Subsequent replacements require the previous application ownership manifest hashes. Reject edited/missing targets, changed candidates, unknown generated paths, input/profile/source identity mismatch, and unsafe paths before writes. Manual partials are never targets. No implicit additions/deletions or force override is provided. A separate reviewed change must expand the boundary.

Store application ownership/provenance in `.config/modelgen/application-manifest.json`; store immutable original bytes and before/after hashes for each changed Apply under ignored `.cache/modelgen/adoption/<id>`. The writer uses the existing consumer workflow lock. A successful no-change Apply preserves ownership and backups. Rollback verifies every current target and backup before restoring original bytes and the previous ownership record; reject later manual edits. Apply runs Release build/full solution tests and automatically attempts guarded rollback on failure. Interrupted operations retain their explicit recovery ID. Writes are sequential, not a filesystem-wide transaction; no concurrent editor safety is claimed.

## Scope, local decision, security and privacy

The current local decision replaces the normal application-regeneration recommendation with guarded offline toolkit adoption for these five files. DDL remains authoritative in biozenses-db; existing `Sync-DatabaseModel.ps1`/EF templates remain available for a separately reviewed PostgreSQL scaffold comparison. Owner: BZS engineering maintainers; review: 2026-10-30. This updates the local coding standard/index and qualifies TS-BZS-002 C-SYNC without pretending its PostgreSQL acceptance gates passed.

No DB connection, SQL/schema change, credentials, frontend source, auth policy, audit logic, provider call, global Rust installation, commit, push, deployment or binary publication. Keep external-FK omission, unique-index representation, index-name and Identity-type differences visible. Baseline parity is not PostgreSQL conformance.

## Technical acceptance criteria

| ID | Boundary and fresh evidence |
|---|---|
| TAC-001 | Exact five application targets match the verified generator bytes; manual partials and all unrelated application C#/project files retain original hashes; DDL hash and DB/frontend Git source/status remain unchanged |
| TAC-002 | Initial/subsequent ownership, complete candidate/input verification, unsafe-path and edited/missing-file rejection; deterministic tests show rejection before mutation |
| TAC-003 | Immutable backup, guarded rollback, repeat no-change application, failure recovery and read-only consistency checks have execution evidence |
| TAC-004 | Before/after full backend tests and post-adoption Release build pass; pre-adoption public API/EF parity and 45 structural checks pass |
| TAC-005 | Backend/workspace PowerShell 5.1 commands work; documentation describes adoption, recovery, limitations and the frontend manual journey gate; npm ci/workspace validation pass |

## Implementation and verification plan

1. TASK-001, API: capture baseline hashes, implement bounded adoption helper and meaningful ownership/recovery tests (TAC-002/003).
2. TASK-002, API/workspace, depends TASK-001: integrate Plan/Apply/CheckApplication/Rollback, preserve delegation and update local regeneration decision/runbooks (TAC-005).
3. TASK-003, API, depends TASK-002: run pre-adoption tests/compatibility, review Plan, Apply actual five files, Release build/full tests; exercise rollback/reapply without unrelated mutations (TAC-001/003/004).
4. TASK-004, workspace, depends TASK-003: capture source/file/test evidence and manual journey checklist; install/validate metadata and check diffs (TAC-005).

## Rollout, rollback, risks and acceptance

Delivery is local source adoption only. Backups permit restoring the exact prior five files without Git reset or touching unrelated edits. Restart the developer API before frontend validation to load the new build. Founder manual gate: anonymous ES/EN catalog and Free content; register/sign-in/session restoration/sign-out; update/reload preferences; existing private/Premium restrictions and error behavior. Record environment/build and results without credentials or personal data. No whole-product acceptance is claimed until this is performed.

Known PostgreSQL/scaffold gaps remain owned by TS-BZS-002. The maintainer reviews adoption boundary/distribution by 2026-10-30. No unresolved architecture choice prevents this bounded local adoption.

## Completion evidence

Fresh local execution on 2026-10-05 is identified by the [delivery packet](../verification/modelgen/evidence/2026-10-05-application-adoption/README.md) and source/file hashes. No commits or pushes are authorized; implementation references identify the uncommitted source state rather than inventing a revision.

| Criterion | Result |
|---|---|
| TAC-001 | Five application files match generated bytes; all 62 other application C#/project files and manual partials retain original hashes. DDL hash and DB/web source/status unchanged |
| TAC-002 | Ten deterministic adoption tests pass, including initial/owned edits, missing targets, candidate/input/profile tampering, unsafe paths/junctions and stale-plan rejection |
| TAC-003 | Actual failed gates automatically restore originals; explicit workspace Rollback restores all 67 original application/project hashes; subsequent Apply succeeds. Interrupted adoption/rollback, tampered backup rejection and repeat UNCHANGED application verified. Eight PowerShell trials preserve bytes/ownership and propagate success/drift/error |
| TAC-004 | Before/after 19 backend tests pass; final Release build has zero warnings/errors. Pre-adoption API/EF parity passes 45 structural checks; post-adoption comparison has all five textual matches and the same 45 checks |
| TAC-005 | Backend Apply/Verify and workspace Plan/CheckApplication/Rollback pass on PowerShell 5.1; workspace Apply passes on PowerShell 7. Locked workspace npm ci, metadata/link validation and whitespace checks pass. Runbooks and local regeneration override updated; frontend journey guide explicitly separates pending founder acceptance |

The restricted runner initially returned a build failure with no C# diagnostics and later prevented VSTest/testhost communication. Both failed applications were guardedly rolled back. Solution gates use one non-reused MSBuild worker; final build/tests passed outside that restriction. Evidence distinguishes these failures from the subsequent successful source state.

Archive record: technically completed 2026-10-05 from fresh executed verification; original source `engineering/specs/TS-BZS-006-modelgen-application-adoption.md`. Local uncommitted delivery only. Founder frontend/manual product acceptance, PostgreSQL conformance/fresh EF scaffold and publication/deployment remain separate unperformed gates.
