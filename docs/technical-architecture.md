# Technical Architecture — Diamond Gym

**Status:** PROPOSED v0.2 — awaiting owner approval. No implementation exists yet.
**Date:** 2026-11-14
**Supersedes:** the v0.1 discovery summary (Cloudflare-leaning hosting, Arabic-default routing, `_headers` file, `next/image` custom loader).

**Legend**
- **[C]** Confirmed by the owner.
- **[P]** Proposed by engineering; needs approval.
- **[?]** Pending information; must not be invented. Tracked in `docs/project-register.md`.

---

## 1. Context

| Item | Value |
|---|---|
| Product summary | Official website for Diamond Gym, Al Agamy, Alexandria, Egypt. Premium brand site and lead-generation tool. Primary conversion: WhatsApp message. [C] |
| Languages | English default at `/`; Arabic optional at `/ar/`. Full RTL for Arabic. No forced language redirect. [C] |
| Deployment target | Provider-neutral. Hosting undecided; no domain purchased. No Cloudflare- or Vercel-specific configuration in the repo. [C] |
| Backend / database | None in V1. Lead flow is a prefilled WhatsApp message. Must stay flexible for a future backend. [C] |
| Photography | Many real gym photos exist. The image architecture is built around real photography; placeholders are elegant fallbacks only. [C] |
| Traffic assumptions [P] | Local, mobile-dominant, low volume (no baseline data). All delivery is static assets, so scale is not a design driver. Mid-range Android on mobile networks is the performance reference device. |
| External services | WhatsApp click-to-chat (`wa.me`) [C]. Google Maps link [?]. Analytics provider [?]. Fonts self-hosted at build time. No third-party scripts at launch unless approved. |

---

## 2. Approved / proposed stack

| Layer | Choice | Status | Notes |
|---|---|---|---|
| Framework | Next.js App Router | [P] | Current stable at scaffold time; version pinned in lockfile. Static-export-**compatible**, not static-export-**dependent** (see §3.5). |
| Language | TypeScript, `strict`, `noUncheckedIndexedAccess` | [P] | |
| UI | React Server Components by default; Client Components only for real interactivity | [P] | |
| Styling | Tailwind CSS v4, CSS-first `@theme` tokens, logical utilities for RTL | [P] | |
| Validation | Zod | [P] | Form input; build-time validation of content files. |
| Image tooling | `sharp` (dev/build dependency) | [P] | Offline pipeline, see §5. |
| i18n | Typed dictionaries, no library | [P] | See ADR-0005. |
| Unit tests | Vitest | [P] | Pure logic only: WhatsApp utility, phone normalization, pricing selectors, content validation. |
| E2E / a11y | Playwright + axe | [P] | Run against the production build. |
| Quality | ESLint (flat config), Prettier + Tailwind plugin, `tsc --noEmit` | [P] | |
| Package manager / runtime | pnpm, Node LTS | [P] | |

**Explicitly excluded in V1:** database, ORM, auth, CMS, analytics SDKs (until chosen), animation library, UI kit, i18n library, `next/image` (ADR-0006), any provider-specific adapter or config.

---

## 3. Routing and localization architecture

### 3.1 URL map [C]

| URL | Locale | Role |
|---|---|---|
| `/` | English (default) | Canonical English homepage |
| `/ar/` | Arabic (RTL) | Canonical Arabic homepage |
| `/sitemap.xml`, `/robots.txt` | n/a | Generated metadata routes |
| `404.html` | bilingual | Static not-found page (see §3.6) |

`/en` does **not** exist (it would duplicate `/`). There is no `Accept-Language` redirect, no cookie-based redirect, and no geo redirect. [C]

### 3.2 Layout architecture — options evaluated

