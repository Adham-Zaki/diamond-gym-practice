"use client";

import { useEffect, useRef, useState } from "react";
import { cx } from "@/lib/utils";
import { CloseIcon, DiamondMark, MenuIcon } from "@/components/ui/icons";
import { LocaleLink } from "./LocaleLink";

export interface HeaderProps {
  siteName: string;
  logoLabel: string;
  navAriaLabel: string;
  items: { id: string; label: string }[];
  joinLabel: string;
  joinHref: string | null;
  menuOpenLabel: string;
  menuCloseLabel: string;
  switchAria: string;
  otherHref: string;
  otherHrefLang: string;
  otherName: string;
}

/**
 * Sticky header: transparent over the hero, solid ink after scrolling; scroll-spy underline;
 * full-screen mobile menu built on a native <dialog> (focus trap, Esc, focus return for free).
 */
export function SiteHeader(props: HeaderProps) {
  const { items } = props;
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActiveId(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (menuOpen && !dialog.open) dialog.showModal();
    if (!menuOpen && dialog.open) dialog.close();
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;
  const linkBase =
    "relative inline-flex min-h-12 items-center text-label font-semibold uppercase transition-colors duration-150 hover:text-red-on-dark";

  return (
    <header
      data-site-header
      className={cx(
        "fixed inset-x-0 top-0 z-40 border-b text-paper transition-colors duration-[250ms]",
        solid ? "border-ink-3 bg-ink" : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10 lg:h-[4.5rem] lg:px-16">
        <a href="#home" aria-label={props.logoLabel} className="flex min-h-12 items-center gap-3">
          <DiamondMark />
          <span className="font-display text-title font-extrabold uppercase font-stretch-condensed">
            {props.siteName}
          </span>
        </a>

        <nav aria-label={props.navAriaLabel} className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {items.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={activeId === item.id ? "true" : undefined}
                  className={cx(
                    linkBase,
                    activeId === item.id &&
                      "after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:bg-red",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 lg:gap-5">
          <LocaleLink
            href={props.otherHref}
            hrefLang={props.otherHrefLang}
            lang={props.otherHrefLang}
            ariaLabel={props.switchAria}
            className={cx(linkBase, "px-1")}
          >
            {props.otherName}
          </LocaleLink>
          {props.joinHref ? (
            <a
              href={props.joinHref}
              target="_blank"
              rel="noopener noreferrer"
              data-track="whatsapp_click"
              data-track-section="header"
              className="hidden min-h-12 items-center bg-red px-6 text-label font-semibold uppercase transition-colors hover:bg-red-deep sm:inline-flex"
            >
              {props.joinLabel}
            </a>
          ) : null}
          <button
            type="button"
            aria-label={props.menuOpenLabel}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="inline-flex size-12 items-center justify-center lg:hidden"
          >
            <MenuIcon className="size-7" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={props.siteName}
        onClose={() => setMenuOpen(false)}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-ink p-0 text-paper"
      >
        <div className="flex h-full flex-col px-5 pt-3 pb-8 md:px-10">
          <div className="flex h-12 items-center justify-between">
            <span className="flex items-center gap-3">
              <DiamondMark />
              <span className="font-display text-title font-extrabold uppercase font-stretch-condensed">
                {props.siteName}
              </span>
            </span>
            <button
              type="button"
              aria-label={props.menuCloseLabel}
              onClick={() => setMenuOpen(false)}
              className="inline-flex size-12 items-center justify-center"
            >
              <CloseIcon className="size-7" />
            </button>
          </div>
          <nav aria-label={props.navAriaLabel} className="mt-8 flex-1 overflow-y-auto">
            <ol className="flex flex-col">
              {items.map((item, index) => (
                <li key={item.id} className="border-b border-ink-3">
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      // The menu locks page scroll while open, so unlock first, then jump.
                      event.preventDefault();
                      setMenuOpen(false);
                      window.setTimeout(() => {
                        window.location.hash = item.id;
                      }, 60);
                    }}
                    className="flex min-h-16 items-baseline gap-4 py-3 font-display text-display-m font-extrabold uppercase font-stretch-extra-condensed hover:text-red-on-dark"
                  >
                    <span className="text-label font-semibold text-red-on-dark">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="mt-6 flex flex-col gap-3">
            {props.joinHref ? (
              <a
                href={props.joinHref}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_click"
                data-track-section="menu"
                className="inline-flex min-h-14 items-center justify-center bg-red px-7 text-label font-semibold uppercase"
              >
                {props.joinLabel}
              </a>
            ) : null}
          </div>
        </div>
      </dialog>
    </header>
  );
}
