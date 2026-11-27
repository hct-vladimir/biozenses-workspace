# Biozenses Workspace

This private workspace is the product and cross-repository engineering system of record for Biozenses (BZS). The product repositories remain independently secured Git repositories.

- [`workspace-registry.yaml`](workspace-registry.yaml): product, framework, posture, and repository map.
- [`framework-lock.yaml`](framework-lock.yaml): framework revision and currently selected profiles.
- [`product`](product/README.md): product intent and Product Specs.
- [`engineering`](engineering/README.md): corrective intake and Technical Specs.
- [`biozenses-web`](biozenses-web): Angular frontend repository.
- [`biozenses-api`](biozenses-api): .NET API repository.
- [`biozenses-db`](biozenses-db): PostgreSQL database-first repository.

## Framework posture

The workspace adopts framework `0.7.0 Draft` at immutable commit `83b5e888c4204fb39015dd0c09bbf10a63e18461`, authorized by the founder on 2026-11-27. The lock selects `PROFILE-ANGULAR-22`, `PROFILE-DOTNET-8`, `STD-POSTGRESQL`, `STD-VISUAL-DESIGN`, `PROFILE-IMMERSIVE-WELLNESS`, and `STD-COMMIT-MESSAGES` 0.1.1. The commit convention applies to all mapped repositories through the workspace agent guide. Adoption does not claim a released framework, product release approval, or full stack conformance. Angular 22 remains the frontend and .NET 8 the existing backend; .NET 10 remains a separate migration target.

The local alias resolves to a clean checkout of the locked revision. Existing changes in the shared framework checkout are excluded. The new five-role skill workflow and commit format apply to subsequent work; already delivered specs retain their original contracts and source-attributed evidence.

## Current product decision

For the MVP, Biozenses is a B2C, single-tenant, multi-user product. Private data is owned by the authenticated user; catalogs are global. The product has no organizations, memberships, tenant switching, or collaboration between users. No production or retained shared database exists, so the persistence redesign will start from a clean schema: inherited multitenant structures and disposable local test data require no compatibility, backfill, or migration path. Schema/API implementation still requires an approved cross-repository Technical Spec.

Resolve the framework through the ignored `.saas/framework` alias. Local setup and alias verification follow the [framework adoption guide](.saas/framework/docs/FRAMEWORK_ADOPTION_GUIDE.md). Once the workspace dependencies are available, run:

```text
npm ci
npm run validate
```

Begin work with [`AGENTS.md`](AGENTS.md). Do not store secrets, customer data, or health data in product or engineering artifacts.

## Local deterministic tooling

Biozenses is the first consumer of the extracted SaaS Toolkit model generator. [Consumer configuration](engineering/tooling/modelgen/README.md), [the backend executable lock](biozenses-api/toolkit-lock.yaml) and [offline verification](engineering/verification/modelgen/README.md) describe backend-owned tooling; active Rust source belongs to the independent toolkit engine. Generate/Check/Verify operate on cache. Plan/Apply adopt exactly five model files with ownership, backups, Release build and backend tests; CheckApplication confirms consistency. Run these through `biozenses-api/scripts/Modelgen.ps1` or the thin `tools/modelgen.ps1` delegator using Windows PowerShell 5.1 without Rust. Database DDL and manual Identity/audit/filter code retain their ownership. Follow the [frontend manual validation](engineering/verification/modelgen/manual-application-validation.md) after restarting the API.
