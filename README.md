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

The workspace currently selects `PROFILE-DOTNET-8`, `STD-POSTGRESQL`, `STD-MULTITENANCY`, and `PROFILE-IMMERSIVE-WELLNESS` against framework version `0.5.0`. `PROFILE-DOTNET-8` is temporary legacy posture. The frontend remains on unsupported Angular 19 and therefore has no adopted frontend profile; its selected migration target is `PROFILE-ANGULAR-22`, reached through sequential major-version migrations. The backend target is `PROFILE-DOTNET-10`. No present conformance is claimed until the required migrations and evidence pass.

Resolve the framework through the ignored `.saas/framework` alias. Local setup and alias verification follow the [framework adoption guide](.saas/framework/docs/FRAMEWORK_ADOPTION_GUIDE.md). Once the workspace dependencies are available, run:

```text
npm ci
npm run validate
```

Begin work with [`AGENTS.md`](AGENTS.md). Do not store secrets, customer data, or health data in product or engineering artifacts.
