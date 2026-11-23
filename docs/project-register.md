# Project Register — Confirmed, Assumed, Pending

**Purpose:** a single ledger separating what the owner has confirmed, what engineering is assuming, and what is still unknown. Nothing in "Pending" may be invented in code or copy.
**Date:** 2026-11-17 · **Status:** v0.3 — owner handoff pack integrated (see §8). Rows P-01, P-02, P-04 and P-07 below are superseded by §8.

---

## 1. Confirmed owner decisions

| ID | Decision |
|---|---|
| D-01 | English is the default language; homepage at `/`. |
| D-02 | Arabic is an optional secondary language at `/ar`, with complete RTL support (not just translated text). |
| D-03 | Seamless language switching; **no** forced or automatic language redirect. |
| D-04 | Localized metadata, canonical URLs, and hreflang relationships are required. |
| D-05 | Hosting provider is undecided; no domain purchased. Architecture stays provider-neutral; no Cloudflare- or Vercel-specific configuration. |
| D-06 | Static export may be recommended but its constraints must be validated before commitment. |
| D-07 | Many real gym photos exist. Image architecture is built around real photography; placeholders are elegant fallbacks only. |
| D-08 | Support multiple hero images, a scalable gallery, categorized collections, AVIF/WebP, responsive sizes, focal points, mobile crops, and a documented add-image workflow. |
| D-09 | No invented gym photos or fabricated visual assets presented as real photography. |
| D-10 | WhatsApp is the primary lead channel; membership and free-trial requests generate prefilled WhatsApp messages. |
| D-11 | No database or lead-storage backend in V1; keep flexibility for a future backend; build and test a reliable WhatsApp URL utility. |
| D-12 | Pricing, programs, hero config, business info, and gallery data live in dedicated typed content files. |
| D-13 | Unconfirmed business facts are clearly marked pending. No fabricated prices, programs, hours, testimonials, social profiles, or Google Maps information. |
| D-14 | Brand palette is black / white / red; visual direction is modern, athletic, minimal, premium (from the brief). |
| D-15 | No implementation code and no project-file changes until the document set is approved. |

## 2. Confirmed business facts (source: brief, "existing website"; to be re-verified by the owner)

| ID | Fact | Value |
|---|---|---|
| F-01 | Business name | Diamond Gym (Arabic rendering used in the brief: دايموند جيم) |
| F-02 | Location | Al Agamy, Alexandria, Egypt |
| F-03 | Street address (English) | El Hadid W El Solb Street, Alexandria, Egypt |
| F-04 | Phone | 011 03448464 |
| F-05 | Email | Diamondgym2022@gmail.com |
| F-06 | Owner-approved English headlines | "BUILT BY STRENGTH. DEFINED BY DIAMOND."; "MORE THAN A GYM. A STRONGER WAY OF LIFE."; "FIND YOUR STRENGTH."; "YOUR JOURNEY STARTS HERE."; "INSIDE DIAMOND."; "FIND YOUR DIAMOND."; "YOUR NEXT LEVEL STARTS TODAY." |
| F-07 | Hero supporting text and CTA labels | As written in the brief (JOIN NOW, BOOK A FREE TRIAL, GET STARTED) |

Note: the reference site `adham-zaki.github.io/diamond-gym` could not be retrieved by engineering; F-03 to F-05 are taken from the brief's statement that they were verified from it.

## 3. Engineering assumptions (may change on feedback)

