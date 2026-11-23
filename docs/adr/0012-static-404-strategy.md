# ADR-0012: Static 404 strategy

- **Status:** Proposed (pending Spike S1)
- **Date:** 2026-11-14

## Context
With multiple root layouts and no top-level `layout.tsx`, a root `app/not-found.tsx` cannot render (no root layout). `global-not-found` is experimental (introduced in Next.js 15.4, behind `experimental.globalNotFound`).

## Decision
Ship a hand-authored `templates/404.html` (bilingual, inline CSS, links to `/` and `/ar/`, `noindex`) and copy it to `out/404.html` in `scripts/postbuild.mjs` (which also removes Next's generic `/404/` and `/_not-found/` copies). Spike S1 result (2026-11-15): with two root layouts Next still emits a generic English-only `out/404.html` that overrides `public/404.html`, so the post-build copy is required. Evaluate `experimental.globalNotFound` in Spike S1 and adopt it only if it behaves stably under export.

## Alternatives considered
Rely solely on the experimental flag; or add a catch-all route (conflicts with the routing design).

## Consequences
404 styling is maintained outside React and must be kept visually in sync manually. Host support for `404.html` is by convention and must be verified at host selection.

## Revisit when
`global-not-found` stabilizes or the chosen host handles 404 differently.
