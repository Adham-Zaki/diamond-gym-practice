import { LOCALES, LOCALE_META, DEFAULT_LOCALE, type Locale } from "./config";
import { withBasePath } from "@/lib/site-path";

/** Canonical path for a locale: `/` for English, `/ar/` for Arabic. */
export function localePath(locale: Locale): string {
  return withBasePath(LOCALE_META[locale].path);
}

/** Locale path with an in-page anchor, e.g. `/ar/#membership`. The hash is validated. */
export function localePathWithHash(locale: Locale, hash?: string): string {
  const base = localePath(locale);
  if (!hash) return base;
  const clean = hash.replace(/^#/, "");
  if (!/^[A-Za-z][\w-]*$/.test(clean)) return base;
  return `${base}#${clean}`;
}

/** Joins an origin and a path into an absolute URL. `siteUrl` must be an absolute origin. */
export function absoluteUrl(siteUrl: string, path: string): string {
  return new URL(path, siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`).toString();
}

export function localeUrl(locale: Locale, siteUrl: string): string {
  return absoluteUrl(siteUrl, localePath(locale));
}

export interface LocaleAlternates {
  canonical: string;
  languages: Record<string, string>;
}

/**
 * Self-referencing canonical plus reciprocal hreflang set including `x-default`
 * (docs/seo-strategy.md §4.1–4.2). All URLs are absolute.
 */
export function buildAlternates(locale: Locale, siteUrl: string): LocaleAlternates {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    languages[LOCALE_META[l].hreflang] = localeUrl(l, siteUrl);
  }
  languages["x-default"] = localeUrl(DEFAULT_LOCALE, siteUrl);
  return { canonical: localeUrl(locale, siteUrl), languages };
}
