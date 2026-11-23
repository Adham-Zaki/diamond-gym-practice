"use client";

import { useEffect } from "react";
import { trackEvent, type TrackedEvent } from "@/lib/analytics";

/**
 * Two tiny page-wide behaviours in one island:
 *  1. Entrance reveal for `[data-reveal]` elements (content is visible without JS; reduced
 *     motion is respected in CSS).
 *  2. Click tracking for any element carrying `data-track`.
 */
export function PageEnhancements() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    targets.forEach((el) => observer.observe(el));

    const onClick = (event: MouseEvent) => {
      const el = (event.target as Element | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      trackEvent(el.dataset.track as TrackedEvent, { section: el.dataset.trackSection ?? "" });
    };
    document.addEventListener("click", onClick);

    return () => {
      observer.disconnect();
      document.removeEventListener("click", onClick);
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
