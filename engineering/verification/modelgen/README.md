---
id: BZS-TOOLKIT-MODELGEN-CONSUMER
type: guide
status: Draft
last_reviewed: 2026-10-05
---

# Coordinated Modelgen Verification

The backend now owns the [command](../../../biozenses-api/scripts/Modelgen.ps1), [configuration](../../../biozenses-api/.config/modelgen/README.md), [lock](../../../biozenses-api/toolkit-lock.yaml) and [offline verifier](../../../biozenses-api/tools/modelgen/README.md). Technical intent is [TS-BZS-005](../../archive/TS-BZS-005-backend-modelgen-consumer.md). The active generator remains toolkit-owned; consumers run the verified binary without Rust.

The original workspace entry remains available as a thin delegator:

```powershell
powershell.exe -NoProfile -File tools/modelgen.ps1 -Mode Generate
powershell.exe -NoProfile -File tools/modelgen.ps1 -Mode Check
powershell.exe -NoProfile -File tools/modelgen.ps1 -Mode Verify
```

It forwards -DdlPath, -ExecutablePath and -AdoptionId; it contains no generation/comparison logic. Outputs are under biozenses-api/.cache/modelgen/current. The [relocation source packet](evidence/2026-10-04-backend-consumer/source-state.json) and [comparison](evidence/2026-10-04-backend-consumer/comparison.json) are historical. Backend and delegator Verify now default to the backend ignored evidence cache, preserving those old packets; backend -EvidenceDirectory can publish a selected new bundle. Both entries preserve success/error/drift exit codes 0/1/2.

The backend has its own locked Node tooling dependency setup, pinned SDK/NuGet harness and verified local executable. Existing audit/Identity integration stays read-only. The workflow constructs provider metadata without a database connection and preserves the known DDL/EF gaps. Publication remains serialized and non-atomic; use the backend runbook for failure/recovery instructions.

Historical [TS-BZS-004 source packet](evidence/source-state.json), [comparison](evidence/comparison.json) and original model snapshots remain attributed to their earlier source/layout. They are not overwritten by this relocation. See the original [technical spec](../../archive/TS-BZS-004-toolkit-modelgen-consumer.md) and [retired pilot](../../experiments/rust-model-generator/README.md) for provenance.

[TS-BZS-006](../../archive/TS-BZS-006-modelgen-application-adoption.md) adds Plan/Apply/CheckApplication/Rollback through the same thin delegator. Plan/Apply adopt exactly five model files with ownership, original-byte backups and Release build/full backend tests; Generate/Check/Verify retain their cached-output scope. The separate [application adoption evidence](evidence/2026-10-05-application-adoption/README.md) identifies the historical source and checked results. The founder confirmed the [frontend journey check](manual-application-validation.md) and remaining PostgreSQL verification step on 2026-11-27; the [closure record](../foundation-closure.md) attributes that confirmation and its evidence limits. Offline tooling alone does not prove PostgreSQL conformance.
