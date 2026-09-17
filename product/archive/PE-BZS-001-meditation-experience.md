---
id: PE-BZS-001
type: product-epic
product_id: PE-BZS-001
version: 0.4.0
status: Superseded
owner: BZS product maintainers
stakeholders:
  - BZS engineering maintainers
target_horizon: local validation
created: 2026-09-02
last_reviewed: 2026-09-10
---

# PE-BZS-001: Conflict Resolution Meditation Experience

## Executive Summary

Provide a local-test meditation experience that combines guided breathing for all users with a personalized, cached resolution script for eligible Premium users.

## Disposition

Superseded on 2026-09-10 by [`PE-BZS-002`](../specs/PE-BZS-002-mobile-first-mindfulness-mvp.md). This epic was not product-accepted and no implementation-completion claim is made. Its breathing, audio, and accessibility ideas may be reconsidered only through the Biozenses 2.0 MVP scope.

## Problem

### Current Behavior

The current implementation spans web, API, and database repositories, but its product intent was recorded only in the frontend repository. Static inspection shows breathing, meditation, API, and cache artifacts; authorization, user ownership, data-scope enforcement, accessibility, and integrated behavior have not been demonstrated with fresh execution evidence.

### Affected Actors

| Actor | Need | Current consequence |
|---|---|---|
| Authenticated Biozenses user | A calm breathing experience that does not require Premium | Implementation exists, but the complete keyboard, motion, and recovery journey is not evidenced |
| Premium Biozenses user | A personalized script derived only from an owned analysis record | The entitlement and user-ownership boundary are specified but not yet proven at the API boundary |
| BZS product/engineering maintainer | One authoritative product contract across web, API, and database | Intent was split between frontend documentation and implementation history |

## Desired Outcome

An authenticated user can use the breathing experience, while the Premium path can retrieve a generated or cached five-phrase resolution script for an owned analysis record.

### Success Signals

| Signal | Baseline | Target | Measurement window |
|---|---:|---:|---|
| Product acceptance journeys with recorded evidence | Not recorded | `PAC-001` and `PAC-002` pass | Before this epic leaves `In Delivery` |
| Unauthorized or out-of-scope script disclosures in boundary tests | Not tested | 0 | Every relevant API verification run |
| Repeated provider calls when a valid cache exists | Not tested | 0 | Cache-reuse integration test |

## Journeys

### Primary Journey

1. An authenticated user opens `/meditations` and can start or stop the guided breathing experience and ambient audio.
2. A Premium user selects an owned analysis record.
3. Biozenses returns a valid cached script or generates, validates, stores, and returns five Spanish phrases.
4. A repeated request uses the cached script without another provider call.

### Alternative, Empty, And Recovery Journeys

- A non-Premium user keeps access to breathing and audio but sees a clear Premium boundary for personalized scripts.
- A user without eligible analysis history sees an explanatory empty state and no invalid selector action.
- Authentication, authorization, provider, or connectivity failures preserve the usable breathing experience and present a recoverable message.
- Reduced-motion users receive a calm equivalent that does not depend on continuous animation.

## Roles And Permissions

| Capability | Actor/role | Data scope | Notes |
|---|---|---|---|
| Use breathing and ambient audio | Authenticated `User` or `Premium` | Current user session | Does not require Premium |
| Generate or read a personalized resolution script | `Premium` | Owned analysis record of the authenticated user | Server enforcement is mandatory |
| Read another user's script | Any normal user | None | Must fail without disclosing record existence |

## Scope

### In Scope

- Breathing, ambient audio, history selection, and Premium resolution-script experience described by [`TS-BZS-001`](../../engineering/archive/TS-BZS-001-conflict-resolution-meditations.md).
- Cross-repository contract, authorization, ownership, and data-scope review.

### Out Of Scope

- Payments, production release, voice narration, custom audio upload, hardware breath tracking, and product behavior not defined in the linked Technical Spec.

## Business Rules

- `BR-001`: One breathing cycle consists of four seconds inhale, four seconds hold, and four seconds exhale.
- `BR-002`: Breathing and ambient audio remain available to authenticated non-Premium users.
- `BR-003`: Personalized scripts require Premium entitlement and an analysis record owned by the authenticated user.
- `BR-004`: A generated script contains five Spanish phrases and is cached after successful validation.
- `BR-005`: A valid cached script is reused instead of invoking the provider again.

