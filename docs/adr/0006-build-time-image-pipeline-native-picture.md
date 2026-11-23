# ADR-0006: Build-time image pipeline with native `<picture>`; no `next/image`

- **Status:** Proposed
- **Date:** 2026-11-14

## Context
Many real photos must be served as AVIF/WebP in responsive sizes with focal points and mobile crops, on any host (ADR-0002). The default Next image optimizer needs a server or a provider-specific loader, and `next/image` cannot easily emit both AVIF and WebP sources with art direction under static export.

## Decision
- An offline script (`scripts/build-images.mjs`, `sharp`) produces content-hashed AVIF and WebP variants at defined widths per profile, optional 4:5 mobile crops, tiny blur previews, dominant colours, and a manifest.
- `SmartImage` is a Server Component that renders `<picture>` with AVIF and WebP `<source>`s, a WebP `<img>` fallback, intrinsic `width`/`height` from the manifest, `sizes` per slot, and `object-position` from focal data.
- If a photo has no variants, `SmartImage` renders `ImagePlaceholder` at build time (no client JS, no `onError` flicker) and the release gate fails.
- EXIF/GPS metadata is stripped.

## Alternatives considered
- `next/image` + custom loader: works, but yields one format per element and adds configuration with no benefit once variants are pre-generated.
- Hosted image CDN: provider-specific and a recurring cost.

## Consequences
- Identical behaviour on any static host or Node host; zero client JS for images.
- The brief's wording "Next.js image optimization" is satisfied in intent (optimized, responsive, lazy images), not by the `next/image` component. Owner approval requested.
- Pipeline correctness is on us: validated by Spike S2 and unit/integration checks (`check-images`).

## Revisit when
Owner requires `next/image`; or a host-provided image service becomes attractive after hosting is chosen.
