"use client";

import { useId, useState } from "react";

interface MapEmbedProps {
  /** Embed URL derived from the owner-supplied Google Maps link (src/lib/maps.ts). */
  src: string;
  title: string;
  labels: { show: string; hide: string; note: string };
}

/**
 * Click-to-load Google map. Nothing is requested from Google until the visitor presses the
 * button (performance and privacy); the iframe is responsive (4:3 on phones, 16:10 from sm up).
 */
export function MapEmbed({ src, title, labels }: MapEmbedProps) {
  const [open, setOpen] = useState(false);
  const regionId = useId();

  return (
    <div className="mt-5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={regionId}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-12 items-center text-label font-semibold text-paper uppercase underline decoration-red decoration-2 underline-offset-8 transition-colors hover:text-red-on-dark"
      >
        {open ? labels.hide : labels.show}
      </button>
      <div id={regionId}>
        {open ? (
          <iframe
            src={src}
            title={title}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="mt-3 aspect-[4/3] w-full border-0 bg-ink-2 sm:aspect-[16/10]"
          />
        ) : (
          <p className="mt-2 text-caption text-muted-on-dark">{labels.note}</p>
        )}
      </div>
    </div>
  );
}
