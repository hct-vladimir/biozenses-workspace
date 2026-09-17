---
id: TS-BZS-001
type: technical-specification
spec_id: TS-BZS-001
version: 0.6.0
status: Superseded
change_type: feature
owners:
  - BZS engineering maintainers
product_refs:
  - PE-BZS-001
source_refs:
  - biozenses-web/docs/specs/CONFLICT_RESOLUTION_MEDITATIONS_SPEC.md (historical source)
acceptance_refs:
  - PAC-001
  - PAC-002
repositories:
  - biozenses-db
  - biozenses-api
  - biozenses-web
implementation_refs:
  - biozenses-web@bc0c2850ab907f0a9519fe757be0efff84770fa1
  - biozenses-api@e9b26c4c04092b2cc5af7f541c6cf38fe7bf4d34
  - biozenses-db@c4907d383f0c44e581a27b2f4e27a3867c868d72
created: 2026-09-02
last_reviewed: 2026-09-10
---

# TS-BZS-001: Conflict Resolution Meditation Experience

## Summary

Define the cross-repository contract for the `/meditations` experience: freemium somatic breathing and ambient audio, plus a Premium-only personalized resolution script generated from an analysis record owned by the authenticated user and cached in PostgreSQL. The original frontend-local spec has been centralized here; existing commits provide static implementation evidence only. The workspace product decision is single-tenant and multi-user. The next persistence redesign uses a clean schema because no production or retained shared data exists; this specification does not itself implement that reset.

## Disposition

Superseded on 2026-09-10 after its source epic was replaced by [`PE-BZS-002`](../../product/specs/PE-BZS-002-mobile-first-mindfulness-mvp.md). Delivery under this specification is closed without claiming that its technical acceptance criteria were implemented or verified. Historical implementation references remain only as evidence that may inform a future Technical Spec derived from the new product direction.

## Source Product Requirements

| Product criterion | Technical criteria | Status |
|---|---|---|
| `PAC-001` | `TAC-001, TAC-002` | Mapped |
| `PAC-002` | `TAC-003, TAC-004, TAC-005` | Mapped |

## Current-State Evidence

| Boundary | Observed evidence | Confidence |
|---|---|---|
| Database | `biozenses-db@c4907d3`; modular table, consolidated script, and a preproduction migration artifact mention `resolution_script`. | Observed by static inspection; only the fresh schema remains a target for the upcoming clean redesign |
| API | `biozenses-api@e9b26c4`; meditation command/handler and controller exist. | Observed by static inspection; authorization/ownership integration not executed; inherited tenant assumptions remain unreviewed |
| Frontend | `biozenses-web@bc0c285`; routed meditation feature and typed service calls exist. | Observed by static inspection; build/E2E not run |

## Target Behavior

Authenticated users may start breathing and control ambient audio. A user with the Premium entitlement may select an analysis record that belongs to the authenticated user's profile and request five Spanish resolution phrases. The API returns the cached value when present; otherwise it generates, validates, persists, and returns the result. Unauthorized, non-Premium, missing, or cross-owner requests fail with the declared domain error.

## Scope

### In Scope

- 12-second breathing cycle: inhale, hold, exhale, four seconds each.
- Looping ambient audio with play/pause, volume, and one-second fade-out on teardown.
- Six-second phrase cadence with fade-in, read, and fade-out phases.
- Premium soft-paywall presentation and API authorization.
- Nullable `public.analysis_records.resolution_script` text cache.
- Cross-repository verification of authorization, user ownership, data scope, and cache behavior.

### Out Of Scope

- Voice narration, custom music upload, camera or hardware breath tracking, payment implementation, and production release.

## Architecture And Data Flow

```mermaid
flowchart LR
    U["Authenticated user"] --> W["biozenses-web /meditations"]
    W --> A["biozenses-api POST /api/meditations/generate"]
    A --> D["biozenses-db analysis_records"]
    A --> L["LLM provider when cache is empty"]
```

The database repository is authoritative for schema. The API owns authorization and user-ownership/data-scope checks. The frontend owns presentation and calls typed services. The MVP has no organization, membership, tenant-switching, or cross-user collaboration contract. The coordinated persistence redesign may replace inherited multitenant concepts directly; no legacy compatibility or local-data preservation is required. Product and technical intent remain in the parent workspace.

