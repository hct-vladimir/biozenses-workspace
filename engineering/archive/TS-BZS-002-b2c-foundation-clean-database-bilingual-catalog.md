---
id: TS-BZS-002
type: technical-specification
template_id: TEMPLATE-TECH-SPEC
spec_id: TS-BZS-002
version: 0.5.2
status: Implemented
change_type: enabler
owners: [BZS engineering maintainers]
product_refs: [PE-BZS-002]
source_refs:
  - "Founder decisions, 2026-09-13: discard V1 data; retain .NET 8 through the pilot"
  - "Founder decisions, 2026-09-14: disposable test deployment/database; follow Medhportal model-sync and ClientWS file-serving conventions"
  - "Founder decisions, 2026-09-16: adopt 'The Pure River Stone' brand identity, circadian/neuroaesthetic color system, and purge legacy alternative-medicine theme tokens"
acceptance_refs: [PAC-001, PAC-002, PAC-003, PAC-004, PAC-005, PAC-006, PAC-007, PAC-008, PAC-009, PAC-010, PAC-011, PAC-012, PAC-013, PAC-014, PAC-015, PAC-016]
repositories: [biozenses-db, biozenses-api, biozenses-web]
implementation_refs:
  - biozenses-db@516b1fb
  - biozenses-api@3d3e3d7
  - biozenses-api@5db60e0
  - biozenses-api@bc72044
  - biozenses-web@c6b223c
  - biozenses-api@4dca29cc72438c387e5b26ad0650282c3ecb98d6
  - biozenses-api@34e010e696c31fc2c8e21368d1423a41cc480158
  - biozenses-db@fa14c8851751c70809d25ae687921c65c618ff64
  - biozenses-web@13b56b08914b258b64a121509c2d7c2786c448b2
created: 2026-09-13
last_reviewed: 2026-11-27
---

# TS-BZS-002: B2C Foundation, Clean Database, And Bilingual Catalog

## Summary

Replace the inherited company, employee, biological-analysis and generated-meditation product with the smallest B2C foundation required by [PE-BZS-002](../../product/specs/PE-BZS-002-mobile-first-mindfulness-mvp.md): the current Identity schema, one account profile, a bilingual practice catalog, simple local file serving, and minimal Angular account/catalog pages.

Simultaneously, execute the visual refoundation of Biozenses: adopt the official **"The Pure River Stone"** brand mark (G2 superellipse river stone with somatic breath wave and subtle lowercase 'b'), clean typography (*Plus Jakarta Sans* headings, *Manrope* body), and the circadian neuroaesthetic color palette (**Soft Sand `#FCF9F3`**, **Sage Green `#3D664F`**, **Warm Clay `#C86D51`**, **Twilight Dusk `#2C4A63`**, **Slate Obsidian `#1A1E1B`**), completely purging legacy alternative-medicine annotations and generic spa icons.

The current application and test database are disposable. No migration, backfill, compatibility layer or legacy-session support is required. The founder accepts a coordinated replacement of the test database and deployed test application when execution is explicitly requested.

Keep `net8.0`. Player, history, recommendations, payments, timers, reminders and final audio production follow in later specifications.

## Product Mapping

| Product criteria | Technical mapping | Status in this slice |
|---|---|---|
| PAC-001 | TAC-004, TAC-006 | Partial: Free catalog/content entry only; player/completion follows later |
| PAC-002 | TAC-003, TAC-006 | Partial: account and preferences only; continuity records follow later |
| PAC-003 | Explicit exclusion | Player, interruption recovery and Wake Lock follow later |
| PAC-004 | TAC-004, TAC-006 | Partial: ES/EN catalog and account; subscription copy follows later |
| PAC-005 | TAC-006 | Partial: mobile catalog/account foundation, brand identity and shell; first practice and subscription follow later |
| PAC-006 | TAC-001, TAC-005 | Partial: Free/Premium metadata and protected-content boundary; entitlement and timer follow later |
| PAC-007 | TAC-001, TAC-004; asset release gate | Catalog structure is implemented here; final ES/EN files remain a release gate |
| PAC-008, PAC-009, PAC-010 | Explicit exclusion | Payments, subscription lifecycle and recovery follow later |
| PAC-011 | TAC-001, TAC-004 | Partial: situation metadata only; recommendation/favorites follow later |
| PAC-012 | TAC-003 | Partial: private profile isolation only; other records/lifecycle follow later |
| PAC-013, PAC-014, PAC-015 | Explicit exclusion | Reporting, reminders and timer follow later |
| PAC-016 | Asset release gate | Filenames/publication state are prepared; final ElevenLabs work remains founder delivery |

