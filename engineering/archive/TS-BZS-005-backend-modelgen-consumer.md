---
id: TS-BZS-005
type: technical-specification
spec_id: TS-BZS-005
version: 0.1.0
status: Implemented
change_type: enabler
owners: [BZS engineering maintainers]
product_refs: []
source_refs:
  - "Founder authorization, 2026-10-04: implement step 1, relocate the toolkit consumer into biozenses-api and preserve the workspace entry point"
acceptance_refs: []
repositories: [biozenses-workspace, biozenses-api]
implementation_refs:
  - "biozenses-api@4dca29cc72438c387e5b26ad0650282c3ecb98d6"
  - "biozenses-api/scripts/Modelgen.ps1 and backend-owned profile/lock/verifier; local uncommitted source identified by file hashes"
  - "engineering/verification/modelgen/evidence/2026-10-04-backend-consumer/relocation-summary.json"
  - "engineering/archive/modelgen-workspace-consumer/provenance.json"
created: 2026-10-04
last_reviewed: 2026-11-27
---

# TS-BZS-005: Backend-Owned Modelgen Consumer

Local closure on 2026-11-27 commits the backend consumer at the revision above. Statements about uncommitted delivery and pending verification below describe the original 2026-10-04 evidence, retained unchanged. See the [closure record](../verification/foundation-closure.md) for subsequent acceptance and source attribution.

## Scope and authority

The founder authorized relocating the consumer delivered under [TS-BZS-004](../archive/TS-BZS-004-toolkit-modelgen-consumer.md). The API owns the generated C# comparison targets and consumer integration, so its repository will own the operational command, profile, executable lock and offline verifier. Canonical technical intent and cross-repository delivery evidence remain in the workspace. This is an engineering enabler with no new product behavior.

The current consumer passes API/normalized EF parity and 45 structural checks with a local pinned Windows GNU executable. The API and DB initially have clean working trees. The source generator remains in the independent SaaS Toolkit engine; its executable and source fingerprints stay fixed.

## Target architecture

- Backend scripts/Modelgen.ps1 exposes Generate, Check and Verify with Windows PowerShell 5.1 and PowerShell 7 support.
- Backend .config/modelgen/biozenses-ef8.json and toolkit-lock.yaml become canonical consumer inputs.
- Backend tools/modelgen owns resolution, comparison, snapshot and the isolated .NET verification project, with its own pinned Node dependency setup.
- Default DDL is the sibling biozenses-db bootstrap. Explicit -DdlPath is resolved relative to the caller, permitting another checked-out or supplied offline file without requiring sibling repositories.
- Executable and outputs live only in the backend's ignored .cache. Explicit -ExecutablePath still requires the pinned SHA-256.
- Workspace tools/modelgen.ps1 forwards parameters to the backend and directs Verify evidence to a separate workspace evidence bundle. It contains no generation/comparison logic.

The verifier compiles the same baseline/candidate C# files, preserving manual Identity/audit/current-user integration and known DDL/EF differences. It never opens a database. A standalone backend checkout with an explicit SQL file, exact local executable and declared cached dependencies must work without the coordination workspace, DB checkout or toolkit sources.

## Contracts, safety and recovery

Retain the executable version/target/source/asset hashes and profile bytes. CLI success/error/drift codes remain 0/1/2, including propagation through the workspace delegator. Check writes no generated output. Serialize mutating workflows; reject edited/unknown/unowned output and unsafe paths. Preserve original experiment and TS-BZS-004 evidence as historical packets rather than overwriting them for this delivery. Publication remains non-atomic across files; recover into a fresh trusted output directory.

No application C# source, API behavior, SQL, secrets, provider versions, normal Sync-DatabaseModel.ps1 workflow, global Rust installation, toolkit source, remote, release, commit or push changes are included. Binary distribution, PostgreSQL/fresh-scaffold conformance and applying generated files remain separate steps. The isolated tools/modelgen/verify project is a tooling check; application behavior tests continue to belong to Biozenses.Test.

## Technical acceptance criteria

| ID | Required evidence |
|---|---|
| TAC-001 | One backend-owned command/profile/lock/verifier; workspace entry is a thin delegator and legacy active copies retired |
| TAC-002 | Backend and workspace commands succeed with PowerShell 5.1; PowerShell 7 remains compatible; successful Check and drift exit 2 propagate without mutation |
| TAC-003 | Explicit SQL/executable paths with spaces resolve relative to caller; an isolated backend checkout verifies without sibling workspace/DB/toolkit sources |
| TAC-004 | Same executable/profile/source identities; baseline/candidate build with zero warnings/errors; API/EF parity true and all 45 structural checks pass |
| TAC-005 | Product application files and DB stay byte-identical; historical evidence retained; new source-attributed workspace evidence identifies the changed tooling |
| TAC-006 | Locked Node dependency setup, workspace metadata/link validation and whitespace checks pass; guides document backend and compatibility commands, inputs, caches, recovery and prerequisites |

## Verification and rollout

Run targeted full consumer verification from the backend and workspace using the actual pinned executable; exercise Check drift in isolated output and explicit-path invocation. Test a fresh isolated backend checkout using a copied SQL artifact and exact pinned binary. Run npm ci for backend tooling and workspace metadata, npm run validate and independent Git/whitespace checks. Record actual source/file hashes and limits before marking Implemented and archiving the spec.

Rollback restores the original consumer layout from reviewed source history and reverts only the relocation/delegation changes. Keep all historical evidence and unrelated working-tree changes. No generated product adoption or live database action is part of rollback.

## Completion evidence, 2026-10-04

The [delivery summary](../verification/modelgen/evidence/2026-10-04-backend-consumer/README.md) and [source/hash packet](../verification/modelgen/evidence/2026-10-04-backend-consumer/relocation-summary.json) identify the actual backend/delegator/standalone execution and retained original sources.

| Criterion | Fresh result |
|---|---|
| TAC-001 | Backend owns command, profile, lock and verifier; workspace delegates. Ten original authored files archived and verified; nine duplicate active files retired |
| TAC-002 | Backend/delegator Verify passed with Windows PowerShell 5.1; backend Verify passed with PowerShell 7. Eight command trials verify success, drift 2/error 1 propagation and read-only checks |
| TAC-003 | Caller-relative SQL/executable paths with spaces passed. Isolated backend clone verifies without sibling workspace/DB/toolkit checkout; its own locked dependency setup passed |
| TAC-004 | Asset/profile/lock/source identities unchanged; baseline/candidate builds have zero warnings/errors; public API/EF parity true; all 45 structural checks pass |
| TAC-005 | All 67 application/test C# and project files remain byte-identical; DB worktree clean. Original evidence remains unchanged; new workspace bundle records this delivery |
| TAC-006 | Locked npm ci passed for backend, isolated checkout and workspace; metadata/link validation passed. Backend and workspace guides document ownership, parameters, prerequisites, caches and recovery; whitespace checks passed for tracked changes and 52 newly authored files across both repositories |

Delivery is local and uncommitted. This completes operational relocation only; binary distribution, live PostgreSQL/scaffold conformance and applying generated files remain separate steps.
