import { photos } from "@/content/photos";
import type { Photo } from "@/content/schemas";
import type { Locale } from "@/lib/i18n/config";
import { buildSrcSet, manifest, variantUrl, type Manifest } from "./manifest";

/** Everything a presentational `<picture>` needs, serializable for client components. */
export interface ResolvedImage {
  id: string;
  alt: string;
  caption: string | null;
  width: number;
  height: number;
  avifSrcSet: string;
  webpSrcSet: string;
  /** Mid-size WebP used as the `<img src>` fallback. */
  src: string;
  /** Largest WebP, preloaded by the lightbox. */
  largeSrc: string;
  blur: string;
  color: string;
  focal: { x: number; y: number };
  mobileFocal: { x: number; y: number };
  collection: string;
}

export function resolveImageFrom(
  registry: readonly Photo[],
  mf: Manifest,
  id: string,
  locale: Locale,
): ResolvedImage | null {
  const photo = registry.find((p) => p.id === id);
  const generated = mf.photos[id];
  if (!photo || !generated) return null;

  const mid = generated.widths[Math.min(2, generated.widths.length - 1)] ?? generated.width;
  const largest = generated.widths[generated.widths.length - 1] ?? generated.width;
  const alt = locale === "ar" && photo.alt.ar ? photo.alt.ar : photo.alt.en;
  const captionSource = photo.caption;
  const caption = captionSource
    ? locale === "ar" && captionSource.ar
      ? captionSource.ar
      : captionSource.en
    : null;

  return {
    id,
    alt,
    caption,
    width: generated.width,
    height: generated.height,
    avifSrcSet: buildSrcSet(id, generated, "avif"),
    webpSrcSet: buildSrcSet(id, generated, "webp"),
    src: variantUrl(id, generated.hash, mid, "webp"),
    largeSrc: variantUrl(id, generated.hash, largest, "webp"),
    blur: generated.blur,
    color: generated.color,
    focal: photo.focal,
    mobileFocal: photo.mobileFocal ?? photo.focal,
    collection: photo.collection,
  };
}

/** Resolves a photo id against the content registry and the generated manifest. */
export function resolveImage(id: string, locale: Locale): ResolvedImage | null {
  return resolveImageFrom(photos, manifest, id, locale);
}
