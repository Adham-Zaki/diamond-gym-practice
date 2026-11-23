# ADR-0011: Host requirements specification instead of provider files

- **Status:** Accepted (D-05 principle); spec Proposed
- **Date:** 2026-11-14

## Context
Redirects, caching, compression, and security headers cannot live in `next.config` under static export, and provider-specific files would break neutrality.

## Decision
Document host requirements (see `docs/technical-architecture.md` §10) and apply them with the chosen host's own mechanism when selected: directory index resolution, `/ar` → `/ar/`, HTTPS and canonical-host redirects, `404.html` with a 404 status, compression, immutable caching for hashed assets, MIME types, and security headers including a CSP.

## Alternatives considered
Ship `_headers`/`vercel.json` now: violates D-05.

## Consequences
Deployment requires a one-time host configuration step and verification against the release checklist. Hosting choice is gated by this spec plus commercial-use terms, latency from Egypt, domain/TLS, and build-step support.

## Revisit when
A host is selected (add a deployment note, not repo-wide config), or a CSP strategy is decided (Spike S4).
