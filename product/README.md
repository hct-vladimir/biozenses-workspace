---
id: BZS-PRODUCT-GUIDE-001
type: product-guide
document_id: BZS-PRODUCT-GUIDE-001
version: 0.1.0
status: Draft
owner: BZS product maintainers
created: 2026-09-02
last_reviewed: 2026-09-02
---

# Biozenses Product

This directory is the single system of record for Biozenses product intent.

- `drafts`: discovery notes that do not authorize implementation.
- `specs`: Product Epics and other approved or evolving product artifacts.
- `archive`: rejected, retired, or superseded artifacts retained for traceability.

Product artifacts use stable `PE-BZS-NNN` identifiers. Implementation details belong under [`engineering`](../engineering/README.md). Follow [`AGENTS.md`](../AGENTS.md) and the standards resolved through [`.saas/framework`](../.saas/framework/README.md).

## Current pre-spec product decision

The MVP is B2C, single-tenant, and multi-user. Private data is owned by the authenticated user, while catalogs are global. Organizations, memberships, tenant switching, and collaboration between users are out of scope. The implementation repositories retain inherited multitenant concepts as migration debt; a later Technical Spec must define their retirement. This decision does not authorize schema, API, or frontend changes.

Implementation repositories:

- [`biozenses-web`](../biozenses-web)
- [`biozenses-api`](../biozenses-api)
- [`biozenses-db`](../biozenses-db)
