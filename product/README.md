---
id: BZS-PRODUCT-GUIDE-001
type: product-guide
document_id: BZS-PRODUCT-GUIDE-001
version: 0.1.1
status: Draft
owner: BZS product maintainers
created: 2026-09-02
last_reviewed: 2026-09-10
---

# Biozenses Product

This directory is the single system of record for Biozenses product intent.

- `drafts`: discovery notes that do not authorize implementation.
- `specs`: Product Epics and other approved or evolving product artifacts.
- `archive`: rejected, retired, or superseded artifacts retained for traceability.

Product artifacts use stable `PE-BZS-NNN` identifiers. Implementation details belong under [`engineering`](../engineering/README.md). Follow [`AGENTS.md`](../AGENTS.md) and the standards resolved through [`.saas/framework`](../.saas/framework/README.md).

## Current Product Decisions

The MVP is B2C, single-tenant, and multi-user. Private data is owned by the authenticated user, while catalogs are global. Organizations, memberships, tenant switching, and collaboration between users are out of scope.

No production or retained shared database exists. The persistence redesign starts from a clean schema, and inherited company/tenant structures plus local test data have no compatibility guarantee. No incremental migration or backfill is required before the first retained database baseline. Implementation of the reset and generated API model still requires an approved cross-repository Technical Spec.

Implementation repositories:

- [`biozenses-web`](../biozenses-web)
- [`biozenses-api`](../biozenses-api)
- [`biozenses-db`](../biozenses-db)