| # | Approach | Verdict |
|---|---|---|
| 1 | `app/[locale]/…` with `/` redirecting to `/en` | **Rejected.** Violates the owner decision (English at `/`, no forced redirect). |
| 2 | `app/[locale]/…` plus a rewrite so `/` serves English | **Rejected.** Needs middleware/proxy or host-level rewrites: not static, provider-specific. |
| 3 | Optional catch-all `app/[[...locale]]/layout.tsx` as the single root layout, `generateStaticParams` → `/` and `/ar` | **Viable fallback.** Gives soft client navigation between languages. Costs: a dynamic segment at the app root accepts any first-level path (must be hard-rejected with `dynamicParams = false`), root-level not-found has no layout to render inside, and the behaviour is harder to reason about. |
| 4 | **Two root layouts via route groups:** `app/(en)/layout.tsx` + `page.tsx` → `/`; `app/(ar)/ar/layout.tsx` + `page.tsx` → `/ar/`; **no** top-level `app/layout.tsx` | **Chosen [P].** Each root layout sets its own `<html lang dir>`, fonts, and metadata with zero dynamic routing and no middleware. Fully static. Documented Next.js pattern. |
| 5 | One root layout with `lang`/`dir` set by client script | **Rejected.** Crawlers, screen readers, and first paint would see the wrong `lang`/`dir`. |

**Trade-offs of option 4 (validated against Next.js documentation):**
- Navigating between different root layouts triggers a **full page load**. For this site (one page per locale) that is acceptable: the switcher preserves the current hash (`/#membership` ↔ `/ar/#membership`) and both pages are small static documents. "Seamless" is delivered as *same-section, same-state-of-intent*, not as SPA soft navigation. If the owner considers the reload unacceptable, option 3 is the fallback after Spike S1.
- Without a top-level layout, a root `not-found.tsx` cannot be used (Next.js errors: no root layout). `global-not-found` exists but is **experimental** (`experimental.globalNotFound`, introduced in 15.4). See §3.6.

**Shared composition:** both route groups render one `HomePage` component with a `locale` prop. All section components receive `locale` and typed content; no section knows about routing. Duplication is limited to two thin layout files and two thin page files.

### 3.3 Localization model

- Locale type: `"en" | "ar"`. Direction derived from locale (`ltr`/`rtl`).
- Typed dictionaries `src/content/dictionaries/en.ts` (source of truth) and `ar.ts` (must satisfy the same type; a missing Arabic key is a compile error).
- Localized content in data files uses `{ en: string; ar: string }` objects.
- Layout uses CSS logical properties only (`ms-*`, `ps-*`, `text-start`, `inset-inline-*`); no physical left/right in components. Directional icons (arrows, chevrons) flip in RTL; brand and WhatsApp/phone glyphs do not.
- Phone numbers, prices, and Latin brand strings are wrapped in bidi-isolating elements (`dir="ltr"` / `<bdi>`).
- Fonts per locale are loaded by that locale's root layout only (English page does not download Arabic fonts).
- Numerals: Western digits in both locales [?] (assumption; see register). `Intl.NumberFormat` with `numberingSystem: "latn"` for EGP.

### 3.4 Language switcher

- Rendered as plain anchors to the other locale's canonical URL (`/` ↔ `/ar/`), with `hreflang` and `lang` attributes on the link.
- A tiny client island appends the current `location.hash` on click so the visitor lands on the same section.
- No persistence, no redirects. Visible in header and mobile menu.

### 3.5 Static-export constraints — validated

The architecture is designed to build with `output: "export"` **and** to run unchanged on a Node-capable host. Constraints checked:

| Static-export restriction | How the architecture complies |
|---|---|
| No middleware/proxy | None used. Routing is file-based only. |
| No `redirects`/`rewrites`/`headers` in `next.config` | None used. Redirect and header requirements are a **host requirements spec** (§10), applied at deploy time. |
| No default image optimization server | No `next/image`. Variants are pre-generated; `<picture>` is rendered natively (ADR-0006). |
| Dynamic segments need `generateStaticParams` | No dynamic segments (option 4). |
| No ISR / request-time rendering | None. All content is build-time. |
| Metadata routes must be static | `sitemap` and `robots` are static; absolute URLs come from a build-time env var. |
| Directory vs file output | `trailingSlash: true` → `out/ar/index.html`. Works on any static host without rewrite rules; canonical is `/ar/` (ADR-0004). Hosts redirect `/ar` → `/ar/`. |
| CSP and inline hydration scripts | Static export cannot inject per-request nonces. See §9 and Spike S4. |

### 3.6 404 handling

- Baseline [P]: a hand-authored `templates/404.html` (bilingual, inline CSS, links to `/` and `/ar/`), copied over Next's generic `out/404.html` by `scripts/postbuild.mjs` (Next generates its own English-only 404 when there is no root layout, and ignores `public/404.html`; a top-level `static/` folder is also reserved by Next). Honoured by most static hosts by convention; to be verified when the host is chosen.
- Upgrade path: evaluate `experimental.globalNotFound` in Spike S1; adopt only if stable behaviour is confirmed under export.
- Per-route `not-found` inside each group handles explicit `notFound()` calls (none expected in V1).

