---
id: TS-BZS-004
type: technical-specification
spec_id: TS-BZS-004
version: 0.1.0
status: Implemented
change_type: enabler
owners: [BZS engineering maintainers]
product_refs: []
source_refs:
  - "Founder request, 2026-10-02: extract the generator into SaaS Toolkit and make Biozenses its first consumer"
acceptance_refs: []
repositories: [biozenses-workspace]
implementation_refs:
  - "biozenses-api@4dca29cc72438c387e5b26ad0650282c3ecb98d6"
  - "Local saas-toolkit 0.1.0 executable SHA-256 076b4f27dfd8e84588a23396356309b139a52167c20710d277136504aba27afe"
  - "engineering/verification/modelgen/evidence/source-state.json"
  - "SaaS Toolkit original-authored-pilot.zip SHA-256 d018ab8b8057f6071b277033f48effb0db2b123fc639bfeb5dfa2c7fc3ea89e0"
created: 2026-10-02
last_reviewed: 2026-11-27
---

# TS-BZS-004: Consume the Extracted SaaS Toolkit Generator

## Summary and source requirements

Biozenses consumes a hash-pinned local SaaS Toolkit executable instead of maintaining active Rust generator code. The founder authorized extraction and consumer integration. Product behavior remains unchanged; [TS-BZS-002](TS-BZS-002-b2c-foundation-clean-database-bilingual-catalog.md) owns persistence and its PostgreSQL/scaffold gates.

Local closure on 2026-11-27 commits the final consumer in the API revision above and its historical source/evidence in this workspace. Original evidence below remains attributed to its execution date and earlier layout; see the [closure record](../verification/foundation-closure.md).

## Current-state evidence

The isolated [TS-BZS-003 pilot](TS-BZS-003-offline-rust-model-generator-pilot.md) has 10 Rust tests and current-baseline API/EF parity evidence. Its source/input/verifier hashes were rechecked unchanged on 2026-10-02. DB and API worktrees are clean. The toolkit's independent engine initially contains only a scaffold. Existing generated API source and manual Identity/audit/filter code remain verification inputs, not generator inputs.

## Target behavior and scope

Tracked consumer configuration declares table/entity/DbSet/navigation names, namespaces, context integration type references, and explicit external-FK omission policy. A local lock fixes the executable version, target, binary SHA-256 and generator source fingerprint. A PowerShell wrapper validates the asset before invoking it, using only DDL/profile inputs and an isolated output directory. Verification constructs EF metadata without opening a connection.

In scope: executable pinning, consumer configuration, repeat/check/error/tamper trials, isolated .NET compilation and API/EF/DDL comparison, source-attributed evidence, retirement of active duplicate Rust source after verified historical archival. Out of scope: product source regeneration, normal scaffold replacement, DB connections, application behavior changes, public releases, Rust global installation, other consumers and token-saving claims.

## Architecture and contracts

`biozenses-db` DDL + `engineering/tooling/modelgen/biozenses-ef8.json` -> locked local CLI -> `.cache/modelgen/current` -> isolated consumer verification. Source is owned by `saas-toolkit-engine`, coordinated under toolkit `TS-STK-001`. No secret, tenancy, API route, frontend, database schema or provider version changes.

`tools/modelgen.ps1` supports Generate, Check and Verify. Check must not write outputs. Verify performs controlled staging generation, repeatability, unsupported-input and binary-tamper checks, then compares baseline/candidate C#. Unknown/legacy output manifests are not adopted. Existing Identity integration, audit injection and filters must compile unchanged. Preserve all known DDL/EF gaps as diagnostics rather than silently correcting them.

## Failure and recovery

Invalid asset/profile/input fails before invocation or publication. CLI exit 0 is success, 1 error, 2 drift; the wrapper propagates Check drift. Edited/unsafe/unowned output is refused. The local publisher remains serialized and non-atomic across files; no concurrent generation is supported. Recover into a fresh isolated directory after interruption; never adopt untrusted manifests or write API files to recover. Historical archive hashes are verified before removing reviewed active pilot files.

## Technical acceptance criteria

| ID | Expected evidence |
|---|---|
| TAC-001 | Consumer invokes a hash-verified cached binary without Cargo or Rust environment variables |
| TAC-002 | Repeated outputs/manifest match; Check reports drift without writes; tampered executable and unsupported SQL are rejected |
| TAC-003 | Baseline/candidate compile without warnings; public API and normalized EF metadata match; 45 independent public structural checks pass |
| TAC-004 | DDL/EF known gaps remain visible; product API/DB worktrees stay clean |
| TAC-005 | Toolkit owns active generator source; Biozenses retains only configuration, invocation, verification and historical evidence; original authored pilot sources are archived with verified hashes |
| TAC-006 | Workspace setup/validation passes; runbook identifies source hashes, toolchains, limitations and local-only asset provenance |

## Implementation and verification plan

Implement the profile, lock/resolver/wrapper and offline .NET harness; verify actual consumer behavior against the unchanged API; record evidence; archive and retire the old active implementation; update links and spec lifecycle. Run `npm ci`, `npm run validate`, whitespace checks and independent Git status. Keep toolkit verification separate from product consumption. Rust is required only for toolkit development, not the consumer command.

## Rollout, rollback and open boundaries

The new command is an isolated local consumer workflow and does not replace `Sync-DatabaseModel.ps1`. Rollback disables the consumer command and restores the verified historical archive if necessary. PostgreSQL conformance, actual scaffold parity, binary distribution and broader platform support remain outside this delivery. Completion evidence will be added only after actual execution.

## Completion evidence, 2026-10-02

The actual local binary is fixed in [current backend toolkit-lock.yaml](../../biozenses-api/toolkit-lock.yaml). The [runbook](../verification/modelgen/README.md), [source packet](../verification/modelgen/evidence/source-state.json) and [comparison](../verification/modelgen/evidence/comparison.json) identify the validated consumer.

| Criterion | Fresh evidence |
|---|---|
| TAC-001 | Verify ran from an ordinary process without Cargo/Rust variables; resolver hashes the cached executable before invocation |
| TAC-002 | Repeated manifest equality, successful Check, controlled drift exit 2 with unchanged file bytes, unsupported SQL with no output, and fake executable rejection all passed |
| TAC-003 | Baseline/candidate .NET builds: zero warnings/errors; semantic/public API parity true; 45 structural checks passed |
| TAC-004 | All known gaps remain explicit; API/DB worktrees clean at their original HEADs |
| TAC-005 | Toolkit owns active Rust; original 17-file archive read back and verified, published copy verified, 16 reviewed active pilot files retired and historical README/evidence retained |
| TAC-006 | Runbook/lock/source hashes recorded; npm ci and npm run validate passed (35 Markdown files, 20 identified artifacts); whitespace checks passed with only documented inherited DDL fixture spaces waived |

This closes the isolated consumer extraction only. Existing product scaffold and PostgreSQL gates remain unchanged. No global Rust installation, database connection, product source write, commit or publication occurred.

## Subsequent relocation, 2026-10-04

[TS-BZS-005](../archive/TS-BZS-005-backend-modelgen-consumer.md) moves operational ownership to the backend. Paths above describe the original delivery; the original evidence retains its original source hashes. The executable/profile identities stay fixed. Current commands and ownership are documented in the backend runbook.
