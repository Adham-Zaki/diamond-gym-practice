import type { GalleryItem } from "@/components/islands/GalleryGrid";
import { galleryConfig } from "@/content/gallery";
import { photos } from "@/content/photos";
import { env } from "@/lib/env";
import { fmt } from "@/lib/format";
import { PLACEHOLDER_ASPECTS } from "@/lib/gallery";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { resolveImage } from "@/lib/images/resolve";

export interface GalleryData {
  items: GalleryItem[];
  /** True when the tiles are designed placeholders (non-production only). */
  placeholders: boolean;
}

/**
 * Builds the gallery from the photo registry. Returns `null` when there is nothing to show
 * (production with no real gallery photos), so the section and its nav link disappear together.
 */
export function buildGalleryItems(locale: Locale): GalleryData | null {
  const t = getDictionary(locale).gallery;

  const real = photos
    .map((photo, index) => ({ photo, index }))
    .filter(({ photo }) => photo.gallery)
    .sort((a, b) => (a.photo.order ?? a.index) - (b.photo.order ?? b.index))
    .flatMap(({ photo }) => {
      const image = resolveImage(photo.id, locale);
      return image ? [{ photo, image }] : [];
    });

  if (real.length > 0) {
    return {
      placeholders: false,
      items: real.map(({ photo, image }) => ({
        id: photo.id,
        alt: image.alt,
        caption: image.caption,
        collection: photo.collection,
        aspect: { width: image.width, height: image.height },
        featured: photo.featured,
        image,
        placeholderLabel: photo.id,
      })),
    };
  }

  if (!env.isProduction && galleryConfig.placeholderSlots > 0) {
    return {
      placeholders: true,
      items: Array.from({ length: galleryConfig.placeholderSlots }, (_, i) => ({
        id: `placeholder-${i + 1}`,
        alt: fmt(t.placeholderPhoto, { n: i + 1 }),
        caption: null,
        collection: "slot",
        aspect: PLACEHOLDER_ASPECTS[i % PLACEHOLDER_ASPECTS.length] ?? { width: 1, height: 1 },
        featured: i === 0,
        image: null,
        placeholderLabel: `Gallery · slot ${i + 1}`,
      })),
    };
  }

  return null;
}
