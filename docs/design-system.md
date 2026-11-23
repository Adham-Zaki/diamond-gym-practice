# Design System — Diamond Gym

**Status:** PROPOSED v0.2 — awaiting owner approval. Composition lives in `docs/visual-direction.md`; this file holds the rules and tokens.
**Date:** 2026-11-14
**Legend:** **[C]** confirmed by owner/brief · **[P]** proposed · **[?]** pending

---

## 1. Design thesis

| | |
|---|---|
| Desired impression [C] | Strong, confident, athletic, premium, minimal, modern, professional. A serious commercial fitness brand, not a template. |
| Audience expectation [P] | Local prospective members on phones, deciding quickly whether this gym feels serious, clean, and worth a visit. They want to see the gym, understand the price, and message the gym. |
| Distinctive visual idea [P] | **"The Facet."** One recurring, disciplined device: a 45° chamfered corner (a cut facet, echoing the diamond) on principal photographs, edged with a hairline of brand red. Everything else is flat, black/white, and typographic. |
| What makes the brand recognizable [P] | (1) Large, tightly set condensed headlines in white on black. (2) Real, uncropped-feeling photography with the chamfered frame. (3) Red used only as a signal: primary action, active state, the facet edge. (4) A "ledger" pricing layout and a "contact-sheet" gallery instead of cards. |

---

## 2. References and analysis

| Reference URL | Specific element to learn from | What not to copy |
|---|---|---|
| `https://adham-zaki.github.io/diamond-gym/` (existing site) | **Business information and content only.** Not yet retrieved by engineering; the owner will paste its text [?]. | Its layout and design. |
| *(none supplied by the owner)* | — | — |

No third-party brand sites have been analysed. None are described here, to avoid invented analysis. The owner may supply 3–5 admired sites; each will be analysed for a specific element and recorded in this table before Phase 2.

---

## 3. Foundations

### 3.1 Colour tokens

Only black, white, and red are brand colours [C]. Additional values below are **neutral steps and a red tint/shade** needed for accessibility; they are not new accents.

| Token | Value | Role | Notes |
|---|---|---|---|
| `ink` | `#0B0B0B` | Primary dark background, text on light | [C] |
| `ink-2` | `#151515` | Raised dark surface | [C] |
| `ink-3` | `#222222` | Dark borders/dividers | [P] |
| `paper` | `#FFFFFF` | Primary light background, text on dark | [C] |
| `paper-2` | `#F5F5F5` | Light alternate surface | [C] |
| `line-light` | `#E5E5E5` | Hairlines on light | [P] |
| `red` | `#E32636` | Primary CTA fill, active state, facet edge | [C]. White text on red ≈ 4.6:1 (passes AA). Red on `ink` ≈ 4.3:1 (**fails** for small text). |
| `red-on-dark` | `#FF4D5A` | Red **text/icons** on dark backgrounds | [P] ≈ 6:1 on `ink`. A tint of the brand red. |
| `red-deep` | `#C21F2D` | Red text on light; pressed state | [P] ≈ 5.9:1 on white. |
| `muted-on-light` | `#6B6B6B` | Secondary text on light | [P] Replaces brief's `#777777` (≈ 4.5:1, borderline). ≈ 5.3:1. |
| `muted-on-dark` | `#A3A3A3` | Secondary text on dark | [P] ≈ 7.8:1 on `ink`. |

*All ratios are estimates from relative-luminance arithmetic; verify with a contrast tool in Phase 1 and record exact values here.*

**Rules**
- Red is for fills, large text, graphics, and focus accents only. Never small red text on black; use `red-on-dark`.
- Red covers well under ~10% of any viewport. It never fills entire sections except the featured pricing row.
- No gradients, glass effects, or additional hues.
- **Semantic states** [P]: error = `red-deep`/`red-on-dark` **plus** an icon and text (never colour alone); success = white-on-black check icon and text; warning/info not needed in V1. No green or amber introduced.

### 3.2 Typography

Fonts are self-hosted at build time. Final choices are validated in Spike S3 with real copy on a mid-range Android.

| Role | English / Latin [P] | Arabic [P] |
|---|---|---|
| Display (headlines, prices, numerals) | **Archivo** (variable weight + width axes): condensed, heavy, tight | **Noto Kufi Arabic** (700–800): geometric, strong at large sizes |
| Text/UI | Archivo at normal width | **IBM Plex Sans Arabic** (400/500/600): legible at small sizes |

Why a pairing: Kufi shapes carry the athletic geometry in headlines but tire at body sizes, so body Arabic uses a calmer humanist sans. Archivo's width axis gives a condensed display voice and a normal text voice from one file. Payload budget: ≤ ~120 KB font transfer per locale; English pages never load Arabic fonts.

**Scale (fluid, clamp-based; values indicative, finalised in Phase 1)**

