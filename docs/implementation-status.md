# Implementation Status — Diamond Gym

**Date:** 2026-11-17 · Records what is built against the v0.2 documents plus the owner handoff pack.

## Built

- English `/` and Arabic `/ar/` (two root layouts, correct `lang`/`dir`, mirrored RTL compositions); original design preserved.
- Sections: Header, Hero (multi-photo facet composition), About, Programs (rows), Membership (one ledger per branch), Gallery (dense contact-sheet grid, `<dialog>` lightbox), Contact & Join (two branch/location cards + WhatsApp lead form), Footer (logo, locations), mobile action bar.
- **Two branches and Google Maps:** each location card carries its own Plus Code, address and the owner-supplied Google Maps link; the address, the pin and the "Open in Google Maps" button all open that exact location in a new tab. A click-to-load map (built from the supplied link's own query) sits under each card. The branch↔location pairing is unconfirmed (P-21), so cards read "Location 1 / Location 2"; setting `locationId` on a branch in `src/content/site.ts` turns them into named branch cards (verified in a temporary copy, English and Arabic).
- **Membership:** all supplied prices and benefits, separated per branch, English and Arabic; plan WhatsApp links name the plan and branch.
- **Programs:** Box, Football, Fitness, Gymnastics (English and Arabic names; no invented descriptions).
- **Photography:** 7 real photos art-directed (hero, About, gallery, Fitness); blurred edges trimmed; AVIF/WebP pipeline; clean placeholders for the three programs with no matching photo.
- **Brand:** supplied logo in the footer, favicon, Open Graph image and JSON-LD.
- **WhatsApp icon:** replaced with an accurate single-path WhatsApp glyph.
- SEO: metadata, canonical + hreflang, sitemap, robots, JSON-LD (business graph; branch nodes with addresses only once the pairing is confirmed).
- Tests: 110 unit tests, release gate (`pnpm check:launch`), Playwright suite.

## Verified in the build environment

Typecheck, lint, Prettier, 110 unit tests; static export under webpack and Turbopack; production vs non-production output; 43 scripted checks in headless Chromium (mobile menu, action bar, lightbox, form validation, WhatsApp URLs, image decoding, branch links equal the supplied URLs, map loads only on request, prices, Arabic pricing, no horizontal overflow at 1440 / 768 / 390 px in both languages); visual review of desktop and mobile in both languages.

## Not verified

- Google Fonts download and the Google Maps embed rendering (the build environment is offline); the embed uses Google's keyless `output=embed` URL built from the supplied query.
- Playwright suite execution (browsers cannot be downloaded here; the same scenarios ran with another driver).
- Windows, real-device WhatsApp/Maps behaviour, Lighthouse, screen-reader passes.
- Native-quality Arabic copy.

## Pending

See `docs/project-register.md` §8.2 (P-21 to P-29) and the older open rows (P-03, P-05, P-06, P-10, P-11, P-13, P-18). `pnpm check:launch` fails by design until they are resolved.
