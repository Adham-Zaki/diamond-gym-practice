# ADR-0005: Typed dictionaries instead of an i18n library

- **Status:** Proposed
- **Date:** 2026-11-14

## Context
Two locales, one page each, a few hundred strings, all static. Many i18n libraries assume middleware or dynamic locale segments, which conflict with ADR-0002/0003.

## Decision
- `src/content/dictionaries/en.ts` is the source-of-truth type; `ar.ts` must satisfy it, so a missing Arabic key fails compilation.
- Each root layout imports only its dictionary; the other locale's strings are not bundled.
- Localized data uses `{ en, ar }` objects validated by Zod.
- Direction, number formatting, and metadata helpers live in `src/lib/i18n`.

## Alternatives considered
`next-intl` or similar: capable, but adds runtime and routing assumptions we do not need.

## Consequences
Less code and no dependency. No pluralization/ICU engine; simple strings suffice. Arabic copy still needs native review.

## Revisit when
A third locale, per-locale routes beyond the homepage, or complex plural/gender rules appear.
