# SEO Strategy — Diamond Gym

**Status:** PROPOSED v0.2 — awaiting owner approval.
**Date:** 2026-11-14
**Legend:** **[C]** confirmed · **[P]** proposed · **[?]** pending

**Honesty notes.** No keyword-volume data, ranking data, or Search Console history has been reviewed; nothing here promises rankings or positions [C]. The site is one factor; for a single-location gym, the Google Business Profile and proximity usually matter more. All claims in titles/descriptions are limited to verified facts.

---

## 1. Business and search context

| | |
|---|---|
| Market / country | Egypt; Alexandria; neighbourhood: Al Agamy (Agami) [C] |
| Languages | English default at `/`; Arabic secondary at `/ar/` [C] |
| Audience [P] | Local prospective members searching on phones, in Arabic and English. The Arabic share of local search volume is likely large but **unverified**, so the Arabic page receives full SEO treatment and native-quality copy despite being secondary. |
| Search intent | Local/transactional: "gym in Agami", "Diamond Gym Alexandria", Arabic equivalents. Navigational: brand queries. |
| Conversion goal [C] | WhatsApp inquiry (join, plan question, free-trial request); secondary: call, directions. |

---

## 2. Search opportunity

| Topic / query theme | Intent | Relevant route | Evidence / research | Priority |
|---|---|---|---|---|
| Diamond Gym Alexandria | Navigational/brand | `/` | Brief target; no volume data | High |
| Gym in Al Agamy / Agami | Local transactional | `/` | Brief target; no volume data | High |
| Fitness center in Agami | Local transactional | `/` | Brief target | Medium |
| دايموند جيم العجمي | Navigational/brand (AR) | `/ar/` | Brief target | High |
| جيم في العجمي | Local transactional (AR) | `/ar/` | Brief target | High |
| جيم في الإسكندرية | Broader local (AR) | `/ar/` | Brief target; broader and more competitive | Medium |
| "Gym near me" / جيم قريب مني | Proximity | none (not on-page) | Driven by Google Business Profile and proximity; not a page target | Handled via GBP |

Keyword research (volume, variants, spelling variants such as العجمي/العجمى, Agami/Agamy/Al Agamy) is a Phase 7 task using Search Console and free tools; results will update this table [?].

---

## 3. Page mapping

| Route | Search intent | Unique title (draft) | Meta description (draft) | Canonical | Index? |
|---|---|---|---|---|---|
| `/` | Brand + local (EN) | `Diamond Gym — Gym in Al Agamy, Alexandria` | `Diamond Gym in Al Agamy, Alexandria: strength training, fitness and muscular development. Message us on WhatsApp to join or request a free trial.` | `https://<domain>/` | Yes |
| `/ar/` | Brand + local (AR) | `دايموند جيم — جيم في العجمي، الإسكندرية` | `دايموند جيم في العجمي بالإسكندرية: تمارين القوة واللياقة وبناء العضلات. تواصل معنا عبر واتساب للاشتراك أو لطلب تجربة مجانية.` | `https://<domain>/ar/` | Yes |
| `/404.html` | n/a | `Page not found — Diamond Gym` | n/a | No (`noindex`, 404 status) |

- Titles stay ≲ 60 characters; descriptions ≲ 155. Drafts use only verified facts. "Free trial" wording depends on the owner confirming the offer and its terms [?]; Arabic drafts need native review [?].
- Future pages (e.g., `/programs/[slug]`) are added only if there is real, unique content for them.

---

## 4. Technical requirements

### 4.1 Canonical and trailing-slash policy
- Self-referencing absolute canonicals built from `NEXT_PUBLIC_SITE_URL` (required at production build).
- `trailingSlash: true`: canonical Arabic URL is `https://<domain>/ar/`. The host must 301 `/ar` → `/ar/` (see host requirements). Hash anchors are never canonicalised.
- One canonical host (apex or `www`), decided with the domain [?].

