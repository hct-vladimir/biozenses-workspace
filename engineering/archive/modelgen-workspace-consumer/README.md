---
id: BZS-MODELGEN-WORKSPACE-LAYOUT-ARCHIVE
type: historical-source-archive
status: Archived
last_reviewed: 2026-10-04
---

# Pre-Relocation Consumer Layout

[original-consumer-layout.zip](original-consumer-layout.zip) preserves the ten authored operational files before the backend ownership move. [provenance.json](provenance.json) records their SHA-256 digests, archive identity and original Git base. The tooling was uncommitted; individual digests identify it, not the base commit alone.

Every entry was read back and verified against the preserved original bytes. The ZIP was checked again before retiring nine duplicate active source/configuration files. The workspace command was retained as a thin delegator. SDK/binary caches and historical evidence are excluded from this source archive; earlier evidence remains in its original workspace directory.

Current source belongs to biozenses-api and is described in the [backend runbook](../../../biozenses-api/tools/modelgen/README.md). See [TS-BZS-005](../../archive/TS-BZS-005-backend-modelgen-consumer.md). To inspect or roll back, verify the archive hash and every entry, extract into a fresh directory and review the affected consumer paths. No application or database action is authorized by recovering this archive.
