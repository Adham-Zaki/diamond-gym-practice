import { preload } from "react-dom";
import type { Locale } from "@/lib/i18n/config";
import { resolveImage } from "@/lib/images/resolve";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { PictureView } from "./PictureView";

interface SmartImageProps {
  /** Photo id from src/content/photos.ts. */
  photoId: string;
  locale: Locale;
  /** Shown only on the placeholder, e.g. "Hero · main". */
  label: string;
  /** Responsive `sizes` hint for the slot. */
  sizes: string;
  priority?: boolean;
  /** Overrides the registry alt text (e.g. an empty string for a purely decorative repeat). */
  alt?: string;
}

/**
 * The single image component for the whole site. Resolved at build time (Server Component):
 * a real `<picture>` when the photo exists and was generated, otherwise a designed placeholder.
 * The parent controls the box (aspect ratio / size); this fills it.
 */
export function SmartImage({ photoId, locale, label, sizes, priority, alt }: SmartImageProps) {
  const image = resolveImage(photoId, locale);
  if (!image) return <ImagePlaceholder label={label} />;

  if (priority) {
    preload(image.src, {
      as: "image",
      imageSrcSet: image.avifSrcSet,
      imageSizes: sizes,
      fetchPriority: "high",
      type: "image/avif",
    });
  }
  return <PictureView image={image} sizes={sizes} priority={priority} alt={alt} />;
}
