# Product Strategy — Diamond Gym

**Status:** PROPOSED v0.1 — awaiting owner approval.
**Date:** 2026-11-14
**Legend:** **[C]** confirmed · **[P]** proposed · **[?]** pending

---

## 1. Product definition

- **What:** The official Diamond Gym website (Al Agamy, Alexandria): a premium brand presence whose job is to convert visitors into WhatsApp conversations that become members [C].
- **Primary goal [C]:** turn website visitors into real gym members.
- **Secondary goals [C]:** be discoverable on Google, showcase the gym through real photography, present membership options clearly, and make contact effortless.
- **V1 scope [C]:** one page per language (`/`, `/ar/`), no database, no backend, no accounts, no online payment, no booking calendar, no blog.

### Audience hypotheses [P — unverified; validate after launch]

| Segment | Likely need | What the site must do |
|---|---|---|
| Nearby residents searching on a phone | "Is there a serious gym close to me, and what does it cost?" | Show real photos, address, price (if public), and a one-tap WhatsApp/call. |
| Existing-gym switchers | "Is this better than where I train?" | Show equipment, atmosphere, variety; make a free-trial request easy. |
| First-timers | "Will I feel comfortable? How do I start?" | Clear next step, friendly tone, trial request. |
| Arabic-first users | Same needs in Arabic | Full-quality `/ar/` experience, not a translation afterthought. |

---

## 2. Conversion strategy

### 2.1 Principles
1. **One primary action everywhere:** message the gym on WhatsApp.
2. **Reduce steps:** the shortest path is one tap (header/hero/action bar → WhatsApp with a ready message).
3. **Be honest about what happens:** the form prepares a WhatsApp message; it does not store anything [C].
4. **No fabricated proof:** no testimonials, counters, or ratings unless real [C].
5. **Mobile first:** most visitors are expected on phones [P].

### 2.2 CTA hierarchy

| Priority | CTA | Destination |
|---|---|---|
| 1 | JOIN NOW / membership CTAs | WhatsApp (membership message) |
| 2 | BOOK A FREE TRIAL | WhatsApp (trial message) [terms pending] |
| 3 | Call | `tel:` link |
| 4 | Directions | Google Maps link (verified URL pending [?]) |
| 5 | Email | `mailto:` link |

### 2.3 CTA placement

| Location | CTA(s) |
|---|---|
| Header (all breakpoints) | JOIN NOW |
| Hero | JOIN NOW (primary), BOOK A FREE TRIAL (secondary) |
| About | Quiet text link to Programs/Membership |
| Programs (per row, optional) | "Ask about this program" → WhatsApp with program prefilled |
| Membership (per plan) | Plan CTA → WhatsApp with plan prefilled; inquiry CTA when price is `null` |
| Gallery | Closing CTA after the grid |
| Visit & Join | Form (GET STARTED), WhatsApp, Call, Directions, Email |
| Mobile action bar (after hero) | WhatsApp + Call |
| Footer | WhatsApp, Call |

---

## 3. Visitor journeys

### J1 — Local search on mobile (primary)
Google (maps/organic) → site (`/` or `/ar/`) → scrolls hero and gallery (trust) → membership (price) → taps WhatsApp (plan prefilled) → sends message.
*Success event:* `whatsapp_click` (plan/section). *Friction to remove:* slow first load, hidden price, unclear next step.

### J2 — From Google Business Profile
GBP "Website" click (UTM-tagged) → site → Visit section/directions or WhatsApp.
*Success events:* `directions_click`, `call_click`, `whatsapp_click`.

### J3 — Social referral (if social profiles exist [?])
Instagram/Facebook link → site → gallery → free-trial request.

### J4 — Arabic-first visitor
Arabic search → `/ar/` → same journeys, fully localized; language switch available but never forced [C].

### J5 — Comparison shopper
Opens membership, wants price → if prices are public, sees a ledger; if `inquiry-only` policy [?], taps "Ask about this plan" → WhatsApp.

---

## 4. WhatsApp lead-generation flow [C]

### 4.1 End-to-end
1. Visitor taps a CTA or submits the form.
2. Input (if any) is validated client-side (Zod); errors shown inline.
3. A localized message is built from a template (type × locale) with the visitor's inputs.
4. `buildWhatsAppUrl` produces `https://wa.me/<number>?text=<encoded>`.
5. WhatsApp opens (app on mobile, WhatsApp Web on desktop) with the message prefilled; the visitor presses Send.
6. The site shows a success state with an explicit "Open WhatsApp" fallback link.
7. The gym responds in WhatsApp.

### 4.2 Direct CTAs vs form
- **Direct CTAs** (header, hero, plan rows, action bar): no form; open WhatsApp with a short template (plan/program known from context).
- **Form** (Visit & Join): collects name, interest, optional date, optional notes for visitors who want to say more.

