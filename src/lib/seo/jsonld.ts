import { site } from "@/content/site";
import { env } from "@/lib/env";
import type { Locale } from "@/lib/i18n/config";
import { localeUrl } from "@/lib/i18n/routes";
import { withBasePath } from "@/lib/site-path";

const DAY_NAMES = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
} as const;

type Hours = NonNullable<(typeof site)["openingHours"]>;

function hoursSpec(hours: Hours) {
  return hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days.map((d) => DAY_NAMES[d]),
    opens: h.opens,
    closes: h.closes,
  }));
}

/**
 * schema.org JSON-LD built only from confirmed content (docs/seo-strategy.md §4.5).
 * - One `ExerciseGym` for the business (name, url, logo, image, phone, email, socials).
 * - One `ExerciseGym` per branch ONLY when the owner has confirmed which location belongs to it
 *   (`branch.locationId`): then it carries that branch's own address and Google Maps link.
 *   Unconfirmed branches are omitted, so a wrong address can never be published.
 * No ratings, no price range, no FAQ markup, no guessed hours or coordinates.
 */
export function buildGymJsonLd(locale: Locale): Record<string, unknown> {
  const url = localeUrl(locale, env.siteUrl);
  const origin = localeUrl("en", env.siteUrl);
  const logo = new URL(withBasePath("/brand/logo.png"), env.siteUrl).toString();
  const image = new URL(withBasePath("/brand/og.png"), env.siteUrl).toString();
  const name = site.name[locale] || site.name.en;

  const business: Record<string, unknown> = {
    "@type": "ExerciseGym",
    "@id": `${origin}#gym`,
    name,
    url,
    inLanguage: locale,
    logo,
    image,
  };
  if (site.phone) business.telephone = site.phone;
  if (site.email) business.email = site.email;
  const sameAs = Object.values(site.social).filter((v): v is string => Boolean(v));
  if (sameAs.length > 0) business.sameAs = sameAs;
  if (site.openingHours) business.openingHoursSpecification = hoursSpec(site.openingHours);

  const branches = site.branches.flatMap((branch) => {
    const location = site.locations.find((l) => l.id === branch.locationId);
    if (!location) return [];
    const node: Record<string, unknown> = {
      "@type": "ExerciseGym",
      "@id": `${origin}#${branch.id}`,
      name: `${name} — ${branch.name[locale] || branch.name.en}`,
      url,
      parentOrganization: { "@id": `${origin}#gym` },
      address: {
        "@type": "PostalAddress",
        streetAddress: location.address.en,
        addressCountry: "EG",
      },
      hasMap: location.mapsUrl,
      image,
    };
    const phone = branch.phone ?? site.phone;
    if (phone) node.telephone = phone;
    if (branch.openingHours) node.openingHoursSpecification = hoursSpec(branch.openingHours);
    return [node];
  });

  return { "@context": "https://schema.org", "@graph": [business, ...branches] };
}
