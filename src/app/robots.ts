import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

export const dynamic = "force-static";

/** Production allows crawling; every other environment disallows everything. */
export default function robots(): MetadataRoute.Robots {
  if (!env.isProduction) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${env.siteUrl}/sitemap.xml`,
  };
}
