"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PictureView } from "@/components/ui/PictureView";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { ArrowIcon, CloseIcon } from "@/components/ui/icons";
import { fmt } from "@/lib/format";
import { assignTileShapes, type TileShape } from "@/lib/gallery";
import type { ResolvedImage } from "@/lib/images/resolve";
import { cx } from "@/lib/utils";

export interface GalleryItem {
  id: string;
  alt: string;
  caption: string | null;
  collection: string;
  /** Real pixel dimensions (or an aspect hint for placeholders); drives the tile shape. */
  aspect: { width: number; height: number };
  featured: boolean;
  /** `null` renders a designed placeholder (non-production only). */
  image: ResolvedImage | null;
  placeholderLabel: string;
}

export interface GalleryLabels {
  filterLabel: string;
  filterAll: string;
  renderBadge: string;
  showMore: string;
  progress: string;
  openPhoto: string;
  lightbox: { label: string; close: string; previous: string; next: string; position: string };
}

interface GalleryGridProps {
  items: GalleryItem[];
  collections: { id: string; name: string }[];
  initialBatch: number;
  dir: "ltr" | "rtl";
  labels: GalleryLabels;
}

const SHAPE_CLASS: Record<TileShape, string> = {
  featured: "col-span-2 row-span-2",
  wide: "col-span-2",
  tall: "row-span-2",
  square: "",
};

const SHAPE_SIZES: Record<TileShape, string> = {
  featured: "(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw",
  wide: "(min-width: 1024px) 34vw, (min-width: 768px) 50vw, 100vw",
  tall: "(min-width: 1024px) 17vw, (min-width: 768px) 25vw, 50vw",
  square: "(min-width: 1024px) 17vw, (min-width: 768px) 25vw, 50vw",
};

/**
 * Contact-sheet gallery: dense grid, category filter, "show more", and a native <dialog>
 * lightbox with keyboard (←/→/Esc), swipe, neighbour preloading and focus return.
 */
