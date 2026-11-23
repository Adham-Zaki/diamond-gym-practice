# ADR-0003: English at `/`, Arabic at `/ar`: two root layouts via route groups

- **Status:** Proposed (pending Spike S1)
- **Date:** 2026-11-14

## Context
Requirements (D-01…D-04): English default at `/`, Arabic at `/ar`, correct `lang`/`dir` for each, no forced redirect, localized metadata/hreflang, deployment neutrality. `<html lang dir>` must be correct in the server-rendered HTML.

## Decision
Use two root layouts through route groups and no top-level `app/layout.tsx`:
- `app/(en)/layout.tsx` + `page.tsx` → `/`
- `app/(ar)/ar/layout.tsx` + `page.tsx` → `/ar/`
Both pages render a shared `HomePage` with a `locale` prop.

## Alternatives considered
1. `[locale]` segment with `/` → `/en` redirect: violates D-01/D-03.
2. `[locale]` plus rewrite for `/`: needs middleware/proxy or host rewrites; not static, provider-specific.
3. Optional catch-all `[[...locale]]` as the single root layout: viable, gives soft navigation; root dynamic segment accepts arbitrary first-level paths and root `not-found` has no layout. Kept as fallback.
4. Client-side `lang`/`dir`: wrong in crawlers/screen readers/first paint.

## Consequences
- Fully static, no middleware, simplest correct `lang`/`dir`.
- Switching language between root layouts is a **full page load** (documented Next.js behaviour). The switcher preserves the hash. Acceptable for a one-page-per-locale site.
- A root `not-found.tsx` is not available without a top-level layout; see ADR-0012.

## Revisit when
Spike S1 fails; or the owner rejects the full-page-load language switch; or more routes/locales make a `[locale]` segment preferable.