## Current-State Evidence

This section and the implementation plan retain the historical delivery snapshot. The final status and subsequent founder confirmation are recorded in Completion Evidence and the 2026-11-27 closure section below.

Inspected and verified locally on 2026-09-16. Implementation is committed across the three repositories; PostgreSQL fresh-schema and scaffold execution remain pending.

| Boundary | Evidence | Classification |
|---|---|---|
| Framework | `.saas/framework` resolves to framework 0.6.0 at `4d72269f0edebad501f991b87a19adf041547cd2` | Observed |
| DB | `biozenses-db@516b1fb` defines C-DB schema (`tbl_practices`, `tbl_practice_contents`, `tbl_user_profiles`), seeds 19 practices / 38 contents, and builds deterministically via `scripts/Build-Schema.ps1` | Implemented; PostgreSQL execution pending |
| API | `biozenses-api@3d3e3d7`, `5db60e0`, and `bc72044` implement C-SYNC and C-AUTH/C-API, SQLite-backed integration coverage, file storage, deployment configuration, and current documentation | Implemented; PostgreSQL scaffold execution pending |
| Web | `biozenses-web@c6b223c` implements C-WEB, "The Pure River Stone" brand identity, circadian theme, `/today`, `/explore`, `/profile`, `/sign-in`, `/register`, purged legacy tokens, and 38 passing Karma tests | Implemented and locally verified |
| Brand Identity | Refinement "The Pure River Stone" benchmarked against global leaders (Open, Calm, Balance) and approved by founder on 2026-09-16 | Approved |
| Test deployment | The .NET 8 workflow deploys on `master`, replaces application files and checks `/health/ready` | Observed |

## Target Behavior

An anonymous visitor selects ES or EN, encounters a serene, high-fidelity experience anchored in the official **"The Pure River Stone"** visual identity and circadian palette, browses active catalog metadata, and retrieves only published Free content. A person can register, sign in, restore the current session and update only their own profile preferences. Premium metadata is public, but Premium content remains unavailable until a later server-side entitlement specification. The disposable database is rebuilt first, the API model is regenerated from it, and the Angular application consumes only the contracts below.

## Scope

Included: fresh PostgreSQL schema/seed, EF Core 8 scaffold, register/login/profile, public catalog, Free files, protected Premium files, minimal ES/EN Angular routes, "The Pure River Stone" vector brand assets (mark, logo lockup, favicon, PWA icons), circadian theme token cleanup, and removal of company/tenant/analysis/OpenAI state.

Excluded: .NET 10, player, Wake Lock, recommendations, activity/history, subscriptions, payments, reminders, reporting, timer, uploads/CMS, runtime AI, production audio generation and V1 preservation.

## Architecture

```text
DB DDL/seed -> disposable PostgreSQL -> EF scaffold -> .NET 8 API -> Angular
                                                    -> FileStorage:RootPath
```

The database owns the schema; EF migrations are not used. Catalog data is global, profiles belong to the authenticated Identity user, and there is no tenant/company context.

## Contracts

### C-DB: Minimal Schema

Keep `tables/identity/create_identity_tables.sql` structurally compatible with the current ASP.NET Core Identity 8 tables: same tables, columns, indexes and internal referential behavior. Do not add Premium roles, company columns or application-owned audit/soft-delete columns to Identity.

Replace all legacy public tables with only:

