import type { CSSProperties } from "react";
import type { ResolvedImage } from "@/lib/images/resolve";

interface PictureViewProps {
  image: ResolvedImage;
  sizes: string;
  /** Hero main image only: eager + high fetch priority. Everything else is lazy. */
  priority?: boolean;
  alt?: string;
  className?: string;
}

/**
 * Presentational `<picture>`: AVIF and WebP sources, WebP fallback, intrinsic width/height
 * (no layout shift), blur + dominant-colour loading background, focal-point cropping.
 * No hooks, so it is usable from Server and Client Components.
 */
export function PictureView({ image, sizes, priority = false, alt, className }: PictureViewProps) {
  const style = {
    backgroundColor: image.color,
    backgroundImage: `url("${image.blur}")`,
    backgroundSize: "cover",
    "--pos": `${image.focal.x * 100}% ${image.focal.y * 100}%`,
    "--pos-m": `${image.mobileFocal.x * 100}% ${image.mobileFocal.y * 100}%`,
  } as CSSProperties;

  return (
    <picture>
      <source type="image/avif" srcSet={image.avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={image.webpSrcSet} sizes={sizes} />
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        alt={alt ?? image.alt}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        style={style}
        className={`size-full object-cover [object-position:var(--pos-m)] md:[object-position:var(--pos)] ${className ?? ""}`}
      />
    </picture>
  );
}