| Step | Use | Latin size / line-height | Arabic adjustment |
|---|---|---|---|
| `display-xl` | Hero headline | ~48–136 px / 0.9 | +6% size, line-height 1.15, tracking 0 |
| `display-l` | Section headlines | ~36–96 px / 0.95 | same |
| `display-m` | Sub-headlines, prices | ~28–56 px / 1.0 | same |
| `title` | Card/row titles | 20–28 px / 1.15 | line-height 1.35 |
| `body-l` | Lead paragraphs | 18–20 px / 1.5 | line-height 1.8 |
| `body` | Body | 16–17 px / 1.6 (max 60–72 ch) | line-height 1.75 |
| `label` | Buttons, nav, small caps | 12–14 px / 1.2, tracking +0.08em, uppercase | **No uppercase, no tracking** |
| `caption` | Captions, metadata | 12–13 px / 1.4 | line-height 1.6 |

- Body never below 16 px on mobile. Uppercase and positive letter-spacing apply to Latin only. Tracking breaks Arabic joining.
- Italics are not used for Arabic.
- Numerals: Western digits in both languages [?].

### 3.3 Spacing

- Base unit 4 px; scale 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- Section vertical rhythm: 80 px (mobile) → 160 px (desktop) between major sections; generous by default.
- Components use the scale only; no ad hoc pixel values.

### 3.4 Layout and breakpoints