| Table | Columns |
|---|---|
| `user_profiles` | `id integer GENERATED ALWAYS AS IDENTITY` PK; `user_id varchar(450)` unique/FK to Identity; `display_name varchar(100)`; `preferred_locale varchar(2)` (`es/en`); nullable `preferred_duration_minutes smallint` (`3/5/10`); `is_active boolean`; `created_at timestamptz`; `created_by varchar(450)`; nullable `updated_at timestamptz`; nullable `updated_by varchar(450)` |
| `practices` | `id integer GENERATED ALWAYS AS IDENTITY` PK; `catalog_key varchar(64)` globally unique; `access_level varchar(7)` (`free/premium`); `duration_seconds integer > 0`; nullable `situation_key varchar(32)`; `sort_order smallint >= 0`; `is_active boolean`; `created_at timestamptz`; `created_by varchar(450)`; nullable `updated_at timestamptz`; nullable `updated_by varchar(450)` |
| `practice_contents` | `id integer GENERATED ALWAYS AS IDENTITY` PK; `practice_id integer` FK; `locale varchar(2)` (`es/en`); `title varchar(200)`; `description text`; `audio_file varchar(255)`; `text_file varchar(255)`; `is_published boolean`; `is_active boolean`; `created_at timestamptz`; `created_by varchar(450)`; nullable `updated_at timestamptz`; nullable `updated_by varchar(450)` |

All non-nullable fields listed above are `NOT NULL`. `is_active` is `NOT NULL DEFAULT true`; `is_published` is `NOT NULL DEFAULT false`; and `created_at`/`created_by` are `NOT NULL`. The backend validates nonblank display names, catalog keys, titles, descriptions and file paths; supported locales, access levels and situation keys; positive duration; non-negative sort order; preferred durations; and cross-field audit consistency. Public DDL does not use `CHECK` constraints. `user_id`, `catalog_key`, and `(practice_id, locale)` are unique across active and inactive rows, so restoration never creates a duplicate identity or catalog entry. Add an index on `practice_contents(locale, practice_id)` for the public locale query.

`catalog_key` is a stable, unlocalized, lowercase ASCII kebab-case identifier matching `^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`. The API validates this format at every future catalog-ingestion or administration boundary; this foundation has no catalog-write route, and PostgreSQL does not enforce the format with a regex constraint. The V2 canonical keys are `intro-01` through `intro-07`, `situation-before-meeting`, `situation-between-tasks`, `situation-end-workday`, `situation-prepare-rest`, `focus-01` through `focus-04`, and `unwind-01` through `unwind-04`. Access level, locale, title, date, and version never form part of the key. `sort_order`, not a numeric suffix, controls presentation order. A published key is immutable; a materially new editorial identity receives a new key.

Public FKs are schema-qualified and use `ON DELETE NO ACTION ON UPDATE NO ACTION`; Identity retains its current internal cascades. Every public table has the mandatory identity, soft-delete and four audit fields. The API is the sole writer of audit values: registration uses the newly created Identity user ID, later user actions use the authenticated Identity user ID, and deterministic catalog seeds use `seed:catalog`. IDs are internal and are not serialized in this slice; `catalog_key` remains the stable public catalog identity. Do not add UUID requirements, a situations table or an assets table.

`data/catalog.sql` seeds the epic's 19 keys in its displayed order, 11 Free/8 Premium, 6,060 seconds, and 38 ES/EN content rows. Use the epic's working titles and purposes to derive concise ES/EN draft descriptions, plus deterministic filenames. The drafts need not be separately approved to build or seed the catalog, but they are not release-approved metadata and remain unpublished until founder editorial acceptance:

```text
practices/<catalog-key>/<locale>.mp3
practices/<catalog-key>/<locale>.txt
```

All rows start active and unpublished. Filenames are human-readable; UUID filenames add no value to this fixed catalog. A generic seed rerun must not reactivate rows or overwrite deliberate publication, audit, or inactive-state changes. A published row is changed deliberately rather than overwritten by a generic seed rerun.

Each practice has at most one situation: the four standalone practices use their matching situation, `focus-*` uses `between-tasks`, `unwind-*` uses `end-workday`, and `intro-*` uses null. Recommendation/filtering is not implemented here.

`scripts/Build-Schema.ps1` concatenates the authoritative DDL into `scripts/core/create_all_tables_v1.sql` without connecting to PostgreSQL. The explicitly selected disposable test DB may be dropped and rebuilt from it; no V1 data backup is required.

The public API reads only active rows. This phase has no profile/account deactivation endpoint, restoration workflow, automated purge or hard deletion; profiles are retained until a future approved lifecycle specification defines those behaviors. Any future account deletion must handle the profile before Identity and must not change Identity cascades implicitly. Catalog rows likewise have no delete, restore or purge API: inactive rows remain retained, seed reruns never reactivate them, and hard deletion requires a later approved catalog change. Rebuilding an explicitly identified disposable test database is a separately authorized environment operation, not application-record lifecycle behavior.