## Contract Changes

### Database

The clean schema includes nullable `text` column `public.analysis_records.resolution_script`, containing a serialized JSON object with a `phrases` string array. The modular definition and consolidated fresh-install script must remain synchronized; no ordered migration is required during the preproduction clean-reset phase.

### API

#### Get User Profile

```http
GET /api/auth/profile
```

The response includes `tier: "User" | "Premium"`.

#### Generate Resolution Script

```http
POST /api/meditations/generate
Authorization: Bearer <JWT>
Content-Type: application/json
```

Request:

```ts
interface GenerateResolutionScriptCommand { analysisRecordId: string; }
```

Response:

```ts
interface GenerateResolutionScriptResponse { phrases: string[]; }
```

Errors: `401` unauthenticated, `403` non-Premium, and `404` when the analysis record is missing or is outside the authenticated user's ownership scope. The `404` behavior prevents disclosure of protected record existence.

### Frontend

The frontend consumes the profile tier and generate-script contract through feature services. The route is `/meditations`. Accessibility, visible focus, reduced motion, loading, empty, and error states are required.

### Configuration And Providers

OpenAI/provider configuration remains environment-specific and is not changed by this documentation migration. No secret or appsettings changes are authorized by this spec.

## Security, Privacy, And Tenancy

- Authentication: JWT is required for protected meditation API calls.
- Authorization: only Premium users may generate personalized scripts.
- Ownership: the requested analysis record must belong to the authenticated user's profile.
- Data scope: authenticated-user ownership is enforced server-side; owner identifiers from the request body are never authoritative, and out-of-scope denial must be tested.
- Optional multitenancy: `STD-MULTITENANCY` is not adopted for this MVP. The clean-redesign Technical Spec may remove existing tenant/organization/membership concepts directly, without compatibility paths or preservation of disposable local data.
- Sensitive data: symptoms and generated text are sensitive wellness data; do not place payloads or secrets in logs or evidence.

## Failure And Recovery

| Failure | User/system behavior | Retry/idempotency | Evidence |
|---|---|---|---|
| Missing/invalid auth | Return `401`; do not query protected user data. | No retry | API boundary test |
| Non-Premium user | Return `403`; retain breathing access and show paywall. | No retry | Authorization test |
| Missing or cross-owner record | Return `404`; do not disclose protected record existence. | No retry | Ownership/data-scope test |
| Empty or invalid provider response | Return sanitized failure; do not persist malformed cache. | Retry only if provider policy allows | Handler/provider test |
| Existing valid cache | Return cache without provider call. | Idempotent read | Cache integration test |

## Technical Acceptance Criteria

### TAC-001: Breathing cycle

```text
Given a local user
When the meditation route is active
Then inhale, hold, and exhale each last four seconds and the cycle repeats.
Evidence: component test or timed manual journey.
```

### TAC-002: Audio lifecycle

```text
Given ambient audio is playing
When the route is destroyed
Then volume fades to zero over one second and playback pauses.
Evidence: focused frontend test.
```

### TAC-003: Premium authorization and ownership

```text
Given an authenticated user
When a non-Premium user or a user requesting another user's record calls the endpoint
Then the API denies the request without exposing the script.
Evidence: API integration, authorization, and ownership/data-scope tests.
```

### TAC-004: Cache contract

```text
Given a Premium user and an owned analysis record
When no valid script is cached
Then the API returns five phrases and persists the validated serialized result.
Evidence: PostgreSQL/API integration test.
```

### TAC-005: Cache reuse

```text
Given a valid cached script
When the same Premium user requests it again
Then the API returns the cached phrases without invoking the provider.
Evidence: provider spy plus database integration test.
```

## Implementation Plan

