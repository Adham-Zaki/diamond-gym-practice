# ADR-0002: Provider-neutral, static-export-compatible architecture

- **Status:** Accepted (neutrality, D-05/D-06); the approach is Proposed.
- **Date:** 2026-11-14

## Context
Hosting and domain are undecided. The owner wants the option to deploy to Cloudflare Pages, Vercel, or another suitable platform, and wants static export validated before commitment.

## Decision
- Build so that `output: "export"` **works**, but do not depend on it: no feature requires a server, so the same code also runs on a Node host.
- No provider-specific files or adapters in the repo (`_headers`, `vercel.json`, `wrangler.*`, `netlify.toml`, edge runtime code).
- Requirements that hosts must satisfy are written as a spec (ADR-0011), not as config.
- Avoid next.config `redirects`/`rewrites`/`headers`, middleware/proxy, the default Next image optimizer, ISR, and dynamic routes without static params.

## Validation performed
Static-export restrictions were checked against the design (see `docs/technical-architecture.md` §3.5). Two items need Phase 1 spikes: 404 handling with multiple root layouts (S1) and CSP with inline hydration scripts (S4).

## Alternatives considered
- Commit to Cloudflare or Vercel now: rejected (owner decision).
- Require a Node server: unnecessary cost and operational surface.

## Consequences
Every dynamic need (redirects, headers, forms) is satisfied either at build time or by a host feature chosen later. Preview-environment indexing is controlled by an env flag, not headers.

## Revisit when
A feature needs a request-time server (e.g., a lead API). Then choose a host that supports it; the code remains valid.