### C-SYNC: Medhportal-Style Scaffold

Adapt Medhportal's proven workflow:

- `scripts/Sync-DatabaseModel.ps1` runs scaffold with `--schema public`, `--force` and `--no-onconfiguring`.
- Pin EF Core 8 tooling in `.config/dotnet-tools.json`; retain `net8.0`.
- Entities: `Biozenses.Domain/Entities`, namespace `Biozenses.Domain.Entities`.
- Context: `Biozenses.Infrastructure/Persistence/Contexts/ApplicationDbContext.cs`, namespace `Biozenses.Infrastructure.Persistence.Contexts`.
- T4: `Biozenses.Infrastructure/CodeTemplates/EFCore`; it also regenerates `Biozenses.Application/Common/Interfaces/IApplicationDbContext.cs` like Medhportal.
- The generated partial context inherits `IdentityDbContext<ApplicationUser>`, implements `IApplicationDbContext`, calls `base.OnModelCreating` and then `OnModelCreatingPartial`.
- `ApplicationDbContext.Identity.cs` is the non-generated partial that maps Identity. Add other partials only for concrete needs.
- Do not use `Generated` in folders, namespaces or class names.

The script takes explicit host/port/database/user and a secure password, emits no connection string, and stops when its target paths contain unrelated changes. Delete stale legacy entity files in the same API task and review `git diff`. A second unchanged scaffold run produces no diff.

The application regeneration entry described in C-SYNC above is superseded for the five adopted model files by [TS-BZS-006](TS-BZS-006-modelgen-application-adoption.md): guarded offline toolkit Plan/Apply with ownership, backup and regression gates. The original EF scaffold remains a separately reviewed PostgreSQL comparison workflow. Offline generator parity alone does not satisfy PostgreSQL/scaffold evidence; the founder confirmed the remaining step-2 checks on 2026-11-27 as recorded below.

### C-AUTH And C-API

Keep Identity password hashing and current backend password validation. Register with `{email,password,displayName,preferredLocale}`; email is also the Identity username. Do not accept company, tenant, sex, handedness, tier or a separate username.

Create Identity user and profile in one PostgreSQL transaction. Duplicate email returns `409`. JWT keeps issuer, audience, lifetime, subject and JTI, adds `bzs_contract=2`, and contains no company/Premium claim. Old tokens fail. Profile reads/writes always use the authenticated subject. Follow `biozenses-api/docs/CODING_STANDARDS.md` for validation and `ProblemDetails`; add no custom request-size or registration rate limit.

This slice creates only four HTTP controllers. `SessionController` represents the validated current authentication session and returns the current user DTO; `ProfileController` owns persistent preferences for that authenticated account. No controller accepts an owner identifier from the client.

| Controller | Route | Access/result |
|---|---|---|
| `AuthController` | `POST /api/auth/register` | Anonymous; `201 AuthSessionResponse` |
| `AuthController` | `POST /api/auth/login` | Anonymous; `200 AuthSessionResponse` |
| `SessionController` | `GET /api/session` | Bearer; `200 ProfileResponse` |
| `ProfileController` | `PUT /api/profile/preferences` | Bearer; `200 ProfileResponse` |
| `PracticesController` | `GET /api/practices?locale=es` | Anonymous; `200 PracticeMetadataResponse[]` ordered by `sortOrder` |
| `PracticesController` | `GET /api/practices/{catalogKey}?locale=es` | Anonymous; `200 PracticeMetadataResponse` |
| `PracticesController` | `GET /api/practices/{catalogKey}/content?locale=es` | Free anonymous; `200 PracticeContentResponse`; Premium protected |

The authoritative wire DTOs are:

| DTO | Fields |
|---|---|
| `RegisterRequest` | `email: string`, `password: string`, `displayName: string`, `preferredLocale: "es" or "en"` |
| `LoginRequest` | `email: string`, `password: string` |
| `AuthSessionResponse` | `accessToken: string`, `expiresAtUtc: string` (UTC ISO 8601), `profile: ProfileResponse` |
| `ProfileResponse` | `email: string`, `displayName: string`, `preferredLocale: "es" or "en"`, `preferredDurationMinutes: 3, 5, 10, or null` |
| `UpdatePreferencesRequest` | `displayName: string`, `preferredLocale: "es" or "en"`, `preferredDurationMinutes: 3, 5, 10, or null` |
| `PracticeMetadataResponse` | `catalogKey: string`, `locale: "es" or "en"`, `title: string`, `description: string`, `durationSeconds: number`, `accessLevel: "free" or "premium"`, `situationKey: string or null`, `contentAvailable: boolean` |
| `PracticeContentResponse` | `catalogKey: string`, `locale: "es" or "en"`, `transcript: string`, `audioUrl: string` |

