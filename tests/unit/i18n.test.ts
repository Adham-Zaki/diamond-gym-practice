import { describe, expect, it } from "vitest";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_META,
  getDirection,
  isLocale,
  otherLocale,
} from "@/lib/i18n/config";
import {
  absoluteUrl,
  buildAlternates,
  localePath,
  localePathWithHash,
  localeUrl,
} from "@/lib/i18n/routes";
import { getDictionary } from "@/lib/i18n/dictionaries";

describe("locale config", () => {
  it("defaults to English at /", () => {
    expect(DEFAULT_LOCALE).toBe("en");
    expect(localePath("en")).toBe("/");
  });

  it("serves Arabic at /ar/ with RTL", () => {
    expect(localePath("ar")).toBe("/ar/");
    expect(getDirection("ar")).toBe("rtl");
    expect(getDirection("en")).toBe("ltr");
    expect(LOCALE_META.ar.htmlLang).toBe("ar");
  });

  it("recognizes only supported locales", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("ar")).toBe(true);
    expect(isLocale("fr")).toBe(false);
    expect(isLocale(undefined)).toBe(false);
    expect(LOCALES).toEqual(["en", "ar"]);
  });

  it("swaps locales", () => {
    expect(otherLocale("en")).toBe("ar");
    expect(otherLocale("ar")).toBe("en");
  });
});

describe("routes", () => {
  it("builds absolute URLs from an origin", () => {
    expect(absoluteUrl("https://example.com", "/ar/")).toBe("https://example.com/ar/");
    expect(absoluteUrl("https://example.com/", "/")).toBe("https://example.com/");
    expect(localeUrl("ar", "https://example.com")).toBe("https://example.com/ar/");
  });

  it("builds reciprocal alternates with x-default pointing to English", () => {
    const en = buildAlternates("en", "https://example.com");
    const ar = buildAlternates("ar", "https://example.com");
    expect(en.canonical).toBe("https://example.com/");
    expect(ar.canonical).toBe("https://example.com/ar/");
    expect(en.languages).toEqual(ar.languages);
    expect(en.languages).toEqual({
      en: "https://example.com/",
      ar: "https://example.com/ar/",
      "x-default": "https://example.com/",
    });
  });

  it("keeps valid hashes and drops unsafe ones", () => {
    expect(localePathWithHash("ar", "#membership")).toBe("/ar/#membership");
    expect(localePathWithHash("en", "about")).toBe("/#about");
    expect(localePathWithHash("en", "")).toBe("/");
    expect(localePathWithHash("en", "#a b")).toBe("/");
    expect(localePathWithHash("en", "#javascript:alert(1)")).toBe("/");
  });
});

function keyShape(value: unknown): unknown {
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => [k, keyShape(v)]),
    );
  }
  return typeof value;
}

function leaves(value: unknown, path = ""): Array<[string, unknown]> {
  if (value !== null && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(([k, v]) =>
      leaves(v, path ? `${path}.${k}` : k),
    );
  }
  return [[path, value]];
}

describe("dictionaries", () => {
  it("English and Arabic have identical key shapes", () => {
    expect(keyShape(getDictionary("ar"))).toEqual(keyShape(getDictionary("en")));
  });

  it("has no empty strings in either locale", () => {
    for (const locale of LOCALES) {
      for (const [path, value] of leaves(getDictionary(locale))) {
        expect(typeof value === "string" && value.trim().length > 0, `${locale}:${path}`).toBe(
          true,
        );
      }
    }
  });

  it("Arabic strings contain Arabic script", () => {
    expect(getDictionary("ar").nav.contact).toMatch(/[\u0600-\u06FF]/);
    expect(getDictionary("ar").meta.siteName).toMatch(/[\u0600-\u06FF]/);
  });
});
