# Biozenses Workspace Agent Guide

Biozenses (BZS) is an independently secured product workspace coordinating `biozenses-web`, `biozenses-api`, and `biozenses-db`. Each implementation repository remains an independent Git repository.

## Start Here

1. Read [`workspace-registry.yaml`](workspace-registry.yaml) and [`framework-lock.yaml`](framework-lock.yaml).
2. Verify `.saas/framework` resolves to the intended SaaS Engineering Standards Framework repository, then read [`.saas/framework/AGENTS.md`](.saas/framework/AGENTS.md), the adopted profiles, and the selected migration targets.
3. Read the applicable Product Spec under [`product/specs`](product/specs) and Technical Spec under [`engineering/specs`](engineering/specs).
4. Enter each affected implementation repository and read its `AGENTS.md` and local standards index before changing code.

## Working Rules

- Product intent is recorded only under `product`; cross-repository technical intent is recorded only under `engineering`.
- Use stable BZS IDs: `PE-BZS-NNN`, `TS-BZS-NNN`, `CI-BZS-NNN`, and `ISS-BZS-NNN`.
- The framework alias is `.saas/framework`; never put a physical checkout path in tracked workspace or repository documentation.
- Angular 22 is adopted; .NET 8 remains the existing backend posture. This workspace does not claim full profile conformance from adoption alone.
- Framework 1.0.0 is adopted at the immutable revision in `framework-lock.yaml`. Product release approval remains separate. Existing delivered specs retain their historical governing revision and evidence.
- All repositories mapped in `workspace-registry.yaml` inherit `STD-COMMIT-MESSAGES` 0.1.1 through [the locked framework](.saas/framework/standards/governance/COMMIT_MESSAGE_STANDARD.md). Use English Conventional Commits and the applicable Technical-Spec/Product-Spec trailers.
- Preserve independent Git boundaries and unrelated working-tree changes. Never stage nested repositories from this workspace.
- Never commit or push unless explicitly requested. Secret changes, destructive database operations, production actions, and paid provider calls require explicit human approval.
- Do not mark a Technical Spec `Implemented` without fresh evidence or an explicit historical confirmation.

## Verification

Run `npm ci` and `npm run validate` from this workspace after metadata or specification changes. Report commands, results, source state, and limitations.
