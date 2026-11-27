---
id: BZS-MODELGEN-ADOPTION-EVIDENCE
type: verification-evidence
status: Draft
last_reviewed: 2026-10-05
---

# Modelgen Application Adoption Evidence

[TS-BZS-006](../../../../archive/TS-BZS-006-modelgen-application-adoption.md) is technically implemented in a local uncommitted source state. The [delivery packet](adoption-summary.json) identifies source heads/working trees, authored-file hashes, all 67 original/current application C#/project hashes, executed tests and recovery.

| Claim | Fresh result |
|---|---|
| Application adoption | Five generated files are byte-identical to their application targets; 62 other C#/project files, including manual Identity/audit/filter integration, retain original hashes |
| Regression | Same 19 backend tests pass before/after; final Release build has zero warnings/errors |
| Compatibility | [Before adoption](pre-adoption-comparison.json): public API/EF parity and 45 structural checks. [After adoption](post-adoption-verification/comparison.json): same checks and all five textual matches |
| Ownership/recovery | Ten tests pass; eight PowerShell 5.1 command trials preserve application/owner bytes and propagate 0/2/1; explicit workspace Rollback restores all 67 original hashes; repeated core Apply reports UNCHANGED |
| Consumer integration | Backend Apply and Verify run on PowerShell 5.1; workspace Apply runs on PowerShell 7.6.5; SQL/profile/asset/source identities stay fixed |
| Preserved boundaries | DB/web source heads/status unchanged; DDL hash unchanged; no DB connection, global Rust installation, commit, push or deployment |

Final local recovery ID: 4d40ec2a-0ccd-4c67-af75-866ab04056b1. Original bytes remain in ignored backend .cache/modelgen/adoption/4d40ec2a-0ccd-4c67-af75-866ab04056b1; preserve them while manual acceptance is pending. [Post-adoption source snapshot](post-adoption-verification/source-state.json) attributes the current verifier/application inputs. Original TS-BZS-004/005 packets remain historical.

Two early restricted-runner attempts failed and were automatically rolled back: an undiagnosed solution-build invocation and a VSTest/testhost IPC timeout. Final solution gates use one non-reused MSBuild worker and pass outside the IPC restriction. These failures are recorded separately from the successful source state.

[Frontend manual acceptance](../../manual-application-validation.md) remains pending founder validation after restarting the API. PostgreSQL/fresh-scaffold conformance, binary distribution and deployment are not claimed; known baseline DDL/EF gaps remain visible in the comparisons. File publication is sequential with guarded recovery.
