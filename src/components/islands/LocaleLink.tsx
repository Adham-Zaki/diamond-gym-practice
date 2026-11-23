"use client";

import type { ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

interface LocaleLinkProps {
  /** Canonical path of the other locale, e.g. `/ar/`. */
  href: string;
  hrefLang: string;
  lang: string;
  ariaLabel: string;
  className?: string;
  children: ReactNode;
}

/**
 * Plain anchor to the other language's canonical URL (no redirects, no persistence).
 * On click it carries the current in-page hash across, so the visitor lands on the same section.
 */
export function LocaleLink({
  href,
  hrefLang,
  lang,
  ariaLabel,
  className,
  children,
}: LocaleLinkProps) {
  return (
    <a
      href={href}
      hrefLang={hrefLang}
      lang={lang}
      aria-label={ariaLabel}
      className={className}
      onClick={(event) => {
        const hash = window.location.hash;
        if (/^#[A-Za-z][\w-]*$/.test(hash)) event.currentTarget.href = `${href}${hash}`;
        trackEvent("language_switch", { to: hrefLang });
      }}
    >
      {children}
    </a>
  );
}
