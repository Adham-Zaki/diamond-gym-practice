# Visual Direction Proposal — Diamond Gym

**Status:** PROPOSED v0.1 — for owner approval before any coding.
**Date:** 2026-11-14
**Companion:** token and component rules are in `docs/design-system.md`.
**Important:** engineering has **not seen the actual photographs**. Compositions below specify the *kinds* of images each slot needs. Final selections and focal points are made once the photos are reviewed (see §11).

Copy shown is the owner-approved English copy from the brief. Arabic copy is drafted separately and needs native review [?].

---

## 0. The concept

Black-and-white confidence with one sharp idea: **the Facet.** A single 45° corner cut, edged in a hairline of red, applied only to principal photographs. It nods to the name without clip-art diamonds, floating shapes, or gradients. Everything else is typography, photography, and space.

Five commitments:
1. **Type is architecture.** Very large, tightly set condensed headlines carry each section.
2. **Photography is the hero.** Big, mostly full-bleed, real photographs, never decorated.
3. **Red is a signal.** Primary action, active state, the facet edge, the featured price row.
4. **No cards.** Programs are rows; pricing is a ledger; the gallery is a contact sheet.
5. **Mobile is its own composition** with a persistent WhatsApp action bar.

---

## 1. Hero — composition with multiple real photographs

