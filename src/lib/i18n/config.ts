export const LOCALES = ["en", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export type Direction = "ltr" | "rtl";

/** English is the default locale and lives at `/` (owner decision D-01). */
export const DEFAULT_LOCALE: Locale = "en";

export interface LocaleMeta {
  readonly locale: Locale;
  /** Value for `<html lang>`. */
  readonly htmlLang: string;
  /** Value for hreflang. Region variants (en-EG / ar-EG) are undecided; see seo-strategy.md §4.2. */
  readonly hreflang: string;
  readonly dir: Direction;
  /** Canonical path with trailing slash (ADR-0004). */
  readonly path: string;
  /** Name of the language in that language, for the switcher. */
  readonly nativeName: string;
  /** Open Graph locale. */
  readonly ogLocale: string;
}

export const LOCALE_META: Readonly<Record<Locale, LocaleMeta>> = {
  en: {
    locale: "en",
    htmlLang: "en",
    hreflang: "en",
    dir: "ltr",
    path: "/",
    nativeName: "English",
    ogLocale: "en_US",
  },
  ar: {
    locale: "ar",
    htmlLang: "ar",
    hreflang: "ar",
    dir: "rtl",
    path: "/ar/",
    nativeName: "العربية",
    ogLocale: "ar_EG",
  },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): Direction {
  return LOCALE_META[locale].dir;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "ar" : "en";
}