---

## 4. Component architecture

### 4.1 Layers

| Layer | Location | Rendering | Responsibility |
|---|---|---|---|
| Routes | `src/app/(en)`, `src/app/(ar)/ar` | Server | Root layouts (`html`, fonts, metadata), thin pages. |
| Page composition | `src/components/pages/HomePage.tsx` | Server | Orders sections; passes `locale`. |
| Sections | `src/components/sections/*` | Server | Hero, About, Programs, Membership, Gallery, Visit. |
| UI primitives | `src/components/ui/*` | Server unless noted | `SmartImage`, `ImagePlaceholder`, `Button`, `SectionHeading`, `PriceRow`, `ProgramRow`, `Field`. |
| Client islands | `src/components/islands/*` | **Client** | `MobileMenu`, `ScrollSpy`, `LocaleHashLink`, `GalleryLightbox`, `GalleryFilter`, `LeadForm`, `ActionBar` (mobile sticky bar visibility). |
| SEO | `src/components/seo/JsonLd.tsx`, `src/lib/seo/*` | Server | Metadata builders, JSON-LD, hreflang. |
| Domain logic | `src/lib/*` | Pure | i18n, leads/WhatsApp, phone, pricing selectors, gallery layout assignment, analytics wrapper. |
| Content | `src/content/*` | Data | Typed, Zod-validated at build. |

### 4.2 Client JavaScript budget [P]

First-load JS target ≤ ~90 KB gzipped including framework. Islands load only what they need; the lightbox and lead form are code-split and hydrate on visibility/interaction where practical. No animation library.

### 4.3 Directory structure [P]

```text
diamond-gym/
├── assets/
│   └── photos/                      # MASTER photos (committed; source of truth)
│       ├── hero/ interior/ equipment/ training/ exterior/ community/ …   # collections [?]
├── docs/
│   ├── product-brief.md  product-strategy.md  design-system.md
│   ├── visual-direction.md  technical-architecture.md  seo-strategy.md
│   ├── project-register.md
│   └── adr/0001-… .md
├── checklists/production-release.md
├── templates/404.html               # hand-authored bilingual 404 (copied to out/ after build)
├── scripts/
│   ├── build-images.mjs             # masters → variants + manifest
│   ├── check-images.mjs             # registry ↔ masters ↔ manifest consistency
│   └── check-launch.mjs             # release gate (pending data, placeholders, env)
├── public/
│   ├── brand/                       # logo (if supplied) [?], favicons, og image
│   └── images/                      # GENERATED variants (gitignored)
├── src/
│   ├── app/
│   │   ├── (en)/layout.tsx  (en)/page.tsx
│   │   ├── (ar)/ar/layout.tsx  (ar)/ar/page.tsx
│   │   ├── sitemap.ts  robots.ts
│   │   └── globals.css              # Tailwind v4 @theme tokens
│   ├── components/{pages,sections,ui,islands,seo}/
│   ├── content/
│   │   ├── site.ts  hero.ts  programs.ts  pricing.ts  photos.ts  gallery.ts
│   │   ├── schemas.ts               # Zod schemas for all content files
│   │   └── dictionaries/{en,ar}.ts
│   ├── generated/                   # image manifest (gitignored)
│   ├── lib/{i18n,leads,phone,pricing,gallery,seo,analytics,image}/
│   └── types/
├── tests/{unit,e2e}/
├── .env.example                     # variable NAMES only
├── .gitattributes  .editorconfig    # LF endings (Windows authoring)
└── next.config.ts  tsconfig.json  eslint.config.mjs  playwright.config.ts  vitest.config.mts
```

No `_headers`, `vercel.json`, `wrangler.*`, `netlify.toml`, or adapter packages exist in the initial repo.

---

## 5. Image pipeline

### 5.1 Principles

1. Real photography is the primary visual strategy [C]. Placeholders exist only as defensive fallbacks and for unreleased slots.
2. One **photo registry** is the single source of truth for every image on the site.
3. Heavy work happens offline (build step), never in the browser or at request time.
4. The output works on any static host (immutable, content-hashed filenames).
5. Adding photos is a documented, low-friction workflow.