## SaaS Scope, Ownership, And Tenant Model

- Capability scope: authenticated user.
- Tenant model: single tenant, multi-user; `STD-MULTITENANCY` is not adopted for the MVP.
- Eligible users: local-test authenticated users with the meditation capability; production eligibility is not yet defined.
- Configuration inheritance: fixed global product behavior for the local-test phase; organization or tenant overrides are not defined.
- Cross-user behavior: none; a user may access only analysis records owned by that user's profile.
- Data ownership and lifecycle: the authenticated user owns analysis and generated-script data; retention, export, and deletion policy remains an open product decision.
- Entitlement or billing effect: Premium entitlement gates personalized script generation; payment implementation is out of scope.
- Newly registered user: users without analysis history receive the empty-history journey and cannot request a script.

## Product Acceptance Criteria

### PAC-001: Breathing access

```text
Given a local user session
When the user opens the meditation experience
Then the breathing tool and ambient audio controls are available without requiring Premium.
```

### PAC-002: Premium script access

```text
Given an authenticated Premium user and an owned analysis record
When the user requests its resolution script
Then the API returns five Spanish phrases, generating once and reusing the cached value thereafter.
```

## Non-Functional Expectations

- Security/privacy: authentication, Premium authorization, and user ownership/data-scope enforcement are explicit and tested before release; tenant isolation is not a selected MVP capability.
- Accessibility: visible keyboard focus and reduced-motion behavior remain required.
- Reliability/recovery: provider failure must not corrupt the cache or remove access to the breathing experience.
- Performance/scale: reuse a valid cache and avoid unnecessary provider calls; exact latency targets remain a pre-release decision.
- Localization/time/money: generated and user-facing meditation text is Spanish; payment and production billing behavior are out of scope.
- Verification: this epic remains Draft until product refinement and evidence are reviewed.

## Dependencies And Risks

| ID | Type | Description | Owner | Mitigation/decision date |
|---|---|---|---|---|
| `R-001` | Security | Premium and user-ownership enforcement are not yet covered by fresh integration evidence | BZS engineering maintainers | Corrective implementation and tests before acceptance |
| `R-002` | Provider | LLM availability, malformed output, and cost can affect the Premium journey | BZS product/engineering maintainers | Validate output, cache valid results, define retry/cost limits by 2026-10-30 |
| `R-003` | Accessibility | Continuous motion, audio, and focus suppression can exclude users | BZS web maintainers | Keyboard, visible-focus, audio-control, and reduced-motion acceptance evidence |
| `R-004` | Platform | Angular 22.1.x / `PROFILE-ANGULAR-22` is the current adopted frontend posture, but conformance is not evidenced; .NET 8 remains temporary legacy posture | BZS engineering maintainers | Preserve Angular evidence and migrate the backend to .NET 10; review by 2026-10-30 |
| `R-005` | Architecture reset | The implementation still contains inherited multitenant concepts that do not match the MVP decision | BZS engineering maintainers | Replace them through a clean-schema Technical Spec; no compatibility, backfill, or preservation of disposable local data is required |

## Rollout

- Cohort: local test users only.
- Feature exposure: existing local route and entitlement behavior; no production exposure is authorized.
- Support: BZS maintainers review local failures without recording sensitive symptom or generated-text payloads.
- Product acceptance: BZS product maintainer after `PAC-001` and `PAC-002` have fresh evidence.

## Open Decisions

| ID | Question | Owner | Due date | Status |
|---|---|---|---|---|
| `OD-001` | What retention, export, correction, and deletion policy applies to symptoms and generated scripts? | BZS product maintainers | 2026-09-10 | Closed by supersession |
| `OD-002` | Is Premium entitlement represented by a role, a tier/capability claim, or another server-side policy? | BZS product and API maintainers | 2026-09-10 | Closed by supersession |
| `OD-003` | What non-diagnostic language and safety limitations must accompany wellness interpretations? | BZS product maintainers | 2026-09-10 | Closed by supersession |

## Traceability

- Technical specification: [`TS-BZS-001`](../../engineering/archive/TS-BZS-001-conflict-resolution-meditations.md), superseded without a completion claim.
- Superseded by: [`PE-BZS-002`](../specs/PE-BZS-002-mobile-first-mindfulness-mvp.md).
