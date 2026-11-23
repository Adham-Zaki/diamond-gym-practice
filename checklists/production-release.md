# Production Release Checklist — Diamond Gym

**Status:** PROPOSED v0.1 · **Date:** 2026-11-14
Every box must be ticked (or explicitly waived by the owner in writing, with a reason) before launch. Report exact commands and results; do not tick from memory. Thresholds are starting targets, to be confirmed after Phase 1 measurements.

Release owner: ______________  Date: ______________  Commit/tag: ______________

---

## 1. Content and business facts (no invented data)

- [ ] Every required-for-launch item in `docs/project-register.md` §4 is resolved (P-01, P-02, P-03 or explicit omission, P-04, P-06, P-08, P-09, P-10, P-11, P-18).
- [ ] `pnpm check:launch` reports zero pending required items.
- [ ] Prices, plans, durations, and benefits match the owner's confirmed list; `pricePolicy` decided.
- [ ] Programs match what the gym actually offers.
- [ ] Opening hours confirmed (or deliberately omitted everywhere, including JSON-LD).
- [ ] Address, phone, email identical across site, footer, JSON-LD, and Google Business Profile.
- [ ] No testimonials, ratings, counters, awards, or statistics unless real and supplied.
- [ ] Free-trial wording matches confirmed terms.
- [ ] Social links present only if verified.
- [ ] Arabic copy reviewed by a native speaker; sign-off recorded: ______________.

## 2. Photography

- [ ] Every photo is a real Diamond Gym photograph; no stock or generated imagery presented as the gym.
- [ ] Owner confirms consent for identifiable people.
- [ ] `pnpm images` and `pnpm check-images` pass (registry ↔ masters, exact-case filenames, alt text in both locales).
- [ ] No `ImagePlaceholder` visible on the production build (`check-launch` passes).
- [ ] EXIF/GPS metadata confirmed stripped from generated files (spot-check with a metadata tool).
- [ ] Hero main image is the only preloaded/high-priority image; all others lazy.
- [ ] Focal points and mobile crops reviewed for every hero and featured photo, in both LTR and RTL.
- [ ] Gallery verified with 5, 20, and 60+ photos (fixtures).
- [ ] Add-a-photo workflow verified end to end by someone other than the author.

## 3. Localization and RTL

- [ ] `/` renders `lang="en" dir="ltr"`; `/ar/` renders `lang="ar" dir="rtl"` (view source of the built HTML).
- [ ] No automatic or forced redirect by language, cookie, or IP.
- [ ] Language switcher preserves the current section hash in both directions.
- [ ] RTL: composition mirrored, no physical left/right in component CSS, arrows flipped, phone/price runs isolated LTR.
- [ ] Arabic typography checked: line-heights, no tracking, no clipped glyphs, buttons and nav not truncated.
- [ ] Arabic and English metadata, alt text, and labels complete (no missing-key fallbacks).

## 4. Functionality

- [ ] Every navigation link and in-page anchor works in both locales.
- [ ] Every CTA has a real destination (WhatsApp, `tel:`, `mailto:`, directions).
- [ ] WhatsApp links tested on real Android and iPhone devices and on desktop (WhatsApp Web), in both languages.
- [ ] Message templates produce the expected text for each type × locale; Arabic renders correctly in WhatsApp.
- [ ] Form: validation errors, loading, success state, "Open WhatsApp" fallback link, character counter, keyboard-only completion.
- [ ] Phone normalization tested for `011…`, `+20…`, `0020…`, and invalid input.
- [ ] Pricing: add a plan, remove a plan, deactivate a plan, `price: null`, `originalPrice` — all render correctly without editing components.
- [ ] Lightbox: open/close, ←/→/Esc, swipe, focus return, counter, captions.
- [ ] Mobile menu: focus trap, Esc, focus return; action bar hides when menu/lightbox is open.
- [ ] Maps/directions link opens the correct place (verified listing).
- [ ] `404.html` (from `templates/404.html`) served with a 404 status for an unknown URL.

## 5. Code quality gates (run on a clean checkout in CI)

- [ ] `pnpm install --frozen-lockfile`
- [ ] `pnpm lint` — 0 errors/warnings
- [ ] `pnpm typecheck` — 0 errors
- [ ] `pnpm test` (Vitest) — all pass
- [ ] `pnpm build` — succeeds with `NEXT_PUBLIC_SITE_ENV=production` and a real `NEXT_PUBLIC_SITE_URL`
- [ ] `pnpm e2e` (Playwright against the production build) — all pass in Chromium, Firefox, WebKit (mobile + desktop projects)
- [ ] No `console` errors or warnings in either locale at any tested breakpoint
- [ ] No failed network requests; no 404 assets
- [ ] Linux CI build passes (guards against Windows case-insensitivity issues)
- [ ] Dependency audit reviewed; no unnecessary dependencies; lockfile committed
- [ ] `.env.example` lists variable names only; no secrets in the repo

## 6. Performance (production build, mobile profile, throttled 4G)

Targets (confirm after Phase 1 measurements):
- [ ] LCP ≤ 2.5 s (English and Arabic)
- [ ] CLS ≤ 0.05
- [ ] INP ≤ 200 ms (field or lab proxy)
- [ ] TBT ≤ 200 ms
- [ ] First-load JS ≤ ~90 KB gzipped
- [ ] Font transfer ≤ ~120 KB per locale; English page does not load Arabic fonts
- [ ] Above-the-fold image weight within budget; AVIF served where supported, WebP otherwise
- [ ] All below-the-fold images lazy with explicit dimensions (no layout shift)
- [ ] Lighthouse mobile ≥ 90 (Performance), 100 (Accessibility, Best Practices, SEO) on both locales
- [ ] Caching verified on the real host: hashed assets immutable, HTML revalidating
- [ ] Real-device check on a mid-range Android over mobile data