| ID | Assumption | Impact if wrong |
|---|---|---|
| A-01 | Visitors are mostly on mid-range Android phones over mobile networks. | Performance budgets may shift. |
| A-02 | Arabic is a large share of local search, so `/ar/` gets full-quality treatment. | Priority of Arabic copy effort. |
| A-03 | Western digits are used for prices and phone numbers in both languages. | Formatting config. |
| A-04 | A free trial is offered (the brief and owner reference free-trial requests). Terms unknown. | Copy and journey wording. |
| A-05 | The listed phone number is WhatsApp-enabled. | WhatsApp link target. |
| A-06 | Two root layouts (full page load on language switch) is acceptable. | Fallback: optional catch-all layout (ADR-0003). |
| A-07 | Build host can run Node and `sharp`. | Image-pipeline strategy (ADR-0007). |
| A-08 | `out/404.html` (installed from `templates/404.html`) is honoured by the eventual host. | Revisit 404 handling. |
| A-09 | Merge "Why Diamond" into About, and Contact + Free Trial into one section. | Section list and copy. |
| A-10 | Phone field in the form is optional. | Form schema and template. |
| A-11 | No logo asset is available until supplied; a typographic wordmark is the interim. | Header/footer branding. |

## 4. Pending information (do not invent)

Required-for-launch = **RL**. Blocking phase = first phase that needs it.

| ID | Item | RL | Blocks | Owner action |
|---|---|---|---|---|
| P-01 | Membership plans, prices, durations, benefits, any real original prices; and `pricePolicy` (show prices or inquiry-only) | RL | Phase 4 | Provide list or choose inquiry-only |
| P-02 | Real programs/services offered (the four on the current site are provisional and overlap) | RL | Phase 4 | Confirm list with one-line descriptions |
| P-03 | Opening hours (including special days) | RL (or explicitly omitted) | Phase 6 | Provide hours |
| P-04 | Google Maps place URL and/or coordinates | RL | Phase 6 | Share the Maps link of the listing |
| P-05 | Social profile URLs (Instagram, Facebook, TikTok, etc.) | No | Phase 6 | Provide or confirm none |
| P-06 | Domain name, canonical host (apex vs www), and hosting provider | RL | Phase 7–8 | Decide; hosting gated by host requirements |
| P-07 | Logo file (SVG preferred) and brand assets | No (wordmark fallback) | Phase 2 | Supply or confirm none |
| P-08 | Photo set: upload 20–40 candidates for review; collection names; consent for identifiable people | RL | Phase 1 (spike S2), Phase 3 | Upload candidates; confirm consent |
| P-09 | Arabic address, Arabic copy, and native-speaker review of all Arabic text | RL | Phase 3 | Provide address; assign reviewer |
| P-10 | Confirm 011 03448464 is WhatsApp-enabled; staff language and response hours | RL | Phase 6 | Confirm |
| P-11 | Free-trial offer and terms (duration, eligibility, restrictions) | RL | Phase 6 | Provide |
| P-12 | Analytics provider choice (cookieless preferred) | No | Phase 7 | Decide |
| P-13 | Whether the Gmail address should be public (spam exposure) | No | Phase 6 | Decide |
| P-14 | Western vs Arabic-Indic numerals in `/ar/` | No (assumption A-03) | Phase 1 | Confirm |
| P-15 | Phone field optional in the form (recommendation A-10) | No | Phase 6 | Approve/decline |
| P-16 | Text content of the existing reference site (paste into chat) | No (helps accuracy) | Phase 3 | Paste |
| P-17 | Approve merged sections (A-09) | No | Phase 2 | Approve/decline |
| P-18 | Google Business Profile status: exists? owner access? | RL (for SEO plan) | Phase 7 | Confirm |
| P-19 | Trainer content (the brief reserves a folder; no trainers section is planned) | No | — | Provide content or confirm drop |
| P-20 | Admired reference websites for design analysis (optional) | No | Phase 2 | Provide 3–5 URLs if desired |

## 5. Decisions awaiting owner approval (proposed in this document set)

| ID | Proposal | Doc |
|---|---|---|
| R-01 | Routing: two root layouts via route groups (ADR-0003) | `docs/adr/0003-…` |
| R-02 | `trailingSlash: true`; canonical `/ar/` (ADR-0004) | `docs/adr/0004-…` |
| R-03 | No `next/image`; build-time pipeline with native `<picture>` (ADR-0006) | `docs/adr/0006-…` |
| R-04 | Masters committed; generated variants not committed (ADR-0007) | `docs/adr/0007-…` |
| R-05 | The Facet visual concept and type pairing | `docs/visual-direction.md` |
| R-06 | Hand-rolled i18n instead of a library (ADR-0005) | `docs/adr/0005-…` |
| R-07 | Native `<dialog>` lightbox (ADR-0010) | `docs/adr/0010-…` |