### 5.2 Inputs

- Master files: `assets/photos/<collection>/<photo-id>.jpg` (or `.png`). The filename stem **is** the photo id (kebab-case).
- Recommended masters: JPEG/PNG exported at **≥ 2400 px** on the long edge for hero candidates, **≥ 1600 px** for others; cap at ~3200 px to keep the repository lean. The script warns on files > ~6 MB or < 1200 px.
- HEIC (iPhone) is **not** a supported input (prebuilt `sharp` binaries lack HEIC support). Export to JPEG first.
- Collections are folders. Initial collection names are provisional until the photos are reviewed [?].

### 5.3 Processing (per master)

1. Auto-orient from EXIF, then **strip all metadata** (GPS, device, timestamps). Privacy requirement; nothing from EXIF ships.
2. Never upscale: widths larger than the master are skipped.
3. Generate width variants per **profile**:

| Profile | Used by | Widths (px) |
|---|---|---|
| `hero` | Hero slots | 640, 960, 1280, 1920, 2560 |
| `standard` | About, programs, gallery tiles, lightbox | 480, 720, 1080, 1440, 1920 |
| `mobile-crop` | Slots flagged for a mobile-specific crop (hero, featured) | 4:5 crop around the mobile focal point at 480, 720, 960 |

4. Encode each width as **AVIF** (primary) and **WebP** (fallback). Starting quality targets: AVIF ≈ 50, WebP ≈ 78; tuned in Spike S2 against the real photos.
5. Produce a tiny blurred preview (~20 px wide, base64) and a dominant colour for the loading background.
6. Name outputs `{id}-{width}w-{hash8}.{ext}`, where `hash8` derives from master bytes + profile parameters (immutable-cache friendly; changes automatically when a master or setting changes).
7. Cache by hash in a gitignored directory so unchanged photos are skipped on rebuilds.
8. Emit a **manifest** (gitignored, regenerated): per photo id → intrinsic width/height, available variants, blur, dominant colour, collection.
9. `check-images` verifies exact-case filename matches (Windows is case-insensitive; Linux CI is not), registry entries without masters, masters without registry entries, and missing alt text.

### 5.4 Registry (`src/content/photos.ts`)

One entry per photo: `id`, `collection`, localized `alt` (`en`, `ar`), optional localized `caption`, `focal` (x,y in 0–1), optional `mobileFocal`, optional `crops`, `gallery` (show in gallery), `featured`, `order`. Intrinsic dimensions are **never hand-entered**; they come from the manifest. Sections reference photos by id (hero slots, program images) or by collection/flag (gallery).

### 5.5 Rendering (`SmartImage`, Server Component)

- Looks up the photo in the manifest at build time; renders `<picture>` with AVIF and WebP `<source>` elements and a WebP `<img>` fallback; `width`/`height` from the manifest (no CLS); `sizes` supplied per slot; `object-position` from the focal point.
- Mobile art direction: `<source media="(max-width: 767px)">` using `mobile-crop` variants where the slot defines one.
- Loading strategy: only the hero main image is `fetchpriority="high"` and preloaded; everything else `loading="lazy"` and `decoding="async"`. The tiny blur/dominant colour is the loading background.
- Fallback: if a photo id is unknown or has no generated variants, render `ImagePlaceholder` (same box, same aspect, brand-styled) and emit a build warning. `check-launch` fails a production release if any visible slot resolves to a placeholder.
- Alt text is human-written per photo and per locale. Decorative repeats use empty alt.

### 5.6 Operator workflow — adding photos

1. Export the photo as JPEG (≥ 1600 px long edge; ≥ 2400 px for hero candidates). Name it in kebab-case, e.g. `free-weights-floor-01.jpg`.
2. Put it in `assets/photos/<collection>/`.
3. Add **one** object to `src/content/photos.ts` (collection, alt EN/AR, focal point; set `gallery: true`; `featured` optional).
4. Run `pnpm images` (also runs automatically before `dev` and `build`).
5. Check the result locally; commit the master + registry change.
6. To use it in the hero or a program, reference its id in `hero.ts` / `programs.ts`.

No component edits are required at any step.

### 5.7 Repository weight and build time [P, to measure]