## 7. Accessibility (WCAG 2.2 AA target)

- [ ] axe (Playwright) reports no serious/critical issues on both locales and key states
- [ ] Contrast measured and recorded for every token pair (see `docs/design-system.md` §3.1); red-on-black used only for large text/graphics
- [ ] One H1 per page; logical heading hierarchy; landmarks present
- [ ] Skip link; visible focus on every interactive element; 48 px touch targets
- [ ] All form controls have visible labels, errors tied with `aria-describedby`, status announced
- [ ] Dialogs/menus trap and restore focus; Esc closes
- [ ] Alt text present, meaningful, localized; decorative images empty alt
- [ ] `prefers-reduced-motion` honoured (no entrance animation, no smooth scroll)
- [ ] Manual screen-reader pass (VoiceOver and TalkBack/NVDA) on both locales
- [ ] Zoom to 200% and text-resize checks pass; no horizontal scroll at 320 px

## 8. SEO

- [ ] Unique title and meta description per locale; lengths sane
- [ ] Self-referencing canonical on both pages with the real domain and `/ar/` trailing slash
- [ ] Reciprocal hreflang (`en`, `ar`, `x-default`) in HTML and sitemap; validated
- [ ] `sitemap.xml` correct and reachable; `robots.txt` allows indexing in production only
- [ ] Non-production builds `noindex` + disallow-all (verified on a preview deployment)
- [ ] `ExerciseGym` JSON-LD validated (Rich Results Test / Schema Markup Validator); matches visible content; no unverified fields
- [ ] Open Graph and Twitter previews checked (both locales) with the real image
- [ ] No FAQPage markup, no fabricated ratings
- [ ] Redirects verified: `http`→`https`, non-canonical host→canonical, `/ar`→`/ar/`
- [ ] Search Console property created, sitemap submitted
- [ ] Google Business Profile claimed/verified; NAP, category, hours, photos, website URL consistent with the site

## 9. Security and privacy

- [ ] HTTPS with valid certificate; HSTS enabled
- [ ] Security headers applied on the real host (nosniff, Referrer-Policy, Permissions-Policy, frame protection, CSP per Spike S4 decision) and verified with a header scanner
- [ ] No secrets or tokens in client code or repo history
- [ ] External links use `rel="noopener noreferrer"`
- [ ] No third-party scripts beyond the approved analytics provider; privacy posture documented
- [ ] Visitor input is never rendered as HTML; control/bidi characters stripped before encoding
- [ ] Cookie usage reviewed (none expected); consent banner only if the chosen analytics requires it
- [ ] Privacy/contact information page or footer note if the owner requires it [?]

## 10. Deployment and operations (provider-neutral)

- [ ] Hosting provider chosen and verified against the host requirements spec (`docs/technical-architecture.md` §10)
- [ ] Domain purchased, DNS and TLS configured, canonical host decided
- [ ] Production build deployed from a tagged commit; artifact reproducible
- [ ] Preview/production separation confirmed (env flags)
- [ ] Rollback rehearsed (redeploy previous tag)
- [ ] Uptime monitoring on `/` and `/ar/`
- [ ] Analytics events firing: `whatsapp_click`, `call_click`, `directions_click`, `form_submit_whatsapp`, `language_switch`
- [ ] Full-resolution photo originals archived off-repo
- [ ] Owner handoff: content-editing guide, add-a-photo workflow, add/remove-a-plan steps, how to redeploy

## 11. Cross-browser and device matrix (both locales)

| Environment | Checked |
|---|---|
| Android Chrome (mid-range) | [ ] |
| iPhone Safari | [ ] |
| iPad / tablet portrait + landscape | [ ] |
| Desktop Chrome / Edge | [ ] |
| Desktop Firefox | [ ] |
| Desktop Safari | [ ] |
| Widths: 360, 390, 430, 768, 1024, 1280, 1536, 1920 | [ ] |

## 11b. Branches, maps, pricing (added 2026-11-17)

- [ ] P-21: each branch has its `locationId` set after the owner confirms the pairing; cards show branch names (not "Location n")
- [ ] Each address, pin and "Open in Google Maps" button opens the correct location on a real phone and desktop
- [ ] The embedded map shows the same place as its card's link (both branches)
- [ ] Branch phone numbers / hours entered under the right branch, or confirmed as none (P-22)
- [ ] El Hadid billing period added (P-23); "One session" meaning confirmed (P-24)
- [ ] Prices re-checked against the owner's latest list; nothing added that was not supplied
- [ ] Arabic addresses added (P-28); Arabic branch and plan names reviewed
- [ ] Photos for Box, Football, Gymnastics added or the rows removed (P-26); consent confirmed for any photo showing people
- [ ] Content-Security-Policy allows `frame-src https://www.google.com` for the map embed

## 12. Sign-off

| Role | Name | Date | Notes |
|---|---|---|---|
| Owner (content, photos, facts) | | | |
| Arabic copy reviewer | | | |
| Engineering (gates in §5–§10) | | | |
