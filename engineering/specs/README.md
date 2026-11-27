---
id: BZS-ENGINEERING-SPECS-001
type: engineering-artifact-guide
status: Draft
owner: BZS engineering maintainers
last_reviewed: 2026-11-27
---

# Technical Specs

Cross-repository Technical Specs use stable `TS-BZS-NNN` identifiers and remain here while they are active. Their implementation repositories contain links and local standards, not competing copies.

- [TS-BZS-002: B2C Foundation, Clean Database, And Bilingual Catalog](../archive/TS-BZS-002-b2c-foundation-clean-database-bilingual-catalog.md): Implemented; founder confirmed browser and PostgreSQL verification on 2026-11-27. Player and subscription delivery follow in separate specs.
- [TS-BZS-004: SaaS Toolkit modelgen consumer](../archive/TS-BZS-004-toolkit-modelgen-consumer.md): Implemented for the isolated local workflow; hash-pinned binary, unchanged API/EF baseline and 45 structural checks.
- [TS-BZS-003: Offline Rust Model Generator Pilot](../archive/TS-BZS-003-offline-rust-model-generator-pilot.md): Superseded by TS-BZS-004; original evidence retained and authored sources archived in SaaS Toolkit.

- [TS-BZS-005: Backend-owned modelgen consumer](../archive/TS-BZS-005-backend-modelgen-consumer.md): Implemented; operational command/profile/lock/verifier move to the backend, with a thin workspace delegator and standalone explicit-DDL verification.
- [TS-BZS-006: Modelgen application adoption](../archive/TS-BZS-006-modelgen-application-adoption.md): Implemented and locally committed; founder confirmed the frontend journey gate on 2026-11-27.
