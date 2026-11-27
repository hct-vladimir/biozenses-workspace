---
id: BZS-TOOLKIT-MODELGEN-CONFIG
type: guide
status: Draft
last_reviewed: 2026-10-05
---

# Modelgen Configuration Ownership

The operational profile moved to [biozenses-api/.config/modelgen/biozenses-ef8.json](../../../biozenses-api/.config/modelgen/biozenses-ef8.json). The backend also owns its [executable lock](../../../biozenses-api/toolkit-lock.yaml), command and verifier. This workspace owns canonical technical intent and cross-repository evidence; it does not maintain a duplicate active profile.

See [TS-BZS-005](../../archive/TS-BZS-005-backend-modelgen-consumer.md) and the [backend runbook](../../../biozenses-api/tools/modelgen/README.md). Original [TS-BZS-004](../../archive/TS-BZS-004-toolkit-modelgen-consumer.md) evidence remains historical and retains its original paths/source hashes.

[TS-BZS-006](../../archive/TS-BZS-006-modelgen-application-adoption.md) selects guarded offline adoption for five application files. Its baseline/ownership records live with the profile in the backend; workspace tools only delegate commands. Manual Identity/audit/filter code stays outside generator ownership and SQL stays database-owned.
