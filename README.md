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

The workspace currently selects `PROFILE-ANGULAR-22`, `PROFILE-DOTNET-8`, `STD-POSTGRESQL`, and `PROFILE-IMMERSIVE-WELLNESS` against framework version `0.5.0`. The frontend evidence is Angular 22.1.x and `PROFILE-ANGULAR-22` is adopted; conformance is not claimed until the required build, accessibility, and integration evidence passes. `PROFILE-DOTNET-8` remains temporary legacy posture and the backend target is `PROFILE-DOTNET-10`.

## Current product decision

For the MVP, Biozenses is a B2C, single-tenant, multi-user product. Private data is owned by the authenticated user; catalogs are global. The product has no organizations, memberships, tenant switching, or collaboration between users. No production or retained shared database exists, so the persistence redesign will start from a clean schema: inherited multitenant structures and disposable local test data require no compatibility, backfill, or migration path. Schema/API implementation still requires an approved cross-repository Technical Spec.

Resolve the framework through the ignored `.saas/framework` alias. Local setup and alias verification follow the [framework adoption guide](.saas/framework/docs/FRAMEWORK_ADOPTION_GUIDE.md). Once the workspace dependencies are available, run:

```text
npm ci
npm run validate
```

Begin work with [`AGENTS.md`](AGENTS.md). Do not store secrets, customer data, or health data in product or engineering artifacts.
