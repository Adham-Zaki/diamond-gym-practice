# ADR-0004: Trailing slash and canonical URL policy

- **Status:** Proposed
- **Date:** 2026-11-14

## Context
The Arabic page is `/ar`. Static hosts differ on how they map `/ar` to files: with `trailingSlash: false`, Next emits `ar.html`, which some hosts serve at `/ar` and others do not without rewrite rules. Provider neutrality requires an output layout that works everywhere.

## Decision
Set `trailingSlash: true` so output is `out/ar/index.html`, which every static host resolves for `/ar/`. The canonical Arabic URL is `https://<domain>/ar/`. Hosts redirect `/ar` → `/ar/` (ADR-0011). The English homepage remains `/`.

## Alternatives considered
`trailingSlash: false` with canonical `/ar`: cleaner-looking, but relies on host-specific `.html` resolution.

## Consequences
- Canonical, hreflang, sitemap, OG URLs, and internal links all use `/ar/`.
- Anchors append as `/ar/#section`.
- The owner-specified `/ar` still works through the redirect.

## Revisit when
The chosen host reliably serves extensionless routes and the owner prefers `/ar` without a trailing slash.
