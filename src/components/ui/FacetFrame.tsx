import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

/**
 * The Facet: principal photographs get one 45-degree cut corner with a red edge along the cut
 * (docs/visual-direction.md §0). The clip and the edge are mirrored automatically in RTL.
 * The parent sets the size; the frame fills it.
 */
export function FacetFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cx("relative", className)}>
      <div className="size-full overflow-hidden facet">{children}</div>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 40 40"
        className="pointer-events-none absolute start-0 top-0 size-(--facet-size) rtl:-scale-x-100"
      >
        <path d="M0 40 40 0" stroke="var(--color-red)" strokeWidth="3" fill="none" />
      </svg>
    </div>
  );
}
