import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { DraftNote } from "@/components/ui/DraftNote";
import { WhatsAppIcon } from "@/components/ui/icons";
import { GalleryGrid } from "@/components/islands/GalleryGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryConfig } from "@/content/gallery";
import { site } from "@/content/site";
import { buildGalleryItems } from "@/lib/gallery-items";
import { getDirection, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { whatsappLink } from "@/lib/leads/links";

/**
 * Gallery section. Server side: resolves every registered gallery photo (so adding a photo needs
 * no component change) and assigns tile shapes from real aspect ratios. While no photos exist,
 * non-production builds show designed placeholder tiles; production hides the section.
 */
export function Gallery({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).gallery;
  const data = buildGalleryItems(locale);
  if (!data) return null;
  const { items, placeholders } = data;

  const present = new Set(items.map((i) => i.collection));
  const collections = galleryConfig.collections
    .filter((c) => present.has(c.id))
    .sort((a, b) => a.order - b.order)
    .map((c) => ({ id: c.id, name: c.name[locale] || c.name.en }));

  const join = whatsappLink(site, locale, "join");

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="surface-dark py-24 lg:py-40">
      <Container>
        <div data-reveal>
          <SectionHeading id="gallery-title" index={t.index} tone="dark">
            {t.title}
          </SectionHeading>
          {placeholders ? <DraftNote locale={locale} /> : null}
        </div>
      </Container>

      <div data-reveal className="mx-auto mt-14 w-full max-w-[1920px] px-0.5 md:px-0.5">
        <GalleryGrid
          items={items}
          collections={collections}
          initialBatch={galleryConfig.initialBatchSize}
          dir={getDirection(locale)}
          labels={{
            filterLabel: t.filterLabel,
            filterAll: t.filterAll,
            renderBadge: t.renderBadge,
            showMore: t.showMore,
            progress: t.progress,
            openPhoto: t.openPhoto,
            lightbox: t.lightbox,
          }}
        />
      </div>

      {join ? (
        <Container className="mt-16 flex flex-wrap items-center justify-between gap-6">
          <p className="font-display text-display-m font-extrabold uppercase font-stretch-extra-condensed">
            {t.closing}
          </p>
          <ButtonLink
            href={join}
            external
            track="whatsapp_click"
            trackSection="gallery-closing"
            icon={<WhatsAppIcon className="size-5" />}
          >
            {getDictionary(locale).nav.joinNow}
          </ButtonLink>
        </Container>
      ) : null}
    </section>
  );
}