Requests and responses use JSON camelCase and never serialize EF entities or internal IDs. Catalog `locale` is optional and defaults to `es`; unsupported locales and malformed catalog keys return `400`. The web always sends its selected locale explicitly.

There is no logout endpoint: this JWT-only slice logs out by removing `bzs.v2.auth` and account-scoped frontend state. There is no `FilesController` or catalog-administration controller. Free audio is served from the configured read-only `/content` static path; `PracticesController` remains the protected-content boundary.

Metadata returns localized title/description, duration, access, situation and `contentAvailable`; availability requires `is_published` and both files to exist.

Follow ClientWS with one setting: `"FileStorage": { "RootPath": "" }`. Files live outside the deployed application:

```text
<RootPath>/public/practices/...   # mapped read-only at /content
<RootPath>/private/practices/...  # never mapped as static files
```

`audio_file` and `text_file` are paths relative to the public/private root selected by `access_level`; no request supplies a filesystem path. API file reads normalize the resolved path and verify that it remains below the selected root.

Free content returns transcript text and a `/content/...` audio URL. Premium metadata exposes no filenames. Premium requests use only `Authorization: Bearer <JWT>`; never trust `X-Premium`, query flags or client state. All accounts are Free in this specification, so Premium returns `401` without a valid token and `403` with a valid Free token. A later subscription spec resolves paid entitlement server-side.

Missing, inactive, draft or physically absent content returns `404`. API errors use the repository's RFC 9457-compatible `ProblemDetails` with stable `errorCode` and privacy-safe `traceId`: invalid input is `400`, invalid credentials or token/session is `401`, a Free account requesting Premium content is `403`, missing catalog/content is `404`, duplicate normalized email/username is `409`, and unexpected failures are sanitized `500`. Static `/content` misses return ordinary `404` and never expose directory listings.

### C-WEB

Provide `/today`, `/explore`, `/profile`, `/sign-in` and `/register`. Visitors browse real metadata; Profile edits display name, locale and preferred duration. Do not show nonworking Begin, Buy, history, timer or subscription actions.

Use one small ES/EN dictionary, typed services, loading/empty/error/retry states, visible focus and a usable 360px layout. Store `bzs.v2.auth` and `bzs.v2.locale`; remove only known legacy keys such as `bz_jwt` and `biozenses-theme`.

#### Brand Identity And Design System Integration

1. **Brand Vector Assets (`public/branding/` & `public/`)**:
   - `public/branding/pebble-mark.svg`: The canonical *Pure River Stone* standalone vector mark. Features G2 superelliptic curvature, boolean negative-space breath wave cutout, and a 3-stop harmonic gradient (Sage `#3D664F` -> Mist `#6E957D` -> Warm Clay `#C86D51`).
   - `public/branding/biozenses-logo.svg`: Horizontal brand lockup combining the *Pure River Stone* mark with the lowercase `biozenses` wordmark in *Plus Jakarta Sans* with balanced tracking.
   - `public/favicon.svg` and `public/favicon.ico`: Micro-optimized 16px/32px favicon ensuring crisp silhouette recognition across crowded browser tabs.
   - PWA Application Icons: `public/icon-192.png`, `public/icon-512.png`, and `public/apple-touch-icon.png` centered on Soft Sand (`#FCF9F3`) squircle background.

