# Diamond Gym — official website

Premium athletic-editorial website for Diamond Gym (Al Agamy, Alexandria). English at `/`, Arabic (full RTL) at `/ar/`. Static export, provider-neutral, WhatsApp-first lead handling. No backend, database, auth or CMS.

Requirements: Node 22+, pnpm.

```powershell
pnpm install
pnpm dev                # http://localhost:3000  and  http://localhost:3000/ar/
pnpm check              # typecheck + lint + unit tests + format check
pnpm build              # static export to out/
pnpm start              # serve out/ at http://localhost:4173 (like a static host)
pnpm exec playwright install chromium   # once
pnpm e2e                # browser tests against the built site (run pnpm build first)
pnpm check:launch       # release gate: fails while required content is still pending
```

## Editing content (no component changes needed)

| What | File |
|---|---|
| Phone, WhatsApp number, email, socials, hours, **branches and their Google Maps locations** | `src/content/site.ts` |
| Membership plans and prices (one list per branch) | `src/content/pricing.ts` |
| Programs | `src/content/programs.ts` |
| Hero photo slots | `src/content/hero.ts` |
| Photo registry (alt text, focal points, gallery membership) | `src/content/photos.ts` |
| All UI text, both languages | `src/content/dictionaries/en.ts`, `ar.ts` |

Unknown facts are `null`; the UI hides or degrades them. Never fill a value that the owner has not confirmed (`docs/project-register.md`).

## Adding photos

1. Export a JPEG (>= 1600 px long edge; >= 2400 px for the hero).
2. Save it as `assets/photos/<collection>/<id>.jpg`, e.g. `assets/photos/hero/hero-main.jpg` (the file name is the id: kebab-case).
3. Add one entry with the same id to `src/content/photos.ts` (alt text in English and Arabic, focal point; `gallery: true` to show it in the gallery).
4. `pnpm images` (also runs before `dev` and `build`). It writes AVIF + WebP variants and strips all metadata.

Photos in use: `hero-main`, `hero-secondary`, `hero-detail`, `about-portrait`, `about-landscape`, `about-detail`, `program-fitness`. Slots still waiting for a real photo (clean placeholder until then): `program-box`, `program-football`, `program-gymnastics`.

Not used on purpose: marketing flyers (they print coach names, class days and age wording), photos of people (consent not confirmed), the 3D architectural renders (not photographs of the real gym).

## Docs

`docs/` holds the product strategy, design system, visual direction, technical architecture, SEO strategy, ADRs and the project register. `checklists/production-release.md` is the launch checklist. `docs/implementation-status.md` records what is built and what is pending.

## Branches and Google Maps

The two supplied locations (Plus Code, address, Google Maps link) are stored verbatim in `src/content/site.ts` under `locations`. Which location belongs to which branch is **not yet confirmed by the owner**, so each branch has `locationId: null` and the site shows "Location 1 / Location 2". To confirm, set `locationId: "location-1"` / `"location-2"` on each branch (as the owner confirms); the cards then show the branch names, and the JSON-LD gains one `ExerciseGym` node per branch. Branch-specific `phone` and `openingHours` live on each branch and appear under that branch only.
