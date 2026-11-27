---
id: BZS-MODELGEN-BACKEND-RELOCATION-EVIDENCE
type: verification-evidence
status: Verified
last_reviewed: 2026-10-04
---

# Backend Consumer Relocation Evidence

Delivery evidence for [TS-BZS-005](../../../../archive/TS-BZS-005-backend-modelgen-consumer.md). [The summary](relocation-summary.json) identifies the actual authored tooling, unchanged application sources, inputs, shell compatibility, command trials and archive. Source remains uncommitted; Git base plus file digests describe the delivered state.

## Actual results

- Backend direct Verify with Windows PowerShell 5.1 passed baseline/candidate compilation with zero warnings/errors, public API/normalized EF parity and all 45 structural checks.
- Workspace delegator Verify with PowerShell 5.1 passed the same checks and published the [coordinated source packet](source-state.json).
- Backend Verify with PowerShell 7 passed the same checks; [source packet](powershell7-source-state.json).
- An isolated local clone with a directory and SQL filename containing spaces passed Verify with explicit relative -DdlPath, its own locked Node dependencies, exact local asset and no sibling workspace/DB/toolkit source; [source packet](standalone-source-state.json).
- Eight command trials passed: both entries generated using relative SQL/executable paths with spaces, both returned Check success 0 and drift 2, missing SQL returned error 1, and a tampered asset was refused. Output hashes remained unchanged after Check/failure trials.
- 67 application/test C# and project files remained byte-identical. DB worktree remained clean; SQL hash and generator/profile/asset identities stayed fixed. No normal Sync command, connection, generated application adoption, global Rust setup or Git commit/push occurred.
- npm ci passed for backend tooling, isolated tooling and workspace; workspace metadata/link validation passed. Final lifecycle/link and whitespace checks passed across both Git boundaries and 52 newly authored files.

## Preservation and limits

The ten-file [source archive](../../../../archive/modelgen-workspace-consumer/README.md) was read back and verified before retiring nine duplicate operational files. The workspace command remains a thin delegator. Original pilot and TS-BZS-004 evidence remain in their original directories and retain their original identities.

Current baseline parity is not PostgreSQL/fresh-scaffold conformance. Known external-FK, unique-index, index-name and Identity-type gaps remain visible in [comparison.json](comparison.json). Publication is serialized and non-atomic across files; the backend cache/runbook define recovery. Binary distribution is outside this step. NuGet auditing was disabled only for these offline harness restores.
