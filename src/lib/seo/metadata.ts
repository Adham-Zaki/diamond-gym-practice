import type { Metadata } from "next";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { LOCALES, LOCALE_META, type Locale } from "@/lib/i18n/config";
import { buildAlternates, localeUrl } from "@/lib/i18n/routes";
import { env } from "@/lib/env";
import { withBasePath } from "@/lib/site-path";

/**
 * Localized metadata for a locale's homepage: unique title/description, self-referencing
 * canonical, reciprocal hreflang with x-default, and Open Graph. Non-production builds are
 * `noindex` (no response headers needed). OG image is added in the SEO phase.
 */
export function buildMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  const meta = LOCALE_META[locale];
  const alternates = buildAlternates(locale, env.siteUrl);

  return {
    metadataBase: new URL(env.siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates,
    icons: { icon: withBasePath("/brand/icon.png"), apple: withBasePath("/brand/icon.png") },
    openGraph: {
      type: "website",
      siteName: dict.meta.siteName,
      title: dict.meta.title,
      description: dict.meta.description,
      url: localeUrl(locale, env.siteUrl),
      images: [{ url: withBasePath("/brand/og.png"), width: 1200, height: 630, alt: dict.meta.siteName }],
      locale: meta.ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => LOCALE_META[l].ogLocale),
    },
    robots: env.isProduction ? { index: true, follow: true } : { index: false, follow: false },
  };
}
