# ADR-0007: Photo masters committed, generated variants not committed

- **Status:** Proposed (to be measured in Spike S2)
- **Date:** 2026-11-14

## Context
Many real photos exist. Generated variants (AVIF + WebP at several widths) can total tens of MB per hundred photos. Hosts need either the generated files or the ability to generate them.

## Decision
- Commit **masters** (`assets/photos/<collection>/<id>.jpg`, ~≤3200 px long edge, reasonable JPEG quality). Never commit unprocessed phone originals; keep a separate off-repo archive.
- Do **not** commit generated variants or the manifest; generate them in `predev`/`prebuild` with a content-hash cache.
- `check-images` runs in CI to validate registry ↔ masters consistency.

## Alternatives considered
- Commit generated output: faster host builds; much larger repo and noisy diffs.
- Git LFS or object storage for masters: reasonable at larger scale; adds tooling.

## Consequences
- The build host must run Node and `sharp`; cold builds may be slow (measure in S2).
- Repository stays lean and diffs readable.

## Revisit when
Cold build > ~5 minutes, host forbids the build step, or masters exceed a comfortable repo size.
