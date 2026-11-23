import type { ReactNode } from "react";
import { cx } from "@/lib/utils";
import { ArrowIcon } from "./icons";

type Variant = "primary" | "outline-dark" | "outline-light" | "quiet-dark" | "quiet-light";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: ReactNode;
  /** Adds an arrow that flips in RTL. */
  arrow?: boolean;
  external?: boolean;
  /** Analytics event name (see src/lib/analytics.ts); read by PageEnhancements. */
  track?: string;
  trackSection?: string;
  newTabLabel?: string;
  className?: string;
}

const base =
  "inline-flex min-h-14 items-center justify-center gap-3 text-label font-semibold uppercase transition-colors duration-150";

const variants: Record<Variant, string> = {
  primary: "px-7 bg-red text-paper hover:bg-red-deep",
  "outline-dark": "px-7 border-[1.5px] border-paper text-paper hover:bg-paper hover:text-ink",
  "outline-light": "px-7 border-[1.5px] border-ink text-ink hover:bg-ink hover:text-paper",
  "quiet-dark":
    "min-h-12 text-paper underline decoration-red decoration-2 underline-offset-8 hover:text-red-on-dark",
  "quiet-light":
    "min-h-12 text-ink underline decoration-red decoration-2 underline-offset-8 hover:text-red-deep",
};

/** Anchor styled as a button. Server Component; analytics via `data-track`. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  arrow,
  external,
  track,
  trackSection,
  newTabLabel,
  className,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={cx(base, variants[variant], className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(track ? { "data-track": track } : {})}
      {...(trackSection ? { "data-track-section": trackSection } : {})}
    >
      {icon}
      <span>{children}</span>
      {arrow ? <ArrowIcon className="size-5 rtl:-scale-x-100" /> : null}
      {external && newTabLabel ? <span className="sr-only">{newTabLabel}</span> : null}
    </a>
  );
}
