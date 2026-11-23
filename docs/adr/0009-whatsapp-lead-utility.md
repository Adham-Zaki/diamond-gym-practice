# ADR-0009: WhatsApp URL utility and message templates

- **Status:** Accepted (channel, D-10); details Proposed
- **Date:** 2026-11-14

## Context
Membership and free-trial inquiries must open WhatsApp with a prefilled message, reliably, in English and Arabic.

## Decision
- `buildWhatsAppUrl` outputs `https://wa.me/<digits>?text=<encoded>`; digits-only phone in E.164 form; Egyptian local numbers normalized (`0…` → `20…`).
- Text is trimmed, whitespace-normalized, encoded with `encodeURIComponent`; control and bidi-override characters are stripped from visitor input; length is capped with `notes` truncated first.
- Templates are keyed by `type` (membership/trial/general) × locale; Arabic templates require native review.
- Success state always shows an explicit "Open WhatsApp" link (pop-up blockers).
- Pure, deterministic, fully unit-tested in both locales.
- A `LeadChannel` interface wraps delivery (ADR-0001).

## Alternatives considered
`api.whatsapp.com/send` form: equivalent; `wa.me` is the documented short form.

## Consequences
A click does not prove a message was sent; metrics treat it as a proxy.

## Revisit when
A backend channel is added, or WhatsApp link behaviour changes.
