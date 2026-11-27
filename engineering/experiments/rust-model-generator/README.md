---
id: BZS-RUST-MODEL-PILOT-001
type: engineering-experiment
status: Superseded
owner: BZS engineering maintainers
last_reviewed: 2026-10-02
---

# Retired Offline Rust Model Generator Pilot

The pilot is superseded by the [SaaS Toolkit consumer](../../verification/modelgen/README.md) under [TS-BZS-004](../../archive/TS-BZS-004-toolkit-modelgen-consumer.md). Active Rust generation belongs to the independent saas-toolkit-engine repository. Biozenses retains its profile, hash-pinned executable invocation and offline compatibility verification.

Original [comparison](evidence/comparison.json), [source packet](evidence/source-state.json) and [sample context](evidence/sample/ApplicationDbContext.cs) remain historical evidence for [TS-BZS-003](../../archive/TS-BZS-003-offline-rust-model-generator-pilot.md). They identify the original 2026-10-01 implementation; samples are evidence, not current product source or generator input.

The SaaS Toolkit workspace preserves 17 authored files in engineering/archive/biozenses-model-pilot/original-authored-pilot.zip with per-file provenance. ZIP SHA-256: d018ab8b8057f6071b277033f48effb0db2b123fc639bfeb5dfa2c7fc3ea89e0. Every archive entry and its published copy was verified before retiring the reviewed active files. Ignored build caches are disposable historical artifacts and are not consumer dependencies.

Run the new workflow from the Biozenses workspace:

```powershell
pwsh -NoProfile -File tools/modelgen.ps1 -Mode Verify
```

Rust is needed to develop the toolkit, not to consume its verified executable. Current baseline parity does not close PostgreSQL/fresh-scaffold conformance, broader platform support or savings measurements.