Masters (~0.3–1 MB each after export) are committed. Generated variants are **not** committed (they would add tens of MB per hundred photos). The build host therefore needs Node and `sharp`'s prebuilt Linux binaries. **Risk:** cold AVIF encoding of a large photo set can be slow on build servers. Spike S2 measures this on the real photos. Revisit trigger (ADR-0007): if a cold build exceeds ~5 minutes or the host rejects the build step, commit generated output or use LFS/object storage.

### 5.8 Gallery behaviour

- Source: all photos with `gallery: true`, ordered by `order` then registry order; categories from `collection`.
- Layout: dense grid; each tile is assigned a shape (wide / tall / square / featured) from its real aspect ratio and `featured` flag by a pure function (`src/lib/gallery`), unit-tested for 5, 20, and 60+ photos.
- Page weight: first batch (~12) rendered; remainder behind "Show more". Scales to 50+ without redesign.
- Lightbox: native `<dialog>`, keyboard (←/→/Esc), swipe, focus return, live position counter, neighbour preloading, caption from the registry.

---

## 6. Content and data architecture

### 6.1 Principle

Editable content lives in typed files under `src/content/`. Zod schemas validate every file at build time, so a bad edit fails `pnpm build` with a readable message. Presentation never contains business facts.

### 6.2 Files

| File | Contents | Invariants (build-time) |
|---|---|---|
| `site.ts` | Business name (EN/AR), address (EN/AR), phone, WhatsApp number (E.164), email, coordinates, Maps place URL, social URLs, opening hours, domain/site URL | Unknown values are `null`; WhatsApp number valid E.164; social URLs only if provided. |
| `photos.ts` | Photo registry (§5.4) | Unique ids; id ↔ master file; alt present for both locales before release. |
| `hero.ts` | Ordered slots `{ role: main/secondary/detail, photoId, mobileCrop?, caption? }` | Exactly one `main`; ≤ 3 slots; photo ids exist. |
| `programs.ts` | `{ id, name, summary, photoId, order, active, cta? }` (localized text) | Unique ids; count-agnostic layout; empty list hides the section. |
| `pricing.ts` | `{ id, name, duration, price \| null, originalPrice?, description?, benefits[], featured, active, order, ctaLabel? }` (localized text); plus `pricePolicy: "public" \| "inquiry-only"` [?] | Unique ids; ≤ 1 featured; `originalPrice > price` when both present; `price: null` renders an inquiry CTA, never a number; inactive plans never reach the UI. |
| `gallery.ts` | Collection display names (EN/AR), order, initial batch size | Collections referenced by photos exist. |
| `dictionaries/*` | UI strings and section copy | Arabic must satisfy the English type. |

Prices, programs, hours, opening times, social profiles, and Maps data are **pending** [?]; seed values are `null`/empty, never plausible-looking fakes.

### 6.3 Pending-verification mechanism

- Unknown facts are `null` (or the list is empty) in the data files. UI hides or degrades gracefully (e.g. no hours row; inquiry CTA instead of price).
- `pnpm check:launch` prints a **Pending report** and, in release mode, fails on any pending item marked *required for launch* in the register.
- `docs/project-register.md` is the human-readable ledger of confirmed vs assumed vs pending items.

---

## 7. Lead generation architecture (V1)

### 7.1 Flow

Visitor action → validated lead input → localized message template → WhatsApp URL → opens WhatsApp (app on mobile, WhatsApp Web on desktop) with the message prefilled. No data leaves the browser except via the visitor's own WhatsApp send. [C]

### 7.2 Modules (`src/lib/leads/`, `src/lib/phone`)

| Module | Responsibility |
|---|---|
| `schema` | Zod `LeadInput`: `type` (`membership` / `trial` / `general`), `name`, optional `phone`, optional `planId` / `programId`, optional `preferredDate`, optional `notes`, `locale`. |
| `messages` | Message templates per `type` × `locale`. Arabic templates require native review [?]. |
| `whatsapp` | `buildWhatsAppUrl(number, text)` → `https://wa.me/<digits>?text=<encoded>`. |
| `phone` | Normalization of Egyptian input (`011…`, `+20 11…`, `0020…`) to E.164. |
| `channel` | `LeadChannel` interface (`submit(lead) → result`) with a single V1 implementation, `WhatsAppChannel`. A future `ApiChannel` replaces it without touching UI. |

### 7.3 WhatsApp URL utility — specification

