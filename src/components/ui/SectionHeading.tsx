import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

interface SectionHeadingProps {
  id: string;
  index: string;
  children: ReactNode;
  tone: "dark" | "light";
  className?: string;
}

/** Numbered section label plus a very large condensed headline (docs/visual-direction.md §2). */
export function SectionHeading({ id, index, children, tone, className }: SectionHeadingProps) {
  return (
    <div className={className}>
      <p
        className={cx(
          "flex items-center gap-4 text-label font-semibold uppercase",
          tone === "dark" ? "text-red-on-dark" : "text-red-deep",
        )}
      >
        <span aria-hidden="true" className="h-0.5 w-10 bg-red" />
        {index}
      </p>
      <h2
        id={id}
        className="mt-6 font-display text-display-l font-extrabold uppercase font-stretch-extra-condensed"
      >
        {children}
      </h2>
    </div>
  );
}
