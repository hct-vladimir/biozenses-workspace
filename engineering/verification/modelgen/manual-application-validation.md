---
id: BZS-MODELGEN-MANUAL-VALIDATION
type: verification-guide
status: Draft
last_reviewed: 2026-11-27
---

# Frontend Acceptance After Modelgen Adoption

Automated backend checks cover compilation, model/API compatibility and SQLite HTTP integration. This founder-operated check adds real browser/API/PostgreSQL evidence for existing journeys under [TS-BZS-006](../../archive/TS-BZS-006-modelgen-application-adoption.md). It does not certify unimplemented player/subscription features or a fresh database scaffold.

Use the existing development setup and its current database/content. Restart the API from the changed checkout before testing; an already-running process retains its old compiled model. From biozenses-api the documented local command is `dotnet run --project Biozenses.Api/Biozenses.Api.csproj --launch-profile http`. Start the frontend with its usual development command and confirm requests reach the restarted API. Do not reset the database or deploy as part of this check.

| Journey | Expected result |
|---|---|
| Anonymous Today/Explore in ES and EN | Existing catalog, localized metadata, ordering and availability behave as before |
| Existing Free content entry | Published available content loads; missing/draft/inactive content follows the existing unavailable behavior |
| Register a disposable test account | Registration succeeds and creates the current profile; duplicate email shows the existing error |
| Sign out, sign in, reload browser | Session restores correctly; profile remains the authenticated account's profile |
| Change display name, locale and duration, then reload | Preferences persist; the Identity email stays unchanged |
| Switch between two disposable accounts | Each account sees its own saved preferences; sign-out clears account state |
| Existing Premium boundary | Anonymous/Free users cannot retrieve Premium content; no newly working subscription flow is implied |
| Existing error states | Wrong credentials and unavailable content show the expected errors without sensitive internals |

Record date, API/web source revisions plus local working-tree state, environment, passing/failing journeys and short reproduction steps. Avoid passwords, tokens, real emails or personal content in evidence. On 2026-11-27 the founder confirmed this verification step as complete. The [closure record](../foundation-closure.md) records the accepted source and limitations: exact runtime/build identifiers and logs were not supplied, and the closure agent did not rerun the browser journey.

If adoption must be reversed, preserve current edits and use the explicit recovery UUID following the [backend runbook](../../../biozenses-api/tools/modelgen/README.md). Rebuild/restart the API after rollback. Never use a broad Git reset to discard unrelated work.
