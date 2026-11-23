# ADR-0010: Gallery grid algorithm and native `<dialog>` lightbox

- **Status:** Proposed
- **Date:** 2026-11-14

## Context
The gallery must scale from 5 to 50+ photos without redesign, with keyboard, swipe, and accessible behaviour, and minimal JavaScript.

## Decision
- A pure function assigns each tile a shape (wide / tall / square / featured) from its real aspect ratio and the `featured` flag; CSS grid with dense packing renders it. Unit-tested for 5, 20, and 60+ photos.
- First ~12 tiles render; the rest load behind "Show more"; category filter from collections. All images remain in the HTML (lazy) for discoverability.
- Lightbox uses a native `<dialog>` with pointer-based swipe, ←/→/Esc, focus return, a live counter, and neighbour preloading.

## Alternatives considered
CSS-columns masonry (breaks reading/tab order); a lightbox library (extra dependency).

## Consequences
Small client island; behaviour relies on current browser support for `<dialog>` (widely available). Swipe is custom code that needs real-device testing.

## Revisit when
Cross-browser focus or gesture defects appear in testing.