2. **Circadian & Neuroaesthetic Theme Tokens**:
   - Clean `src/material-theme.scss` completely, purging all obsolete alternative-medicine annotations ("Chinese Medicine", "5 Laws", "Biodecoding").
   - Configure Material M3 baseline: Surface/Background = `#FCF9F3`, Primary = `#3D664F`, Accent/Tertiary = `#C86D51`.
   - Wire `src/styles.scss` semantic CSS variables to the Circadian Quiet Luxury system:
     - **Day / Matutino (Soft Sand `#FCF9F3`)**: `--color-surface: #FCF9F3`, `--color-primary: #3D664F` (Sage Green), `--color-accent: #C86D51` (Warm Clay), `--color-on-surface: #1C1C18` (Charcoal).
     - **Night / Nocturno (`.dark` / Slate Obsidian `#1A1E1B`)**: `--color-surface: #1A1E1B`, `--color-primary: #5C856E` (Soft Sage), `--color-accent: #DE8E75` (Muted Terracotta), `--color-on-surface: #EBE6DC`.

3. **Header & Navigation Refoundation**:
   - In `main-layout.component.html`, deprecate and remove the generic Material `spa` button.
   - Embed the responsive *Pure River Stone* SVG mark alongside the refined `biozenses` typography.
   - Include a discreet, accessible ES/EN language toggle and day/night theme toggle with visible keyboard focus indicators.

### C-CONFIG And Test Deployment

Remove unused OpenAI settings, secrets, packages and registrations from application configuration and `deploy.yml`. Keep only current connection, JWT, CORS/logging and `FileStorage:RootPath`; use `/var/www/biozenses-content` unless inspected server configuration supplies another explicit path.

Keep the existing automatic .NET 8 deployment. Do not disable it for V2: when a reviewed push is explicitly requested, replacing the disposable test application is accepted. Coordinate the destructive test rollout DB -> API -> web and identify the exact database before dropping it.

## Security And Privacy

- Identity/profile are private; metadata is public. A bearer token establishes identity only, never Premium.
- Premium files remain outside the public static root.
- Failed registration rolls back both Identity and profile.
- API catalog/profile queries exclude inactive rows; inactive rows are restored only through an approved lifecycle.
- Expired/legacy/missing-account tokens return `401` and clear frontend account state.
- Client owner/tier fields grant nothing; missing files never produce fabricated URLs.
- Do not log passwords, JWTs, connection strings or private DTOs.

## Failure And Recovery

| Failure | Behavior | Retry/idempotency |
|---|---|---|
| Invalid request or locale/key format | `400 ProblemDetails`; no state change | Correct input before retry |
| Invalid credentials, token or missing/inactive session profile | `401 ProblemDetails`; frontend clears account state | User may sign in again |
| Free account requests Premium content | `403 ProblemDetails`; no filename/content disclosure | Do not retry without a future valid entitlement |
| Missing/inactive/draft catalog row or absent file | `404 ProblemDetails`; no fabricated URL | Retry only after publication/file repair |
| Duplicate normalized email/username | `409 ProblemDetails`; registration transaction rolls back | Use another email or sign in |
| Database/infrastructure failure during registration | Sanitized `500`; Identity and profile both roll back | Safe to retry after recovery |
| Catalog seed rerun | Existing rows, audit, publication and inactive state are preserved | Safe and idempotent by stable key |

## Technical Acceptance Criteria

| ID | Given/when | Expected result | Evidence |
|---|---|---|---|
| TAC-001 | Given an empty disposable PostgreSQL database, when bootstrap and catalog seed run twice | Current Identity plus only three public tables exist with required IDs/audit/active fields, primary keys, unique constraints, indexes and foreign keys; counts remain 19/38, 11/8 and 6,060 seconds without overwriting deliberate state | Fresh-schema, relational-constraint and count queries |
| TAC-002 | Given the fresh schema, when the pinned scaffold runs twice | Domain entities, partial Identity-aware context and Application interface are stable and contain no legacy domain; second run has no diff | Scaffold diff and `net8.0` solution build |
| TAC-003 | Given two accounts, when each registers, signs in, restores `/api/session`, updates preferences and logs out locally | Registration creates Identity/profile atomically, each account sees only its profile, invalid/old tokens fail, and logout removes only known client state | API integration and frontend auth-state tests |
| TAC-004 | Given ES/EN active catalog rows and published Free fixtures, when metadata/content is requested | Localized metadata is ordered and accurate; Free transcript/audio are returned; inactive, draft, missing-row or missing-file content returns `404` | Catalog, file and API contract tests |
| TAC-005 | Given anonymous, valid Free and client-tampered requests, when Premium content or file paths are requested | Anonymous receives `401`, Free receives `403`, client tier grants nothing, and private files are unreachable from `/content` | HTTP authorization and static-file checks |
| TAC-006 | Given supported mobile and desktop viewports, when catalog/account journeys run in ES and EN | Angular uses the real API, renders the approved *Pure River Stone* branding and circadian theme tokens without legacy alternative-medicine copy or generic `spa` icons, handles loading/empty/error/retry, and passes 360px layout and focus accessibility checks | Component tests, production build, visual asset inspection, and walkthrough |