- Digits only in the phone segment; reject if not 8–15 digits after normalization; Egyptian local format (leading `0`) → country code `20`.
- Message text trimmed; internal whitespace collapsed; newlines normalized; encoded with `encodeURIComponent` (UTF-8, safe for Arabic).
- Visitor-supplied fields are stripped of control characters and Unicode bidi override/isolate characters (spoofing defence).
- Length cap (~900 characters before encoding); `notes` is truncated first, with a visible character counter in the form.
- Pure and deterministic; no environment access inside the function.
- Link attributes: `target="_blank" rel="noopener noreferrer"`.

**Required unit tests:** local-format normalization, `+20`/`0020` forms, invalid numbers, Arabic text round-trip, newline handling, bidi-character stripping, length truncation order, plan/program interpolation, each message template in both locales.

### 7.3b Form behaviour

Client-side Zod validation with inline errors, loading state, and a success state that shows an explicit **"Open WhatsApp"** link in case the automatic open is blocked. Spam protection is not applicable in V1 (no submission endpoint); the honeypot/Turnstile/rate-limit items return only if a backend is added.

### 7.4 Future backend seam

`LeadChannel` is the only seam. Adding persistence means: a new channel implementation, a server endpoint on a host that supports it, server-side Zod re-validation, rate limiting, and a retention policy. None of it requires UI changes. Triggers are listed in `docs/product-strategy.md`.

---

## 8. Security and privacy (V1)

| Concern | Approach |
|---|---|
| Secrets | None required. `.env.example` lists variable names only. |
| Personal data | Not stored or transmitted by the site. Cookieless analytics preferred [?]. |
| Third parties | WhatsApp and Google Maps via outbound links only. No embeds at launch; any embed is click-to-load. |
| Content security | See §9 (host requirements). Static export prevents nonces; policy trade-offs are tracked in Spike S4. |
| Input handling | Visitor text is only ever URL-encoded into a WhatsApp link, never rendered as HTML. Control and bidi characters stripped. |
| Image privacy | EXIF stripped in the pipeline. Identifiable people in photos require the owner's consent confirmation [?]. |
| Compliance | If a backend is later added, confirm obligations under Egypt's Personal Data Protection Law (Law 151/2020) before collecting leads. |

---

## 9. Operational concerns

| Topic | Decision |
|---|---|
| Environment variables | `NEXT_PUBLIC_SITE_URL` (absolute origin; required for production build), `NEXT_PUBLIC_SITE_ENV` (`production` / `preview`), analytics variables **only after** a provider is chosen [?]. |
| Preview indexing | Non-production builds emit `noindex` metadata and a disallow-all `robots.txt` (no header support needed). `check-launch` fails if a production build lacks a real site URL. |
| Database migrations | Not applicable. |
| Build | `pnpm build` runs image build → content validation → typecheck → Next build; output directory `out/`. |
| Deployment and rollback | Any static host serving `out/`. Rollback = redeploy a previous commit. Build output is immutable and hash-named. |
| Monitoring | External uptime check on `/` and `/ar/`; Search Console; analytics events [?]. No runtime error reporting needed (static). |
| Scheduled jobs | None. |
| Backup | Git history (including masters) is the backup. Keep one off-repo copy of original full-resolution photos. |
| Authoring environment | Windows 11 + VS Code: LF line endings enforced; exact-case filename checks; CI on Linux runs the full build. |

---

## 10. Host requirements (provider-neutral specification)

These are requirements to satisfy when a host is selected. They are **not** implemented as provider files in the repo.