| Task | Repository/path | Goal and deliverables | Contract/rules | Depends on | Satisfies | Verification |
|---|---|---|---|---|---|---|
| `TASK-001` | `biozenses-db` | Keep modular DDL and the consolidated clean schema aligned for `resolution_script`. | Database contract; ownership/data-scope integrity | None | `TAC-004, TAC-005` | Fresh schema, drift, constraints |
| `TASK-002` | `biozenses-api` | Map the column, expose tier, enforce Premium/user-ownership rules, and return stable errors. | API contract; `404` disclosure rule | `TASK-001` | `TAC-003, TAC-004, TAC-005` | Build, unit, API integration, ownership tests |
| `TASK-003` | `biozenses-web` | Consume contracts and provide breathing, audio, teleprompter, paywall, focus, reduced-motion, loading, and error states. | Frontend contract; accessibility | `TASK-002` | `TAC-001, TAC-002` | Build, component/accessibility, critical journey |
| `TASK-004` | all repositories | Run cross-repository contract and end-to-end verification; record evidence before closure. | All contracts and product acceptance | `TASK-001, TASK-002, TASK-003` | `PAC-001, PAC-002` | E2E/manual local journey and evidence record |

## Verification Plan

```text
Targeted: repository-native build and focused tests where dependencies are available.
Regression: web build/tests; API build/tests; clean database bootstrap and generated-model checks.
Contract/schema: compare API mapping and database DDL; exercise ownership/authorization boundaries. No tenant-isolation evidence is claimed.
Manual journey: local user breathing, non-Premium paywall, Premium generation, cache reuse, keyboard focus, and reduced motion.
```

No database commands were run for this retrospective documentation work beyond static inspection and workspace metadata validation; evidence remains E1.

Because this is retrospective centralization of work that already exists in source, the recorded evidence remains incomplete and does not authorize continued feature implementation. Any reused behavior must be selected and specified from `PE-BZS-002`.

## Rollout And Rollback

- Compatibility: no database backward compatibility is required before the first retained baseline; API/frontend contract changes remain coordinated.
- Delivery order: clean database schema, generated API model and application behavior, frontend consumer, then integrated verification.
- Exposure: local test workspace only; no production rollout is authorized.
- Rollback/recovery: recreate the disposable local database from the last accepted clean schema and revert coordinated application changes.

## Risks, Decisions, And Open Questions

| ID | Type | Description | Owner | Due/status |
|---|---|---|---|---|
| `TD-BZS-001` | risk | Existing commits show implementation, but no fresh build, integration, E2E, or ownership/data-scope evidence is attached. | BZS engineering maintainers | Closed by supersession; no completion claim |
| `TD-BZS-002` | decision | Angular 22.1.x / `PROFILE-ANGULAR-22` is the current adopted frontend posture, but conformance evidence is incomplete; .NET 8 remains migration posture with .NET 10 as the backend target. | BZS engineering maintainers | Removed from this spec; workspace posture remains authoritative |
| `TD-BZS-003` | superseded decision | Implementation repositories retain inherited tenant, organization, and membership assumptions that conflict with the selected single-tenant user-ownership MVP. | BZS engineering maintainers | Superseded by `TD-BZS-005` |
| `TD-BZS-004` | decision | MVP data boundary is the authenticated user; global catalogs remain shared; organizations, memberships, and user collaboration are out of scope. | BZS product and engineering maintainers | Decided 2026-09-09; clean implementation reset pending |
| `TD-BZS-005` | decision | No production or retained shared database exists. The next persistence redesign starts clean; inherited schema/code and local test data require no compatibility, backfill, or incremental migration path. | BZS product and engineering maintainers | Decided 2026-09-10; implementation Technical Spec pending |

## Completion Evidence

| Claim/TAC | Source state | Environment | Method | Result | Artifact/limitations |
|---|---|---|---|---|---|
| `TAC-001..005` | `bc0c285`, `e9b26c4`, `c4907d3` | Local source | Static inspection | Partial/E1 | Implementation paths observed; execution and ownership/data-scope evidence not run; inherited structures remain until the clean redesign |

## Archive Record

- Completion date: not applicable; superseded 2026-09-10
- Confirmation basis: explicit product-direction replacement by `PE-BZS-002`; no fresh integrated evidence
- Original source path: `biozenses-web/docs/specs/CONFLICT_RESOLUTION_MEDITATIONS_SPEC.md`
- Evidence limitations: original absolute links and missing front matter were corrected during migration; behavior was not verified before supersession.
