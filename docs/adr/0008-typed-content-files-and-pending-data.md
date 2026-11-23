# ADR-0008: Typed, validated content files and pending-data mechanism

- **Status:** Accepted (D-12, D-13); mechanism Proposed
- **Date:** 2026-11-14

## Context
Pricing, programs, hero, business info, and gallery data must be maintainable without touching components, and unconfirmed facts must never be invented.

## Decision
- All editable content lives in `src/content/*.ts` with Zod schemas (`schemas.ts`) parsed at build time.
- Unknown facts are `null` (or empty lists); the UI hides or degrades (no hours row, inquiry CTA instead of a price).
- A single photo registry (`photos.ts`) is the source of truth for every image; hero, programs, and gallery reference it.
- `scripts/check-launch.mjs` prints a Pending report; in release mode it fails if required-for-launch items remain (see `docs/project-register.md`).
- Business invariants live in schemas (e.g., one `main` hero slot, ≤1 featured plan, `originalPrice > price`).

## Alternatives considered
CMS or JSON editing UI: out of scope for V1; the schemas make a later CMS mapping straightforward.

## Consequences
Editing is safe and fast-failing. Content changes require a rebuild/redeploy, which is acceptable for a small static site.

## Revisit when
Non-technical staff need to edit content without developers.
