import { Container } from "@/components/ui/Container";
import { DiamondMark } from "@/components/ui/icons";
import { LocaleLink } from "@/components/islands/LocaleLink";
import { programs } from "@/content/programs";
import { site } from "@/content/site";
import { getBranchesView } from "@/lib/branches";
import { fmt } from "@/lib/format";
import { buildGalleryItems } from "@/lib/gallery-items";
import { LOCALE_META, otherLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/routes";
import { mailLink, telLink } from "@/lib/leads/links";
import { withBasePath } from "@/lib/site-path";

const SOCIAL_LABELS = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  youtube: "YouTube",
  x: "X",
} as const;

/** Footer: giant wordmark, confirmed contact details, verified socials only, language switch. */
export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const other = otherLocale(locale);
  const view = getBranchesView(site, locale);
  const otherMeta = LOCALE_META[other];
  const socials = Object.entries(site.social).filter(
    (entry): entry is [keyof typeof SOCIAL_LABELS, string] => Boolean(entry[1]),
  );
  const items = [
    { id: "about", label: dict.nav.about },
    ...(programs.some((p) => p.active) ? [{ id: "programs", label: dict.nav.programs }] : []),
    { id: "membership", label: dict.nav.membership },
    ...(buildGalleryItems(locale) !== null ? [{ id: "gallery", label: dict.nav.gallery }] : []),
    { id: "visit", label: dict.nav.contact },
  ];

  return (
    <footer className="border-t border-ink-3 surface-dark pt-20 pb-10">
      <Container>
        {/* eslint-disable-next-line @next/next/no-img-element -- static asset, no optimizer */}
        <img
          src={withBasePath("/brand/logo.png")}
          width={874}
          height={512}
          alt={dict.meta.siteName}
          loading="lazy"
          decoding="async"
          className="mb-10 h-20 w-auto md:h-28"
        />
        <p
          aria-hidden="true"
          className="font-display text-[clamp(3.5rem,13vw,13rem)] leading-[0.85] font-extrabold uppercase font-stretch-extra-condensed"
        >
          {site.name[locale] || site.name.en}
        </p>

        <div className="mt-16 grid gap-12 md:grid-cols-3">
          <div>
            <p className="flex items-center gap-3 text-label font-semibold text-muted-on-dark uppercase">
              <DiamondMark width={14} height={14} />
              {dict.footer.contactLabel}
            </p>
            <address className="mt-5 space-y-2 text-body not-italic">
              {view.cards.map((card) => (
                <p key={card.id}>
                  <span className="block text-label font-semibold text-muted-on-dark uppercase">
                    {card.name ?? fmt(dict.visit.locationNumber, { n: card.number })}
                  </span>
                  <a
                    href={card.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={fmt(dict.visit.openMapsFor, {
                      name: card.name ?? fmt(dict.visit.locationNumber, { n: card.number }),
                    })}
                    dir={card.addressIsFallback ? "ltr" : undefined}
                    data-track="directions_click"
                    data-track-section={`footer-${card.id}`}
                    className="underline decoration-red decoration-2 underline-offset-4 hover:text-red-on-dark"
                  >
                    {card.address}
                  </a>
                </p>
              ))}
              {site.phone ? (
                <p>
                  <a href={telLink(site) ?? "#"} dir="ltr" className="hover:text-red-on-dark">
                    {site.phone}
                  </a>
                </p>
              ) : null}
              {site.email ? (
                <p className="break-all">
                  <a href={mailLink(site) ?? "#"} dir="ltr" className="hover:text-red-on-dark">
                    {site.email}
                  </a>
                </p>
              ) : null}
            </address>
          </div>

          <nav aria-label={dict.footer.navLabel}>
            <ul className="grid gap-1">
              {items.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-12 items-center text-label font-semibold uppercase hover:text-red-on-dark"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-4">
            <LocaleLink
              href={localePath(other)}
              hrefLang={otherMeta.hreflang}
              lang={otherMeta.htmlLang}
              ariaLabel={dict.language.switchAria}
              className="inline-flex min-h-12 items-center border-b-2 border-paper text-label font-semibold hover:text-red-on-dark"
            >
              {otherMeta.nativeName}
            </LocaleLink>
            {socials.length > 0 ? (
              <ul className="flex flex-wrap gap-x-6">
                {socials.map(([key, url]) => (
                  <li key={key}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center text-label font-semibold uppercase hover:text-red-on-dark"
                    >
                      {SOCIAL_LABELS[key]}
                      <span className="sr-only">{dict.a11y.opensInNewTab}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            <a
              href="#home"
              className="inline-flex min-h-12 items-center text-label font-semibold text-muted-on-dark uppercase hover:text-paper"
            >
              {dict.footer.backToTop}
            </a>
          </div>
        </div>

        <p className="mt-16 border-t border-ink-3 pt-6 text-caption text-muted-on-dark">
          {fmt(dict.footer.rights, { year: new Date().getFullYear() })}
        </p>
      </Container>
    </footer>
  );
}