### 4.3 Form fields [P]

| Field | Required | Mapping |
|---|---|---|
| Full name | Yes | Message greeting line |
| Interested in (program/plan, or "Not sure yet") | Yes | Populated from `programs.ts` and `pricing.ts` |
| Preferred visit date | No | Included for trial requests |
| Additional notes | No (≤ ~300 chars shown with counter) | Appended, truncated first if the message is too long |
| Phone number | **Recommended optional** | Only for a different number than the WhatsApp number; WhatsApp already shows the sender's number. **Needs owner decision.** Becomes required if a backend channel is added. |

The brief lists "Phone number" as a field; making it optional is a recommended deviation to improve completion.

### 4.4 Message templates (drafts; Arabic needs native review [?])

*Membership (plan known):*
- EN: "Hello Diamond Gym, I'd like to ask about the {plan} membership. My name is {name}."
- AR: "مرحباً دايموند جيم، أود الاستفسار عن اشتراك {plan}. اسمي {name}."

*Free trial:*
- EN: "Hello Diamond Gym, I'd like to request a free trial{ for {program}}. My name is {name}.{ Preferred date: {date}.}"
- AR: "مرحباً دايموند جيم، أود طلب تجربة مجانية{ في {program}}. اسمي {name}.{ التاريخ المفضل: {date}.}"

*General inquiry:*
- EN: "Hello Diamond Gym, I'd like to know more about joining. My name is {name}."
- AR: "مرحباً دايموند جيم، أود معرفة المزيد عن الاشتراك. اسمي {name}."

Optional lines (notes, phone) are appended on new lines. Messages never contain tracking IDs or private data beyond what the visitor typed.

### 4.5 Reliability and edge cases

| Case | Handling |
|---|---|
| WhatsApp not installed (mobile) | `wa.me` page offers install/continue; fallback link remains visible |
| Desktop | `wa.me` routes to WhatsApp Web / desktop app |
| Pop-up/new-tab blocked | Success state shows "Open WhatsApp" link |
| Very long notes | Truncate notes first; counter warns visitor |
| Arabic/mixed text | UTF-8 `encodeURIComponent`; tested round-trip |
| Spoofing characters in input | Control and bidi-override characters stripped |
| Number misconfigured | Build-time validation fails the build; runtime utility rejects invalid numbers |

### 4.6 Measurement
Events (provider [?]): `whatsapp_click` (section, plan/program id, locale), `form_start`, `form_submit_whatsapp`, `call_click`, `directions_click`, `language_switch`. A click is a **proxy** for an inquiry: the site cannot confirm the message was sent. Complement with the gym's own count of WhatsApp conversations that mention the website [?].

---

## 5. Membership journey

1. **Discover:** from hero CTA, nav "Membership", or scrolling.
2. **Compare:** ledger rows: plan, duration, benefits, price (or inquiry state). One plan may be featured.
3. **Choose:** tap the plan CTA → WhatsApp with the plan prefilled.
4. **Confirm:** the gym replies with details; the visitor pays/signs up at the gym [?: process to be described by the owner].

Rules: prices, durations, and benefits are supplied by the owner only; nothing is invented [C]. `pricePolicy` decides whether prices are shown publicly or the section is inquiry-only [?]. Inactive plans never appear.

## 6. Free-trial journey

1. **Discover:** hero secondary CTA "BOOK A FREE TRIAL" or Visit & Join form.
2. **Request:** name, interest, optional preferred date/notes → WhatsApp trial message.
3. **Confirm:** the gym confirms date/time in chat.
4. **Visit:** directions and hours (when verified) shown in the Visit section.

**Pending [?]:** whether a free trial is offered and on what terms (duration, eligibility, ID, age, any restrictions); the site will not describe terms until supplied.

---

## 7. Success metrics

No baseline exists, so no targets are invented. After launch (4–8 weeks) record the baseline for: WhatsApp click rate per visit, call/direction clicks, share of Arabic vs English traffic, mobile vs desktop split, GBP actions, and trial/membership conversations the gym attributes to the site. Review monthly.

## 8. Triggers for a V2 lead backend

Consider adding a backend (via the `LeadChannel` seam) when any of these hold:
- The gym wants a searchable lead log or follow-up reminders.
- WhatsApp volume exceeds what staff can manage manually.
- Attribution beyond clicks is needed.
- Payments, booking, or member accounts are required.

A V2 backend would add: server-side re-validation, rate limiting, bot protection, retention/deletion rules, and a compliance review (Egypt PDPL, Law 151/2020), without changes to the UI components.

## 9. Open product questions

See `docs/project-register.md` (items P-01 to P-20).