## 6. Phase 1 validation spikes

| ID | Question | Pass criteria |
|---|---|---|
| S1 | Does the two-root-layout export build with correct `lang`/`dir`, metadata, sitemap, and 404? | See technical-architecture §12 |
| S2 | Image pipeline time and output size on the real photo set | Cold build time measured; quality approved visually |
| S3 | Font payload and Arabic specimens with real copy | ≤ ~120 KB per locale |
| S4 | A CSP that works with static export | Documented baseline |
| S5 | RTL mirrored composition sign-off | Visual approval |

## 7. Review log

| Date | Change |
|---|---|
| 2026-11-14 | v0.1 discovery summary delivered. |
| 2026-11-14 | Owner decisions D-01…D-15 incorporated; v0.2 document set drafted. |

---

## 8. Owner handoff pack integrated (2026-11-17)

Source: `Diamond-Gym-Claude-Handoff.zip` (copied to `docs/handoff-data/`) and `images.zip`.

### 8.1 Confirmed and now in the code

| ID | Fact | Where |
|---|---|---|
| F-08 | Two branches: **El Hadid Wel Solb Branch** (فرع الحديد والصلب) and **Benzina El Salam Branch** (فرع بنزينة السلام) | `src/content/site.ts` |
| F-09 | Two supplied locations, verbatim: `3QV6+J32` (Al Agamy Al Bahri, Dekhela, Alexandria Governorate 5313302) and `3PMV+XX3` (ADH Dheraa Al Bahri, Amreya 1, Alexandria Governorate 5252801), each with its Google Maps link | `src/content/site.ts` |
| F-10 | Programs: Box, Football, Fitness, Gymnastics (nothing else) | `src/content/programs.ts` |
| F-11 | Prices (EGP). El Hadid Wel Solb: Hadid 550, Hadid + Cardio 650. Benzina El Salam: One session 300, 1 month 1,000, 3 months 2,500, 4,500 (6 months), 7,800 (12 months), with the supplied freeze / invitation / private-session benefits | `src/content/pricing.ts` |
| F-12 | Logo files supplied (used for footer logo, favicon, Open Graph image, JSON-LD logo) | `public/brand/` |

### 8.2 Still pending

| ID | Item | RL | Notes |
|---|---|---|---|
| P-21 | Which location belongs to which branch | RL | The handoff lists location 1 under El Hadid and 2 under Benzina but says the pairing is **not confirmed**. The site shows "Location 1 / Location 2" neutrally. To confirm: set `locationId` on each branch in `src/content/site.ts` (one line each) |
| P-22 | Branch-specific phone numbers and opening hours | RL (hours) | None supplied; fields exist per branch and show under the right branch when filled |
| P-23 | Billing period of the El Hadid prices (550 / 650) | RL | Not stated; the site does not call them monthly or per session |
| P-24 | What Benzina "One session" includes | No | Shown only as "One session" |
| P-25 | Program descriptions, coaches, schedules, age groups, fees | No | None supplied; no descriptions shown. Flyers that print coach names and class days were deliberately not used |
| P-26 | Photos for Box, Football, Gymnastics; real reception and locker-room photos; consent for people photos | RL | Placeholders remain for those three programs. The five 3D renders were not used as photographs of the real gym |
| P-27 | English wording of the two El Hadid options | No | "Hadid" and "Hadid + Cardio" are plain transliterations of the Arabic names |
| P-28 | Arabic address text for both locations | RL | Only English addresses were supplied; the Arabic page shows them in English |
| P-29 | Location wording | No | Hero eyebrow, title and descriptions now say "Alexandria / two branches" because one supplied location is in Amreya, not Al Agamy. Owner may prefer to keep "Al Agamy" in SEO copy for the Al Agamy branch once P-21 is confirmed |