- Serve the `out/` directory; resolve directory URLs to `index.html`.
- `/ar` → `/ar/` redirect; `http` → `https`; one canonical host (apex or `www`) with the other redirecting.
- Serve `404.html` with a 404 status for unknown paths.
- Compression (Brotli preferred, gzip fallback) for HTML, CSS, JS, JSON, SVG; correct MIME types for `avif`, `webp`, `woff2`.
- Caching: `/_next/static/*`, generated image variants, and font files are content-hashed → long-lived immutable cache; HTML short/revalidating.
- Security headers: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` (deny unused features), clickjacking protection (`frame-ancestors` / `X-Frame-Options`), and a Content-Security-Policy. Static export emits inline hydration scripts, so the baseline CSP must permit them (`'unsafe-inline'` for scripts, or a post-build hash-based policy). Spike S4 decides; this is a documented trade-off.
- Host choice is **gated** by this list plus: free/low-cost commercial use, latency from Egypt, custom domain + TLS, build-step support for `sharp`.

---

## 11. Testing strategy

| Level | Scope |
|---|---|
| Static checks | `tsc --noEmit`, ESLint, Prettier, `check-images`, content schema validation. |
| Unit (Vitest) | WhatsApp URL builder, phone normalization, message templates (EN/AR), pricing selectors/invariants, gallery shape assignment, i18n completeness. |
| E2E (Playwright, production build) | Both locales render with correct `lang`/`dir`; switcher preserves hash; nav and scroll targets; every CTA's `href`; form validation + success; lightbox keyboard/swipe; gallery at 5/20/60 fixtures; pricing add/remove fixtures; no console errors; no failed network requests; no placeholder visible on release build. |
| Accessibility | axe in Playwright for both locales and key states; manual keyboard + screen-reader pass; RTL visual review. |
| Performance | Lighthouse (mobile, throttled) on the production build; budgets in `checklists/production-release.md`. |
| Cross-device | Real-device pass: mid-range Android (Chrome), iPhone (Safari), desktop (Chrome/Edge/Firefox/Safari). |

---

## 12. Technical trade-offs and risks

| Decision | Alternative | Why this | Revisit when |
|---|---|---|---|
| Two root layouts | Optional catch-all single root | Simplest correct `lang`/`dir`, fully static | Owner rejects full-page-load language switch, or Spike S1 fails |
| Native `<picture>` from manifest | `next/image` + custom loader | No dependence on Next image config; works identically on any host or Node deployment; zero client JS | Owner requires `next/image` conventions |
| Generated images not committed | Commit variants | Keeps repo lean | Cold build too slow or host cannot run the step |
| Hand-rolled i18n | `next-intl` | ~2 locales, static content, no extra runtime | More locales or per-locale routes are added |
| Native `<dialog>` lightbox | Library | Accessible primitives for free, no dependency | Cross-browser swipe/focus defects appear in testing |
| No backend | Lead database | Owner decision; WhatsApp is the channel | Triggers in product strategy |

### Spikes (all in Phase 1, before feature work)

| ID | Question | Pass criteria |
|---|---|---|
| S1 | Does the two-root-layout structure export cleanly? | `out/index.html` has `lang="en" dir="ltr"`; `out/ar/index.html` has `lang="ar" dir="rtl"`; metadata/hreflang correct; sitemap/robots generated; 404 strategy works. Fallback: option 3. |
| S2 | Image pipeline throughput and size on the real photo set | Cold build time, per-photo output size, AVIF/WebP quality choice approved visually. |
| S3 | Font payload and Arabic specimens with real copy | ≤ ~120 KB font transfer per locale; headline and body legible on a mid-range Android. |
| S4 | CSP viable under static export | Documented baseline policy that does not break hydration or analytics. |
| S5 | RTL mirrored hero and gallery composition | Visual sign-off on `/ar/` at mobile and desktop. |

---

## 13. Revised implementation roadmap

| Phase | Deliverable | Exit gate |
|---|---|---|
| 0 | Documents approved (this set) | Owner approval |
| 1 | Foundation + spikes S1–S5: scaffold, tooling, tokens, fonts, i18n core, root layouts, content schemas, image pipeline, registry, CI | Typecheck, lint, build pass; spikes reported with measured results |
| 2 | Layout and primitives: `SmartImage`, `ImagePlaceholder`, buttons, headings, header/footer, mobile menu, language switcher | Both locales navigable, mobile + desktop |
| 3 | Hero and About with real photos | LCP measured on production build |
| 4 | Programs and Membership | Add/remove-plan tests pass; pending-data states verified |
| 5 | Gallery and lightbox | Verified at 5, 20, 60+ photos |
| 6 | Visit/Join: form, WhatsApp utility, action bar, directions link | Utility tests green; real-device check |
| 7 | SEO: metadata, hreflang, JSON-LD, sitemap, robots, OG | Structured-data and hreflang validation |
| 8 | QA and release gate | `checklists/production-release.md` fully satisfied |

Each phase ships as batches of ~6–10 files with exact paths, a verification block (`pnpm typecheck && pnpm lint && pnpm build` plus applicable tests), and a suggested commit message.
