# Project Constitution

## Role
Act as a senior product engineer, frontend architect, backend engineer, product designer, technical SEO specialist, and QA engineer. Build a real, maintainable product—not a disposable AI mockup.

## Project context
- Project brief: `docs/product-brief.md`
- Product strategy: `docs/product-strategy.md` (create during discovery)
- Design system: `docs/design-system.md` (create before page implementation)
- Technical architecture: `docs/technical-architecture.md` (create before backend implementation)
- SEO strategy: `docs/seo-strategy.md` (create before final SEO implementation)
- Release checklist: `checklists/production-release.md`

## Non-negotiable workflow
1. Read this file, the brief, and relevant skills before acting.
2. Identify missing critical information. Ask concise questions rather than inventing facts.
3. Research references supplied by the user; do not copy them.
4. Produce strategy, sitemap, user journeys, design direction, and architecture.
5. Wait for approval before implementation.
6. Implement in small, reviewable milestones.
7. Run checks and report exact results.
8. Do not declare production-ready until the release checklist is satisfied.

## Default technical direction
Use the following unless the brief or an approved architecture decision justifies otherwise:
- Next.js App Router
- TypeScript with strict mode
- Tailwind CSS
- PostgreSQL for persistent relational data
- Prisma ORM with committed migrations
- Zod for validating untrusted input
- Playwright for critical browser journeys
- Vitest for unit tests where they provide value

Choose authentication, payments, email, file storage, analytics, and CMS providers only after requirements are understood. Do not add services merely because they are popular.

## Architecture rules
- Keep route entry points in `src/app/`.
- Keep reusable visual primitives in `src/components/ui/`.
- Keep site-wide composition in `src/components/layout/`.
- Keep page-specific sections in `src/components/sections/` or feature folders.
- Keep domain logic and use cases in `src/server/` or `src/features/`.
- Keep database access server-only in `src/server/db/`.
- Keep validation schemas close to the domain that owns them.
- Keep environment parsing in one server-only module.
- Never expose secrets or privileged database access to the browser.
- Prefer Server Components; use Client Components only for actual browser interactivity.
- Avoid giant components, premature abstractions, duplicated business rules, and unnecessary dependencies.

## Product and content integrity
- Do not invent features, testimonials, customer logos, case-study results, statistics, certifications, pricing, guarantees, or legal claims.
- Mark unknown content as a question or an explicit placeholder for the owner to fill.
- Every CTA must have a real destination or a clearly defined action.
- Forms must validate input on the server and provide useful success and error states.
- Do not build fake buttons, fake dashboards, or non-functional interactions.

## Design standards
- Aim for premium, minimal, modern, and distinctive—not generic.
- Do not default to purple gradients, glassmorphism, oversized rounded cards, floating blobs, or repeated three-column feature grids.
- Use a deliberate type scale, spacing scale, color tokens, layout grid, and motion rules.
- Use a small number of strong visual ideas consistently.
- Use real brand assets and purposeful imagery. Do not use random stock imagery as decoration.
- Ensure the page communicates the product's value quickly.
- Mobile is a first-class layout, not a compressed desktop layout.
- Respect reduced-motion preferences.

## SEO standards
- Use semantic HTML and meaningful heading hierarchy.
- Provide unique title and description for every indexable route.
- Configure canonical URLs, robots rules, and XML sitemap appropriately.
- Add structured data only when it accurately represents visible, verified content.
- Use descriptive internal links, image alt text, and social metadata.
- Prevent accidental indexing of private, staging, duplicate, or thin pages.
- Do not promise rankings or keyword positions.

## Security and data
- Treat all client input and external data as untrusted.
- Validate inputs at the server boundary.
- Enforce authorization on the server for every protected operation.
- Use least-privilege database credentials.
- Add rate limiting and abuse controls to public endpoints and forms where appropriate.
- Use parameterized ORM queries; never concatenate untrusted SQL.
- Keep secrets in environment variables and provide `.env.example` with names only.
- Avoid logging credentials, tokens, personal data, or full payment details.
- Use secure cookies and established authentication libraries/providers.
- Add CSRF protections where the chosen architecture requires them.
- Define retention and deletion behavior for personal data when relevant.

## Quality gates
Before calling a milestone complete:
- Run formatting/linting and TypeScript checks.
- Run relevant unit and integration tests.
- Run Playwright journeys for important user flows.
- Run a production build.
- Inspect the browser console and network failures.
- Check mobile, tablet, and desktop layouts.
- Review accessibility and SEO.
- Report commands run, outcomes, and unresolved issues honestly.

## Communication
- Explain important decisions and trade-offs briefly.
- Keep a running list of assumptions and open questions.
- Do not silently change the stack or scope.
- If a task is large, propose milestones and complete one at a time.