**Photos needed:** 1 dominant landscape (the gym's strongest wide environment shot), 1 portrait (training or equipment in context), 1 detail close-up (plates, grips, rack hardware, textures). Hero images are configured in `hero.ts` and each has independent desktop and mobile focal points.

**Desktop (≥ 1024), LTR**

```text
┌──────────────────────────────────────────────────────────────────────┐
│ ◆ DIAMOND GYM   Home About Programs Membership Gallery Contact  EN|ع [JOIN NOW]│
├──────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  BUILT BY STRENGTH.            ┌─╲─────────────────────────────────┐ │
│  DEFINED BY                    │   ╲   MAIN PHOTO (wide)          │ │
│  DIAMOND.                      │                                   │ │
│                                │   bleeds off the right edge,      │ │
│  Discover a fitness experience │   ~58% of width, full height      │ │
│  built around strength…        │                                   │ │
│                                │                                   │ │
│  [ JOIN NOW ] [ BOOK A FREE    │    ┌──────────────┐               │ │
│    TRIAL ]                     │    │ SECONDARY    │               │ │
│                        ┌───────┴──┐ │ (portrait)   │  ┌─────────┐  │ │
│  Al Agamy, Alexandria  │ DETAIL   │ │ overlaps     │  │ caption │  │ │
│                        │ (square) │ │ main by ~8%  │  └─────────┘  │ │
│                        └──────────┘ └──────────────┘               │ │
└──────────────────────────────────────────────────────────────────────┘
```

- Black field. Headline in white display-xl; the word **DIAMOND** carries the single red emphasis of the hero. A full stop closes each line as in the brief.
- Main photo: chamfered top-start corner with a 2 px red edge on the chamfer only. Secondary overlaps its lower-start edge and aligns to the 12-grid; the detail image sits low, small, and square, anchoring the type column.
- Only the main photo is high-priority and preloaded. Secondary and detail are lazy. No slider.
- Entrance: headline fades up once; images are static (LCP safety).
- **RTL:** composition mirrors: text column on the right, main photo bleeds off the left, chamfer on the top-right.

**Mobile (< 768)**

```text
┌────────────────────┐
│ ◆            ≡     │
│ BUILT BY           │
│ STRENGTH.          │
│ DEFINED BY         │
│ DIAMOND.           │
│ ┌────────────────┐ │
│ │ MAIN (4:5 crop)│ │
│ │ chamfered      │ │
│ │      ┌───────┐ │ │
│ │      │inset  │ │ │
│ └──────┴───────┴─┘ │
│ [ JOIN NOW ]       │
│ [ BOOK A FREE TRIAL]│
├────────────────────┤
│ [ WhatsApp ] [Call]│ ← sticky action bar (after hero)
└────────────────────┘
```

- Headline first, 4:5 mobile crop second, both CTAs above the fold on a typical 390 × 844 screen. The detail photo is dropped from the mobile hero and reappears in About (no excessive stacking).

---

## 2. Typography pairing (premium)

- **English:** Archivo (variable): condensed and very heavy for display, normal width for text. Tight leading (0.9) at display sizes, generous negative space around.
- **Arabic:** Noto Kufi Arabic for display (strong geometric forms), IBM Plex Sans Arabic for text.
- Contrast principle: *very large* versus *very small*. Headlines at ~100+ px on desktop; labels at 12–13 px uppercase with tracking (Latin). Almost nothing in between, which gives the editorial feel.
- Section labels use a numbered index (`01 — ABOUT`) as a small recurring typographic device. It acts as navigation texture, not decoration.
- Final choice subject to Spike S3 specimens on real copy.

---

## 3. Navigation and header

- Slim bar (72 px desktop / 64 px mobile). Logo at the start edge [?], links centred, language switch (`EN | ع`) and a red **JOIN NOW** at the end edge.
- Over the hero it is transparent with white text; after the hero it becomes solid `ink` with a 1 px bottom hairline.
- Active link: 2 px red underline. Hover: text shifts to `red-on-dark`.
- Language switch is a clearly labelled text control, not a flag.
- Mobile: full-screen black overlay; links set in display type (large, stacked, numbered); WhatsApp CTA and language switch pinned at the bottom.

---

## 4. About

**Headline (brief):** "MORE THAN A GYM. A STRONGER WAY OF LIFE."

```text
┌──────────────────────────────────────────────────────────────────────┐
│ 01 — ABOUT                                          ┌───────────────┐│
│                                                     │               ││
│ MORE THAN A GYM.                                    │  TALL PORTRAIT││
│ A STRONGER WAY OF LIFE.                             │  (chamfered)  ││
│                                                     │               ││
│ ┌──────────────┐  Short verified intro paragraph…   │  offset up    ││
│ │ LANDSCAPE    │                                    │  by ~80px     ││
│ │ supporting   │  Training variety ........... 01   └───────────────┘│
│ └──────────────┘  Strength .................... 02                    │
│   caption         Fitness ..................... 03   ┌─────┐         │
│                   Muscular development ........ 04   │detail│         │
│                   Personal progress ........... 05   └─────┘         │
└──────────────────────────────────────────────────────────────────────┘
```

- White section (the first contrast break). The five themes are a **typographic index with hairline rules**, not feature cards. This is also where "why Diamond" content lives (merged section).
- Only verified claims appear; unverified items are omitted [C].
- Not an image-left/text-right template: three photos at different scales and offsets; the headline spans most of the width.

---

## 5. Programs

**Headline (brief):** "FIND YOUR STRENGTH."

- Full-width **rows**: large number, program name in display-m, one-line summary, a landscape photo with the facet. Image side alternates on desktop; stacks on mobile.
- Hover/focus on a row: name turns to the red accent, a thin red rule draws across the top.
- Handles 2 to 8 programs. With 5+ the rows tighten into a two-column list. Content comes from `programs.ts`; the real program list is pending [?]. Placeholders from the current site (Gym Training, Fitness, Strength Training, Muscular Development) are **provisional** and overlap heavily; the owner should confirm what is genuinely offered.

---

## 6. Membership pricing — "the ledger"

**Headline (brief):** "YOUR JOURNEY STARTS HERE."

```text
┌──────────────────────────────────────────────────────────────────────┐
│ PLAN            DURATION      INCLUDES                 PRICE (EGP)   │
├──────────────────────────────────────────────────────────────────────┤
│ Monthly         1 month       • …                      ____    [ASK] │
├──────────────────────────────────────────────────────────────────────┤
│▓▓ 3 Months ▓▓   3 months      • …           ▓▓▓▓▓▓▓▓   ____   [JOIN]▓│ ← featured: red row,
├──────────────────────────────────────────────────────────────────────┤    white text, chamfer
│ Annual          12 months     • …                      ____    [ASK] │
└──────────────────────────────────────────────────────────────────────┘
```

(Plan names, durations, and every price are illustrative layout only; the real plans are pending [?].)

- Black section with white hairlines. Rows scale to any reasonable number of plans; one may be featured.
- Price set in display-m with "EGP" / "جنيه" in label size. If `price` is `null`, show "Ask for the current price" and an inquiry CTA, never a number.
- `originalPrice` appears struck through when provided.
- Every row's CTA opens WhatsApp with that plan prefilled (see `docs/product-strategy.md`).
- **Mobile:** each plan is a stacked block: name + duration at the start, price at the end, benefits behind a disclosure, full-width CTA.

---

## 7. Gallery — "Inside Diamond" (contact sheet)

**Headline (brief):** "INSIDE DIAMOND."

```text
┌──────────────────────────────────────────────────────────────────────┐
│ INSIDE DIAMOND.                       ALL  INTERIOR  EQUIPMENT  …    │
├───────────────────────────┬──────────┬──────────┬────────────────────┤
│                           │          │          │                    │
│   FEATURED (2×2)          │ square   │ tall     │   wide (2×1)       │
│                           ├──────────┤          │                    │
│                           │ square   │          ├────────────────────┤
├──────────┬────────────────┴──────────┴──────────┤  square │ square   │
│ wide 2×1 │ tall                                  │         │          │
└──────────┴───────────────────────────────────────┴─────────┴──────────┘
                      [ SHOW MORE  ·  12 / 64 ]
```

- Full-bleed black, **2 px gaps**, square corners, no cards, no captions on tiles (frame number + category appear on hover/focus).
- Shape of each tile is derived from the photo's real aspect ratio (wide, tall, square) with one featured tile promoted; dense packing leaves no holes. Works from 5 photos to 60+.
- Category filter (from collections) as a text row. First ~12 tiles render; the rest load behind "Show more".
- Lightbox: black, large image, thin counter and caption, arrows, keyboard and swipe.
- Because photography is plentiful, this section is where the brand shows *volume and reality*.

---

## 8. Contact and WhatsApp conversion — "Visit & Join"

**Headlines (brief):** "FIND YOUR DIAMOND." (location) and "YOUR NEXT LEVEL STARTS TODAY." (form). Combined into one section to shorten the path to action.

```text
┌───────────────────────────────┬──────────────────────────────────────┐
│ ink panel                     │ white panel                          │
│ FIND YOUR DIAMOND.            │ YOUR NEXT LEVEL STARTS TODAY.        │
│                               │                                      │
│ El Hadid W El Solb Street     │ Name*                                │
│ Al Agamy, Alexandria, Egypt   │ Interested in  [ program/plan ▾ ]    │
│                               │ Preferred visit date (optional)      │
│ [ WhatsApp ]  [ Call ]        │ Notes (optional)                     │
│ [ Directions ]  [ Email ]     │                                      │
│                               │ [ GET STARTED → WhatsApp ]           │
│ Hours: (shown only when       │ "Opens WhatsApp with your message    │
│ confirmed)                    │  ready to send."                     │
│ [ map block, click-to-load ]  │                                      │
└───────────────────────────────┴──────────────────────────────────────┘
```

- The form is honest about what it does: it prepares a WhatsApp message. Microcopy beneath the button says so. After submit: success state with an explicit "Open WhatsApp" link.
- The phone field is optional [P]: WhatsApp already exposes the sender's number. Fewer fields means higher completion; to be decided in the product strategy.
- Opening hours and Maps embed appear only when verified [?]. Directions use a verified Google Maps link when supplied; until then an address-based directions link is shown and marked provisional.
- Mobile: panels stack (contact actions first, then the form); the action bar is hidden while this section is in view.

---

## 9. Mobile design direction

- Designed as its own composition, not a squeezed desktop: 4:5 hero crop, headline above image, inset photo overlay.
- **Persistent action bar** (WhatsApp + Call) from after the hero onward; safe-area aware.
- Large type remains large: headlines wrap in 2–4 lines rather than shrinking below ~36 px.
- Gallery: 2 columns with a full-width featured tile; pricing as stacked blocks; menu is full-screen.
- Thumb zone: primary CTAs in the lower half of viewports; 48 px targets; no hover-only information.
- Arabic mobile gets its own visual review (taller lines, mirrored insets).

---

## 10. What this direction avoids (checked against the brief)

Generic template rhythm; repeated three-card grids; rounded cards; gradients; glass; floating shapes; emoji icons; stock fitness imagery; animated counters; fake reviews/statistics; unverified claims.

---

## 11. Decisions requested from the owner

1. Approve the **Facet** concept (chamfered principal photos with a red edge), or ask for an alternative device.
2. Approve the type direction (Archivo + Noto Kufi Arabic / IBM Plex Sans Arabic) pending specimen tests.
3. Provide photo access so engineering can propose hero/gallery selections and focal points: upload 20–40 candidate photos (or a contact sheet) in this chat, including the strongest wide shot, one portrait, and one detail.
4. Confirm whether a logo file exists [?]; if not, a typographic wordmark will be used and flagged.
5. Confirm consent status for identifiable people in photos [?].
6. Approve the merged sections (About + "Why Diamond"; Contact + Free Trial) and the reduced optional fields in the form.