### 4.2 Hreflang
- Each page declares: `en` → `/`, `ar` → `/ar/` (optionally region-specific `ar-EG`, `en-EG` to be decided in Phase 7 [?]), and `x-default` → `/`.
- Relationships are reciprocal and also declared in the sitemap.
- No automatic redirect by browser language or IP [C], so crawlers see both versions.
- `<html lang>` and `dir` are set per root layout.

### 4.3 Metadata
- Unique `title` and `description` per locale; Open Graph (`og:title`, `description`, `url`, `type=website`, `locale` = `en_US` / `ar_EG`, `locale:alternate`, `site_name`, image) and Twitter card metadata.
- OG image: a real Diamond Gym photograph, 1200×630, one per locale if text is overlaid [?].
- Theme colour and favicons from the brand assets [?].

### 4.4 Sitemap and robots
- `sitemap.xml`: two URLs with `xhtml:link` alternates for each. `lastmod` only if it reflects real content changes; otherwise omitted.
- `robots.txt`: allow all and reference the sitemap **in production**; disallow all and emit `noindex` meta in any non-production build (env flag, no header support required).
- 404 page: `noindex`.

### 4.5 Structured data
- One JSON-LD `ExerciseGym` (schema.org) per page, with a stable `@id`:
  - Include (verified/confirmed only): `name`, `url`, `telephone` (E.164), `email` [C from brief], `address` (`PostalAddress`; `addressLocality` Alexandria, `addressCountry` EG; street from the brief), `image` (real photos), `inLanguage`.
  - Add when supplied: `geo`, `hasMap`, `openingHoursSpecification`, `sameAs` (verified profiles only) [?].
  - **Never** include: ratings/reviews unless real and visible, `priceRange`, offers/prices not confirmed, FAQPage markup (Google restricts FAQ rich results, so it provides no benefit).
- Structured data must mirror visible page content.

### 4.6 Redirect policy
Host-level only: `http` → `https`; non-canonical host → canonical host; `/ar` → `/ar/`. No redirects by language.

### 4.7 Internationalization / hreflang
As §4.2. Locale-specific content must be genuinely localized (not a thin machine translation).

### 4.8 Pagination / filtering
Gallery "Show more" and category filters are client-side states with no separate URLs; all gallery images exist in the HTML (lazy-loaded) so they are discoverable. No parameterised URLs are generated.

### 4.9 Private and staging route exclusion
Non-production builds: `noindex` + disallow-all robots. `check-launch` fails a production build if the site URL is unset or a placeholder.

---

## 5. English-default SEO [C]

- `/` is the English canonical and the `x-default`.
- English copy uses "Al Agamy" as the primary place name, with "Agami" mentioned once naturally in the location copy [P]; "Alexandria, Egypt" in the first screen of text.
- H1: the brand headline from the brief is a brand statement, so the title tag and an accessible location line (visible text near the hero, e.g. "Gym in Al Agamy, Alexandria") carry the local intent rather than stuffing the H1.
- Semantic structure: one H1; H2 per section; descriptive link text; image alt written for content.

## 6. Arabic SEO

- `/ar/` has its own unique title, description, headings, and alt text; copy written natively and reviewed by a native speaker [?].
- Primary spelling "العجمي" in headings and title; common variant spelling (e.g. "العجمى") only where natural in body copy.
- Brand rendering "دايموند جيم" matches the Google Business Profile Arabic name exactly.
- Risk: Arabic searchers may be shown `/` if hreflang is wrong or Arabic content is thin; mitigated by reciprocal hreflang, full-quality Arabic content, and monitoring per-locale performance in Search Console.

## 7. Local SEO — Agami and Alexandria

On-site:
- Prominent NAP (name, address, phone) in the Visit section and footer, identical in format to the Google Business Profile, in both languages. Phone in a click-to-call link.
- `ExerciseGym` JSON-LD with the verified address (and geo when supplied).
- Natural neighbourhood mentions ("Al Agamy, Alexandria") in the About and Visit copy; no keyword stuffing, no doorway pages.
- Real photos of the gym, with alt text describing what is visible.
- Directions link to the verified Google Maps listing [?].

Off-site: see §9.

---

## 8. Content quality

