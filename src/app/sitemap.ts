import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { LOCALES } from "@/lib/i18n/config";
import { buildAlternates, localeUrl } from "@/lib/i18n/routes";

export const dynamic = "force-static";

/** Both locale homepages with reciprocal hreflang alternates. `lastModified` omitted on purpose. */
export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.map((locale) => ({
    url: localeUrl(locale, env.siteUrl),
    alternates: { languages: buildAlternates(locale, env.siteUrl).languages },
  }));
}
