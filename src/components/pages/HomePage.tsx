import { ActionBar } from "@/components/islands/ActionBar";
import { PageEnhancements } from "@/components/islands/PageEnhancements";
import { SiteHeader } from "@/components/islands/SiteHeader";
import { About } from "@/components/sections/About";
import { Footer } from "@/components/sections/Footer";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Membership } from "@/components/sections/Membership";
import { Programs } from "@/components/sections/Programs";
import { Visit } from "@/components/sections/Visit";
import { JsonLd } from "@/components/seo/JsonLd";
import { SkipLink } from "@/components/ui/SkipLink";
import { programs } from "@/content/programs";
import { site } from "@/content/site";
import { LOCALE_META, otherLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { localePath } from "@/lib/i18n/routes";
import { buildGalleryItems } from "@/lib/gallery-items";
import { telLink, whatsappLink } from "@/lib/leads/links";
import { buildGymJsonLd } from "@/lib/seo/jsonld";

/** The single page of each locale. Both route groups render this with their locale. */
export function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const other = otherLocale(locale);
  const otherMeta = LOCALE_META[other];
  const join = whatsappLink(site, locale, "join");

  const hasPrograms = programs.some((p) => p.active);
  const hasGallery = buildGalleryItems(locale) !== null;
  // Sections that render nothing must not leave dead links in the navigation.
  const navItems = [
    { id: "home", label: dict.nav.home },
    { id: "about", label: dict.nav.about },
    ...(hasPrograms ? [{ id: "programs", label: dict.nav.programs }] : []),
    { id: "membership", label: dict.nav.membership },
    ...(hasGallery ? [{ id: "gallery", label: dict.nav.gallery }] : []),
    { id: "visit", label: dict.nav.contact },
  ];

  return (
    <>
      <SkipLink label={dict.a11y.skipToContent} />
      <SiteHeader
        siteName={dict.meta.siteName}
        logoLabel={dict.common.logoLabel}
        navAriaLabel={dict.nav.ariaLabel}
        items={navItems}
        joinLabel={dict.nav.joinNow}
        joinHref={join}
        menuOpenLabel={dict.nav.menuOpen}
        menuCloseLabel={dict.nav.menuClose}
        switchAria={dict.language.switchAria}
        otherHref={localePath(other)}
        otherHrefLang={otherMeta.hreflang}
        otherName={otherMeta.nativeName}
      />
      <main id="main">
        <Hero locale={locale} />
        <About locale={locale} />
        <Programs locale={locale} />
        <Membership locale={locale} />
        <Gallery locale={locale} />
        <Visit locale={locale} />
      </main>
      <Footer locale={locale} />
      <ActionBar
        whatsappHref={join}
        telHref={telLink(site)}
        whatsappLabel={dict.common.whatsapp}
        callLabel={dict.common.call}
      />
      <PageEnhancements />
      <JsonLd data={buildGymJsonLd(locale)} />
    </>
  );
}