| Item | Plan |
|---|---|
| Searcher's question answered | Where is it, what is it like inside, what does it cost, how do I start? |
| Original value / expertise | Real photography, real facilities information, clear membership info. |
| Supporting evidence | Only real material. No fabricated testimonials, statistics, or awards [C]. |
| Internal links | Anchors between sections; language switcher with `hreflang`; footer links. |
| Image context and alt text | Human-written alt per photo and per locale; no keyword stuffing. |
| Last reviewed date / owner | Owner to be named [?]; review dates recorded in `docs/project-register.md`. |

---

## 9. Google Business Profile strategy

Google Business Profile (GBP) is the primary local-ranking lever and must be handled by the owner (engineering cannot verify or edit it).

1. **Claim and verify** the profile (or confirm existing ownership) using the owner's Google account [?]. Establish whether a profile already exists and who controls it.
2. **Name:** the real-world business name only ("Diamond Gym"); no keywords or location appended (against Google guidelines). Arabic name "دايموند جيم" added where Google supports it.
3. **Category:** primary "Gym"; secondary categories only for services genuinely offered [?].
4. **NAP consistency:** identical name, address, and phone across GBP, site, and social profiles; record the canonical strings in `site.ts`.
5. **Hours:** enter only confirmed hours [?]; keep website and GBP in sync, including holidays.
6. **Website and links:** website URL once a domain exists, with a UTM-tagged link to separate GBP traffic; add the WhatsApp number if the profile supports messaging.
7. **Photos:** upload real photos from the same pool (exterior, interior, equipment, training), refreshed periodically. Cover and logo images from brand assets [?].
8. **Reviews:** ask real members for reviews with a simple link/QR; never buy, fake, or gate reviews; respond to every review in the reviewer's language.
9. **Updates:** occasional posts only when real news exists (new equipment, schedule changes).
10. **Attributes / description:** factual description (no superlatives that cannot be verified), accurate attributes.
11. **Monitor:** insights for searches, calls, direction requests, and website clicks; compare with site events.

---

## 10. Measurement

| | |
|---|---|
| Search Console | Domain property once the domain exists; submit the sitemap; monitor each locale separately. |
| Analytics | Cookieless provider preferred; provider not chosen [?]. |
| Conversion events | `whatsapp_click` (by section/plan), `call_click`, `directions_click`, `form_submit_whatsapp`, `language_switch`. Parameters: locale, section, plan id. |
| Baseline | None yet; the first 4–8 weeks after launch set the baseline. No invented targets. |
| Review cadence | Monthly: Search Console queries/pages by locale, GBP insights, conversion events, Core Web Vitals field data; quarterly content/photo refresh. |

---

## 11. Phase 7 implementation checklist

- [ ] Metadata, canonical, hreflang and OG implemented for both locales.
- [ ] `sitemap.xml` includes alternates; `robots.txt` correct per environment.
- [ ] JSON-LD validated with the Rich Results Test and the Schema Markup Validator; matches visible content.
- [ ] hreflang validated reciprocally; `x-default` set.
- [ ] No unverified fact appears in metadata or JSON-LD.
- [ ] GBP actions completed by the owner and NAP matches exactly.

---

## 12. Update 2026-11-17 (two branches)

- Titles and descriptions now say "Alexandria / two branches" and list only the four confirmed programs (Box, Football, Fitness, Gymnastics): `Diamond Gym — Two Branches in Alexandria` / `دايموند جيم — فرعان في الإسكندرية`. One supplied location is in Amreya, not Al Agamy, so "Al Agamy" is no longer asserted for the whole business (register P-29).
- JSON-LD is an `@graph`: one `ExerciseGym` for the business (name, url, logo, image, phone, email) and one per branch **only when its location is confirmed** (own address as supplied, own `hasMap`). Until P-21 is resolved no branch address is published.
- Open Graph image: `/brand/og.png` (supplied logo on black). Favicon: `/brand/icon.png`.
- Google Business Profile: create or verify one profile per branch (two locations), each with its own address, phone and hours; use the same names as `site.ts`.
