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
- Current Angular 19 and .NET 8 are migration posture only; this workspace does not claim conformance to the target profiles until evidence exists.
- Preserve independent Git boundaries and unrelated working-tree changes. Never stage nested repositories from this workspace.
- Never commit or push unless explicitly requested. Secret changes, destructive database operations, production actions, and paid provider calls require explicit human approval.
- Do not mark a Technical Spec `Implemented` without fresh evidence or an explicit historical confirmation.

## Verification

Run `npm ci` and `npm run validate` from this workspace after metadata or specification changes. Report commands, results, source state, and limitations.