## Implementation Plan

| Task | Repository/path | Goal and governing contract | Depends on | Satisfies | Verification |
|---|---|---|---|---|---|
| TASK-001 | `biozenses-db/tables`, `data`, `scripts` | Replace legacy public DDL with C-DB and generate the bootstrap/seed (`516b1fb`); applying it to PostgreSQL remains pending | None | TAC-001 | Build schema, apply to empty PostgreSQL, seed twice, run schema/count/constraint queries and `git diff --check` |
| TASK-002 | `biozenses-api/.config`, `scripts`, `Biozenses.Domain`, `Biozenses.Application`, `Biozenses.Infrastructure`, `Biozenses.Api`, `Biozenses.Test` | Implement C-SYNC and C-AUTH/C-API; remove legacy/OpenAI code/config; keep thin controllers, CQRS, partial context and typed errors (`3d3e3d7`, `5db60e0`, `bc72044`) | TASK-001 | TAC-002, TAC-003, TAC-004, TAC-005 | Restore tools, scaffold twice, build/test `biozenses-api.slnx`, inspect OpenAPI and generated diff |
| TASK-003a | `biozenses-web/public`, `src/material-theme.scss`, `src/styles.scss` | Deliver *The Pure River Stone* SVG assets (`pebble-mark.svg`, `biozenses-logo.svg`, `favicon.svg`, PWA icons) and purge legacy alternative-medicine tokens into Circadian CSS variables (`c6b223c`) | TASK-002 | TAC-006 | Vector syntax inspection, theme compilation, and visual render checks |
| TASK-003b | `biozenses-web/src/app/layout` | Implement refreshed responsive Main Layout and Bottom Nav featuring the *Pure River Stone* mark, `biozenses` wordmark, ES/EN switcher, and Day/Night toggle (`c6b223c`) | TASK-003a | TAC-006 | Component tests, keyboard navigation, and responsive 360px layout tests |
| TASK-003c | `biozenses-web/src/app/features/auth`, `features/profile`, `core` | Implement B2C auth and profile views (`/sign-in`, `/register`, `/profile`) with atomic session handling, preference updates, and legacy storage cleanup (`c6b223c`) | TASK-003b | TAC-003, TAC-006 | Headless tests, auth session flow, error/problem-details handling |
| TASK-003d | `biozenses-web/src/app/features/today`, `features/explore`, `core/practices`, `routes` | Implement B2C practice discovery (`/today`, `/explore`) consuming real metadata, ordered by `sortOrder`, with loading/empty/error states and Free content access (`c6b223c`) | TASK-003c | TAC-004, TAC-006 | Angular build, route walkthrough, and bilingual verification |
| TASK-004 | Workspace docs plus `biozenses-api/.github/workflows/deploy.yml` | Run cross-repository regression/smoke checks, update runbooks/evidence and deploy the disposable DB/API/web only when explicitly requested | TASK-001, TASK-002, TASK-003 | TAC-001, TAC-002, TAC-003, TAC-004, TAC-005, TAC-006 | Workspace validation, all repository gates, `/health/ready`, public/private file probes and browser smoke journey |

## Verification Plan

```text
Workspace: npm ci; npm run validate
DB: Build-Schema.ps1; psql -v ON_ERROR_STOP=1; seed twice; verify counts
API: dotnet tool restore; Sync-DatabaseModel.ps1 twice; dotnet build biozenses-api.slnx; dotnet test biozenses-api.slnx
Web: npm test -- --watch=false --browsers=ChromeHeadless; npm run build
All repositories: git diff --check
```

Walk through fresh DB -> catalog -> anonymous ES/EN -> two isolated accounts -> reload/logout/old-token rejection -> Free fixture -> Premium denial. Tests use local fixtures and no paid/external provider.

## Rollout, Decisions And Risks