- Grid: 4 columns (mobile), 8 (tablet), 12 (desktop). Gutters 16 / 24 / 32 px. Page margins 20 / 40 / 64 px.
- Max content width 1440 px; full-bleed allowed for photography.
- Breakpoints (Tailwind v4 defaults): `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536.
- Review widths: 360, 390, 430, 768, 1024, 1280, 1536, 1920.
- Asymmetry is deliberate: images bleed off one edge; text columns offset on the 12-grid. In RTL, compositions **mirror** (logical properties).

### 3.5 Shape and elevation

- Radius: **0** by default (images, buttons, rows); **2 px** maximum on form inputs if needed. No pill buttons, no large rounded cards [C].
- Elevation: none. Hierarchy comes from contrast, space, and hairlines (1 px). No drop shadows.
- The chamfer (45° corner cut) is the only decorative shape, applied to principal photographs and the featured pricing row. It is mirrored in RTL.

### 3.6 Motion

| | |
|---|---|
| Durations | 150 ms (state change), 250 ms (UI), 500 ms (entrance) |
| Easing | `cubic-bezier(0.2, 0.7, 0.2, 1)` |
| Allowed | Hover/focus state transitions; headline and photo entrance fade + ≤ 8 px translate, once, on first view; header background transition on scroll; lightbox open/close fade |
| Not allowed | Autoplay carousels, parallax, animated counters [C], looping decoration, motion on the LCP image |
| Reduced motion | `prefers-reduced-motion: reduce` disables entrance animation and smooth scrolling; state changes become instant |

---

## 4. Components

For each: variants, states, responsive behaviour, accessibility. All components use logical properties; all interactive elements ≥ 48 × 48 px touch area.

### Header / navigation
- Logo (start edge), links (Home, About, Programs, Membership, Gallery, Contact), language switch, primary CTA "JOIN NOW" (WhatsApp).
- Transparent over the hero, solid `ink` after scrolling past it. Sticky.
- Active section indicated by a 2 px red underline (scroll-spy); hover = white to `red-on-dark` text.
- Mobile: menu button opens a full-screen `ink` overlay with large display-type links and the WhatsApp CTA anchored at the bottom. Focus trap, Esc to close, focus returns to the button.
- Logo asset availability [?]; wordmark fallback set in Archivo/Kufi.

### Buttons
- **Primary:** `red` fill, `paper` text, label style, 0 radius, 56 px tall. Hover: `red-deep`; pressed: darker; focus: 3 px ring (`paper` on dark, `ink` on light) with 2 px offset.
- **Secondary:** transparent, 1.5 px `paper`/`ink` border, same size. Hover inverts.
- **Quiet/text:** underlined label with arrow (flips in RTL).
- **WhatsApp:** primary style with WhatsApp glyph; the glyph does not mirror.
- Disabled/loading: reduced contrast plus spinner/text, never colour-only.

### Links
Underlined by default in body copy (offset 3 px). Visited not styled differently. External links announce "opens in new tab" to assistive tech.

### Form fields and validation
- Label above field (always visible; no placeholder-as-label); 2 px bottom or full 1.5 px border; 56 px tall.
- Error: message below in `red-deep`/`red-on-dark` **with an icon** and `aria-describedby`; field border turns red; focus moves to the first invalid field on submit.
- Optional fields labelled "(optional)". Character counter for notes.
- Date input uses the native control.

### Programs (row, not card)
- Number, name (display-m), one-line summary, image with chamfer; rows alternate image side on desktop; single column on mobile. Count-agnostic (2–8).

### Pricing (ledger row, not card)
- Columns on desktop: plan · duration · includes · price · CTA. Mobile: stacked rows with price at the end edge, benefits collapsed under a disclosure.
- Featured row: `red` background with `paper` text and a chamfered corner; only one.
- `price: null` → inquiry CTA and no number. `originalPrice` shown struck through with an accessible label.

### Cards
Used only where content genuinely requires a bounded unit (none planned in V1). Default is rows, rules, and open layouts.

### Gallery tile and lightbox
- Tiles: 2 px gaps, no radius, no overlay chrome; on hover/focus a small frame number and category label appear.
- Lightbox: full-viewport `dialog` on `ink`; arrows, counter, caption, close; keyboard ←/→/Esc; swipe on touch; focus returns to the originating tile.

### Footer
`ink` background; address, phone, email, social links (only verified ones [?]), language switch, small print. No newsletter, no fake badges.

### Alerts / toasts
Inline form status only (success/error) with an icon and text. No floating toasts.

### Action bar (mobile)
Sticky bottom bar after the hero: **WhatsApp** (primary) and **Call** (secondary). Hidden while the mobile menu or lightbox is open and when the contact form is in view. Respects safe-area insets.

---

## 5. Photography direction

| Rule | Detail |
|---|---|
| Authenticity [C] | Only real Diamond Gym photographs. No stock, no AI-generated imagery presented as the gym. |
| Selection | Prefer wide environment shots (floor, racks, plates, mirrors), equipment details, and training action with strong natural or consistent artificial light. Reject blurry, dim, or cluttered frames. |
| People | Identifiable members require the owner's consent [?]. Prefer frames that work with or without faces. |
| Orientation mix | Hero needs at least one strong landscape (main), one portrait (secondary), and one detail (close-up). The gallery mixes all orientations. |
| Treatment | Minimal and consistent: no filters, no overlays except a subtle bottom scrim for text legibility where text sits on a photo. A single, uniform contrast/exposure correction may be applied to masters before import, never per-slot effects. |
| Cropping | Controlled by focal point data, not baked-in crops; mobile-specific 4:5 crops for hero and featured images. |
| Frames | Principal images get the chamfered facet; gallery tiles stay square-cornered. |
| Captions | Short, factual, localized; only where verified. |
| Alt text | Human-written per photo and per locale; describes content, not keywords. |
| Fallback | `ImagePlaceholder`: `ink` field, fine diagonal hatch, small "DIAMOND GYM" label, 2 px red edge, identical box/aspect to the real image. Never shipped visibly in a release build. |

---

## 6. Arabic typography and RTL considerations

1. `<html lang="ar" dir="rtl">` set by the Arabic root layout.
2. Mirror the **composition**, not just the text: hero main image moves to the start (left) edge, chamfer corner mirrors, list numerals and rules mirror, arrows flip.
3. Logical CSS properties only; no `left`/`right`, no `ml-/mr-` in components.
4. Arabic line-height is larger (display 1.15, body 1.75). No letter-spacing. No uppercase. No faux bold or italic.
5. Arabic display weights 700–800 are reserved for large sizes; body 400–500.
6. Latin brand text ("Diamond Gym"), phone numbers, and prices sit in isolated LTR runs (`dir="ltr"` / `<bdi>`) so punctuation and `+` signs do not reorder.
7. Spelling consistency: use one primary spelling of "العجمي" in headings; alternate spellings only in body copy where helpful for search (see SEO strategy).
8. Arabic copy is written natively, **not** machine-translated, and requires native-speaker review before release [?].
9. Check both languages at every breakpoint; Arabic strings are often shorter in lines but taller; buttons and nav must not clip.
10. Form: right-to-left input direction for names/notes; phone field forced LTR.

---

## 7. Page composition (single route per locale)

| | |
|---|---|
| Page objective | Turn a visitor into a WhatsApp conversation (join, ask about a plan, or request a free trial). |
| Audience question | "Does this gym look serious and is it close and affordable enough? How do I start?" |
| Primary CTA | WhatsApp (via JOIN NOW, plan CTAs, form, mobile action bar). Secondary: call, directions. |
| Section sequence | Hero → About (includes the "why Diamond" differentiators) → Programs → Membership → Gallery → Visit & Join → Footer |
| Purpose per section | Hero: identity and action. About: credibility and character. Programs: what you can do. Membership: what it costs and how to start. Gallery: proof by photography. Visit & Join: location, contact, lead capture. |
| Proof required | Real photos only. No testimonials, counters, or ratings unless real and supplied [C]. |
| Mobile-specific composition | Headline over a 4:5 hero crop with inset secondary photo, sticky action bar, full-screen menu, stacked pricing rows, 2-column gallery with a full-width featured tile. See `docs/visual-direction.md`. |

---

## 8. Anti-template review (acceptance checklist for every phase)

- Does any section read as a generic gym template?
- Do gradients, cards, rounded shapes, shadows, or animations appear without a stated purpose? (They should not appear at all.)
- Is the hero specific to Diamond Gym (real photos, the facet, the headline)?
- Is there at least one memorable visual decision per section?
- Does every section earn its place? Is any feature grid three identical cards?
- Is red still a signal (under ~10% of the viewport)?
- Is the Arabic page a designed composition, not a flipped copy?