export function GalleryGrid({ items, collections, initialBatch, dir, labels }: GalleryGridProps) {
  const [filter, setFilter] = useState<string>("all");
  const [visible, setVisible] = useState(initialBatch);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);

  const filtered = useMemo(
    () => (filter === "all" ? items : items.filter((i) => i.collection === filter)),
    [items, filter],
  );
  const shown = filtered.slice(0, visible);
  const shapes = useMemo(
    () => assignTileShapes(shown.map((i) => ({ ...i.aspect, featured: i.featured }))),
    [shown],
  );
  const current = openIndex !== null ? filtered[openIndex] : undefined;

  const step = useCallback(
    (delta: number) => {
      setOpenIndex((i) => (i === null ? i : (i + delta + filtered.length) % filtered.length));
    },
    [filtered.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openIndex !== null && !dialog.open) dialog.showModal();
    document.documentElement.style.overflow = openIndex !== null ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [openIndex]);

  // Preload the neighbouring photos while the lightbox is open.
  useEffect(() => {
    if (openIndex === null || filtered.length < 2) return;
    for (const delta of [-1, 1]) {
      const neighbour = filtered[(openIndex + delta + filtered.length) % filtered.length];
      if (neighbour?.image) new Image().src = neighbour.image.largeSrc;
    }
  }, [openIndex, filtered]);

  const nextKey = dir === "rtl" ? "ArrowLeft" : "ArrowRight";
  const prevKey = dir === "rtl" ? "ArrowRight" : "ArrowLeft";

  return (
    <div>
      {collections.length > 1 ? (
        <div
          role="group"
          aria-label={labels.filterLabel}
          className="mb-8 flex flex-wrap gap-x-6 gap-y-2"
        >
          {[{ id: "all", name: labels.filterAll }, ...collections].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => {
                setFilter(c.id);
                setVisible(initialBatch);
              }}
              className={cx(
                "min-h-12 text-label font-semibold uppercase underline-offset-8 transition-colors hover:text-red-on-dark",
                filter === c.id
                  ? "text-paper underline decoration-red decoration-2"
                  : "text-muted-on-dark",
              )}
            >
              {c.name}
            </button>
          ))}
        </div>
      ) : null}

      <ul className="grid grid-flow-dense auto-rows-[44vw] grid-cols-2 gap-0.5 md:auto-rows-[24vw] md:grid-cols-4 lg:auto-rows-[15vw] lg:grid-cols-6">
        {shown.map((item, index) => {
          const shape = shapes[index] ?? "square";
          return (
            <li key={item.id} className={cx("relative min-h-0 min-w-0", SHAPE_CLASS[shape])}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={fmt(labels.openPhoto, { n: index + 1, alt: item.alt })}
                data-gallery-tile
                className="group relative block size-full overflow-hidden bg-ink-2"
              >
                {item.image ? (
                  <PictureView
                    image={item.image}
                    sizes={SHAPE_SIZES[shape]}
                    alt=""
                    className="transition-transform duration-500 ease-brand group-hover:scale-[1.03]"
                  />
                ) : (
                  <ImagePlaceholder label={item.placeholderLabel} />
                )}
                {item.collection === "renders" ? (
                  <span className="absolute end-3 top-3 z-10 bg-red px-2 py-1 text-caption font-semibold text-paper uppercase">
                    {labels.renderBadge}
                  </span>
                ) : null}
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-ink px-3 py-2 text-caption font-semibold text-paper uppercase opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {collections.length > 1 ? (
                    <span className="text-muted-on-dark">{item.collection}</span>
                  ) : null}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {filtered.length > visible ? (
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => setVisible((v) => v + initialBatch)}
            className="inline-flex min-h-14 items-center justify-center border-[1.5px] border-paper px-7 text-label font-semibold text-paper uppercase transition-colors hover:bg-paper hover:text-ink"
          >
            {labels.showMore}
          </button>
          <p aria-live="polite" className="text-label text-muted-on-dark" dir="ltr">
            {fmt(labels.progress, { shown: shown.length, total: filtered.length })}
          </p>
        </div>
      ) : null}

      <dialog
        ref={dialogRef}
        aria-label={labels.lightbox.label}
        onClose={() => setOpenIndex(null)}
        onKeyDown={(event) => {
          if (event.key === nextKey) step(1);
          if (event.key === prevKey) step(-1);
        }}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-ink p-0 text-paper"
      >
        {current ? (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 py-3 md:px-10">
              <p aria-live="polite" className="text-label font-semibold uppercase" dir="ltr">
                {fmt(labels.lightbox.position, { n: (openIndex ?? 0) + 1, total: filtered.length })}
              </p>
              <button
                type="button"
                aria-label={labels.lightbox.close}
                onClick={() => dialogRef.current?.close()}
                className="inline-flex size-12 items-center justify-center"
              >
                <CloseIcon className="size-7" />
              </button>
            </div>

            <div
              className="relative flex min-h-0 flex-1 items-center justify-center px-5 md:px-20"
              onPointerDown={(e) => {
                swipeStart.current = e.clientX;
              }}
              onPointerUp={(e) => {
                const start = swipeStart.current;
                swipeStart.current = null;
                if (start === null) return;
                const dx = e.clientX - start;
                if (Math.abs(dx) < 50) return;
                // Swiping toward the inline-end edge reveals the next photo in either direction.
                const towardEnd = dir === "rtl" ? dx > 0 : dx < 0;
                step(towardEnd ? 1 : -1);
              }}
            >
              {current.image ? (
                <picture className="contents">
                  <source type="image/avif" srcSet={current.image.avifSrcSet} sizes="100vw" />
                  <source type="image/webp" srcSet={current.image.webpSrcSet} sizes="100vw" />
                  <img
                    src={current.image.largeSrc}
                    width={current.image.width}
                    height={current.image.height}
                    alt={current.alt}
                    className="max-h-full max-w-full object-contain"
                    draggable={false}
                  />
                </picture>
              ) : (
                <div className="aspect-[4/3] max-h-full w-full max-w-4xl">
                  <ImagePlaceholder label={current.placeholderLabel} />
                </div>
              )}

              {filtered.length > 1 ? (
                <>
                  <button
                    type="button"
                    aria-label={labels.lightbox.previous}
                    onClick={() => step(-1)}
                    className="absolute start-1 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center bg-ink md:start-5"
                  >
                    <ArrowIcon className="size-6 ltr:-scale-x-100" />
                  </button>
                  <button
                    type="button"
                    aria-label={labels.lightbox.next}
                    onClick={() => step(1)}
                    className="absolute end-1 top-1/2 inline-flex size-12 -translate-y-1/2 items-center justify-center bg-ink md:end-5"
                  >
                    <ArrowIcon className="size-6 rtl:-scale-x-100" />
                  </button>
                </>
              ) : null}
            </div>

            <p className="min-h-16 px-5 py-4 text-body text-muted-on-dark md:px-10">
              {current.caption ?? current.alt}
            </p>
          </div>
        ) : null}
      </dialog>
    </div>
  );
}