- The current server/database are disposable test infrastructure, not a retained pilot baseline.
- After explicit execution authorization, replace the named DB, then deploy compatible API and web. Preserve the external content directory.
- Deployment acceptance requires `/health/ready`, public Free file access, denied private-file access, representative ES/EN catalog responses and sanitized service logs.
- Rollback redeploys matched earlier code and rebuilds its disposable schema; no legacy data recovery is promised.
- Before retaining the first pilot account, stop destructive resets and adopt forward migrations/recovery.
- Retain .NET 8; review on 2026-10-30 before support ends 2026-11-10. This spec assigns no .NET 10 work.
- Asset release gate for PAC-007/PAC-016: final ES/EN files remain founder work. Seed their names now and publish only after all referenced files exist and founder editorial/narration acceptance is recorded; this gate is separate from technical implementation completion.
- There are no unresolved product decisions. Exact connection values and EF 8 patch versions are normal TASK-001/002 inputs.

## Completion Evidence

| Criterion | Source state and evidence | Result |
|---|---|---|
| TAC-001 | `biozenses-db@516b1fb`; deterministic bootstrap evidence plus founder confirmation on 2026-11-27 that step 2 (fresh PostgreSQL, repeated seed, counts, relations and uniqueness) was verified | Confirmed by founder; runtime logs were not supplied or independently rerun during closure |
| TAC-002 | `biozenses-api@4dca29c`; pinned EF comparison and adopted offline workflow; founder confirmation on 2026-11-27 covers the remaining step-2 PostgreSQL/model correspondence checks | Confirmed by founder; exact database/build identifiers and scaffold logs were not supplied |
| TAC-003 | `biozenses-api@bc72044` API integration tests and `biozenses-web@c6b223c` auth/profile component tests | Pass |
| TAC-004 | `biozenses-api@bc72044` localized catalog/content integration tests and file-storage unit tests | Pass |
| TAC-005 | `biozenses-api@bc72044` anonymous, Free, forged-claim and static-file integration tests | Pass |
| TAC-006 | `biozenses-web@c6b223c`; 38 Karma tests, production build, asset inspection, and 360 px light/dark browser walkthrough | Pass |

Local verification on 2026-09-16: API 19/19 tests, web 38/38 tests, Angular production build at 545.23 kB initial output, deterministic DB bootstrap generation, repository `git diff --check`, and workspace validation. No deployment or destructive database reset was performed.

## Founder Confirmation And Local Closure, 2026-11-27

The founder explicitly confirmed both previously proposed steps as verified: browser account/catalog journeys and the PostgreSQL/schema/model verification step, then requested local commits and closure. This is human confirmation, not a claim that the closure agent executed those runtime checks. The [closure evidence](../verification/foundation-closure.md) identifies the accepted source state, current hashes, historical automated results and evidence limits. Historical implementation used framework 0.6.0; closure adopts immutable framework 0.7.0 Draft at `83b5e888c4204fb39015dd0c09bbf10a63e18461` without changing product scope.

Player, subscription delivery, final content acceptance, runtime migration, binary distribution and deployment remain separate work. This closure does not accept the complete PE-BZS-002 epic or authorize a release.

## Archive Record

- Completion date: 2026-11-27.
- Confirmation basis: source-attributed automated evidence plus explicit founder confirmation of steps 1 and 2 on 2026-11-27.
- Original source path: `engineering/specs/TS-BZS-002-b2c-foundation-clean-database-bilingual-catalog.md`.
- Limitations: PostgreSQL/browser results are founder-confirmed without supplied runtime logs or exact environment/build identifiers. No database operation, browser journey, deployment or server smoke test was independently performed during closure.

## Governing Sources

- [Technical Spec standard](../../.saas/framework/standards/technical/TECHNICAL_SPEC_STANDARDS.md), [.NET 8 profile](../../.saas/framework/standards/backend/DOTNET_8_LEGACY_PROFILE.md) and [PostgreSQL baseline](../../.saas/framework/standards/database/POSTGRESQL_BASELINE.md).
- [API coding standards](../../biozenses-api/docs/CODING_STANDARDS.md), [database standards](../../biozenses-db/docs/DATABASE_STANDARDS.md), [web coding standards](../../biozenses-web/docs/CODING_STANDARDS.md) and [visual standards](../../biozenses-web/docs/VISUAL_STANDARDS.md).
