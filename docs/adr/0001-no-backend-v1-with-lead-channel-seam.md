# ADR-0001: No backend or database in V1; `LeadChannel` seam

- **Status:** Accepted (owner decision D-11); the seam is Proposed.
- **Date:** 2026-11-14

## Context
WhatsApp is the primary lead channel. The project defaults (CLAUDE.md) list PostgreSQL + Prisma, but they apply "unless the brief or an approved architecture decision justifies otherwise." The owner states no database or lead storage is required for V1. CLAUDE.md also requires server-side validation of forms; a WhatsApp handoff has no server boundary.

## Decision
- V1 has no server runtime requirement, no database, no ORM, no auth, no CMS.
- Form input is validated client-side with Zod and turned into a prefilled WhatsApp URL.
- A single interface, `LeadChannel`, sits between the UI and the delivery mechanism. V1 implements `WhatsAppChannel` only.

## Alternatives considered
1. Postgres + Prisma lead table: unnecessary infrastructure, privacy obligations, and cost for a handoff that WhatsApp already performs.
2. Email/Sheets webhook endpoint: needs a server runtime and spam controls; deferred.

## Consequences
- Leads are not stored; click events are only a proxy for inquiries.
- Server-side validation and spam protection requirements apply only if a server channel is introduced. Documented as a deliberate exception to CLAUDE.md.
- Adding a backend later replaces one implementation, not the UI.

## Revisit when
The gym wants a lead log, follow-ups, attribution beyond clicks, booking, payments, or accounts (see `docs/product-strategy.md` §8).
