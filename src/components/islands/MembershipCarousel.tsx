"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { fmt } from "@/lib/format";
import { cx } from "@/lib/utils";

export interface MembershipCarouselPlan {
  id: string;
  name: string;
  duration: string | null;
  description: string | null;
  benefits: string[];
  price: string;
  priceIsAmount: boolean;
  originalPrice: string | null;
  featured: boolean;
  href: string | null;
  ctaLabel: string;
}

interface MembershipCarouselLabels {
  previousPlan: string;
  nextPlan: string;
  planPosition: string;
  plans: string;
  featured: string;
  benefitsToggle: string;
  wasPrice: string;
}

interface MembershipCarouselProps {
  branchName: string;
  headingId: string;
  direction: "ltr" | "rtl";
  plans: MembershipCarouselPlan[];
  labels: MembershipCarouselLabels;
}

/** Scrolls `container` horizontally so `item` is centered, without moving the page (works in LTR and RTL). */
function centerInContainer(
  container: HTMLElement | null,
  item: HTMLElement | null,
  behavior: ScrollBehavior,
) {
  if (!container || !item) return;
  const c = container.getBoundingClientRect();
  const i = item.getBoundingClientRect();
  const delta = i.left + i.width / 2 - (c.left + c.width / 2);
  if (Math.abs(delta) < 1) return;
  container.scrollBy({ left: delta, behavior });
}

function scrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

export function MembershipCarousel({
  branchName,
  headingId,
  direction,
  plans,
  labels,
}: MembershipCarouselProps) {
 const [activeIndex, setActiveIndex] = useState(() => {
  const featuredIndex = plans.findIndex((plan) => plan.featured);
  return featuredIndex >= 0 ? featuredIndex : 0;
});
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabListRef = useRef<HTMLDivElement>(null);
  // While a click/arrow/keyboard-driven smooth scroll is running, scroll events must not
  // overwrite the chosen plan with the cards the track passes on the way.
  const pendingIndexRef = useRef<number | null>(null);
  const pendingTimerRef = useRef<number | undefined>(undefined);
  const activePlan = plans[activeIndex];
  const panelId = "membership-panel-" + headingId;

  // One place keeps the tab bar in sync, whatever changed the active plan
  // (tab click, arrows, keyboard, or swiping the cards).
  useEffect(() => {
  requestAnimationFrame(() => {
    centerInContainer(
      trackRef.current,
      slideRefs.current[activeIndex] ?? null,
      "auto",
    );
  });
}, []);

  if (!activePlan) return null;

  function selectPlan(index: number) {
    const nextIndex = (index + plans.length) % plans.length;
    pendingIndexRef.current = nextIndex;
    window.clearTimeout(pendingTimerRef.current);
    // Safety net: release the lock even if the track never reaches the target.
    pendingTimerRef.current = window.setTimeout(() => {
      pendingIndexRef.current = null;
    }, 1000);
    setActiveIndex(nextIndex);

    requestAnimationFrame(() => {
      centerInContainer(trackRef.current, slideRefs.current[nextIndex] ?? null, scrollBehavior());
    });
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const backward = direction === "rtl" ? "ArrowRight" : "ArrowLeft";
    const forward = direction === "rtl" ? "ArrowLeft" : "ArrowRight";
    let nextIndex: number | null = null;

    if (event.key === backward) nextIndex = (index - 1 + plans.length) % plans.length;
    if (event.key === forward) nextIndex = (index + 1) % plans.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = plans.length - 1;

    if (nextIndex === null) return;

    event.preventDefault();
    selectPlan(nextIndex);
    requestAnimationFrame(() => tabRefs.current[nextIndex!]?.focus());
  }

  function updateActiveFromScroll() {
    const track = trackRef.current;
    if (!track) return;

    const center = track.getBoundingClientRect().left + track.clientWidth / 2;
    let nearestIndex = activeIndex;
    let nearestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slide, index) => {
      if (!slide) return;
      const slideRect = slide.getBoundingClientRect();
      const slideCenter = slideRect.left + slideRect.width / 2;
      const distance = Math.abs(center - slideCenter);
      if (distance < nearestDistance) {
        nearestIndex = index;
        nearestDistance = distance;
      }
    });

    if (pendingIndexRef.current !== null) {
      if (nearestIndex === pendingIndexRef.current) {
        pendingIndexRef.current = null;
        window.clearTimeout(pendingTimerRef.current);
      }
      return;
    }

    setActiveIndex((current) => (current === nearestIndex ? current : nearestIndex));
  }

  return (
    <section
      role="group"
      aria-labelledby={headingId}
      dir={direction}
      data-membership-branch
      data-reveal
      className="min-w-0 bg-transparent py-5 sm:py-7 lg:py-9"
    >
      <div className="flex min-h-16 items-end justify-between gap-4 border-b border-ink/20 pb-4">
        <h3
          id={headingId}
          className="max-w-[75%] font-display text-title font-extrabold uppercase font-stretch-extra-condensed sm:text-display-m"
        >
          {branchName}
        </h3>
        <div className="flex shrink-0 items-center gap-2">
          <p className="text-label font-semibold text-muted-on-light" aria-live="polite">
            {fmt(labels.planPosition, { current: activeIndex + 1, total: plans.length })}
          </p>
        </div>
      </div>

      <div className="mt-6 pb-1">
        <div
          ref={tabListRef}
          role="tablist"
          aria-label={labels.plans}
          dir={direction}
          className="membership-carousel-track relative isolate flex w-full overflow-x-auto border-b border-ink/20 bg-transparent p-0"
        >
          {plans.map((plan, index) => {
            const isActive = index === activeIndex;
            const tabId = "membership-tab-" + headingId + "-" + plan.id;

            return (
              <button
                key={plan.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={panelId}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectPlan(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cx(
                  "relative z-10 flex shrink-0 flex-col items-start gap-1 px-4 py-3 text-start whitespace-nowrap transition-colors duration-300 hover:text-red-deep focus-visible:outline-offset-[-3px] sm:min-w-0 sm:flex-1",
                  isActive ? "text-red-deep" : "text-ink/70",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cx(
                    "pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-center bg-red transition-transform duration-300 ease-brand motion-reduce:transition-none",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
                <span className="font-display text-base leading-tight font-bold uppercase font-stretch-extra-condensed sm:text-title">
                  {plan.name}
                </span>
                <span
                  className={cx("text-caption", isActive ? "text-red-deep" : "text-muted-on-light")}
                  dir={plan.priceIsAmount ? "ltr" : "auto"}
                >
                  {plan.price}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative mt-3">
        {plans.length > 1 ? (
          <>
            <button
              type="button"
              aria-label={labels.previousPlan}
              onClick={() => selectPlan(activeIndex - 1)}
              className="absolute start-[calc(12%_-_3rem)] top-1/2 z-20 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-paper shadow-card transition-[background-color,transform] duration-200 hover:scale-105 hover:bg-red focus-visible:outline-offset-2 motion-reduce:hover:scale-100 md:start-[calc(27%_-_3rem)] md:flex lg:start-[calc(32%_-_3rem)] xl:start-[calc(35%_-_3rem)]"
            >
              <Chevron direction={direction === "rtl" ? "right" : "left"} />
            </button>
            <button
              type="button"
              aria-label={labels.nextPlan}
              onClick={() => selectPlan(activeIndex + 1)}
              className="absolute end-[calc(12%_-_3rem)] top-1/2 z-20 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-paper shadow-card transition-[background-color,transform] duration-200 hover:scale-105 hover:bg-red focus-visible:outline-offset-2 motion-reduce:hover:scale-100 md:end-[calc(27%_-_3rem)] md:flex lg:end-[calc(32%_-_3rem)] xl:end-[calc(35%_-_3rem)]"
            >
              <Chevron direction={direction === "rtl" ? "left" : "right"} />
            </button>
          </>
        ) : null}
        <div
          ref={trackRef}
          onScroll={updateActiveFromScroll}
          role="tabpanel"
          id={panelId}
          aria-labelledby={"membership-tab-" + headingId + "-" + activePlan.id}
          tabIndex={0}
          className="membership-carousel-track flex snap-x snap-mandatory gap-2 overflow-x-auto pt-4 pb-10 sm:gap-4"
        >
          <span aria-hidden="true" className="w-[12%] shrink-0 md:w-[27%] lg:w-[32%] xl:w-[35%]" />
          {plans.map((plan, index) => {
            const isActive = index === activeIndex;
            return (
              <div
                key={plan.id}
                ref={(element) => {
                  slideRefs.current[index] = element;
                }}
                aria-hidden={!isActive}
                inert={!isActive}
                className={cx(
                  "w-[76%] shrink-0 snap-center transition-[transform,opacity] duration-500 ease-brand motion-reduce:transition-none md:w-[46%] lg:w-[36%] xl:w-[30%]",
                  isActive ? "scale-100 opacity-100" : "scale-[0.96] opacity-100",
                )}
              >
                <PlanCard plan={plan} labels={labels} active={isActive} />
              </div>
            );
          })}
          <span aria-hidden="true" className="w-[12%] shrink-0 md:w-[27%] lg:w-[32%] xl:w-[35%]" />
        </div>
      </div>
    </section>
  );
}

/** Splits "1,000 EGP" into amount + currency so the currency can sit smaller beside the number. */
function splitPrice(price: string): { amount: string; currency: string } | null {
  const match = price.match(/^([\d.,]+)\s+(.+)$/);
  const amount = match?.[1];
  const currency = match?.[2];
  return amount && currency ? { amount, currency } : null;
}

function PlanCard({
  plan,
  labels,
  active,
}: {
  plan: MembershipCarouselPlan;
  labels: MembershipCarouselLabels;
  active: boolean;
}) {
  const darkCard = active;
  const featuredActive = darkCard && plan.featured;
  const split = plan.priceIsAmount ? splitPrice(plan.price) : null;

  return (
    <article
      aria-current={active ? "true" : undefined}
      className={cx(
        "relative flex aspect-[3/4] min-h-[28rem] w-full flex-col overflow-hidden rounded-card border p-6 transition-[transform,background-color,box-shadow,border-color] duration-300 ease-brand hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:min-h-[31rem] sm:p-7 lg:p-8",
        featuredActive
          ? "border-red/60 bg-ink text-paper shadow-card-red"
          : darkCard
            ? "border-paper/10 bg-ink text-paper shadow-card-lift"
            : "border-ink/10 bg-paper-2 text-ink shadow-card",
      )}
    >{plan.featured && (
  <span> 
    
  </span>
)}
      {/* Soft top highlight gives the selected card depth without extra colors. */}
      {darkCard ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-paper/[0.07] to-transparent"
        />
      ) : null}

      <div className="relative flex min-h-7 items-center justify-between gap-3">
        {plan.duration ? (
          <p
            className={cx(
              "text-label font-semibold uppercase",
              darkCard ? "text-paper/75" : "text-muted-on-light",
            )}
          >
            {plan.duration}
          </p>
        ) : (
          <span />
        )}
        {plan.featured ? (
          <span
            className={cx(
              "rounded-full px-3 py-1 text-label font-semibold uppercase",
              "bg-red text-paper",
            )}
          >Most Popular
           
          </span>
        ) : null}
      </div>

      <div className="relative mt-4">
        <h4 className="font-display text-title leading-tight font-extrabold break-words uppercase font-stretch-extra-condensed sm:text-display-m">
          {plan.name}
        </h4>
        {plan.description ? (
          <p className={cx("mt-3 text-body", darkCard ? "text-paper/80" : "text-muted-on-light")}>
            {plan.description}
          </p>
        ) : null}
      </div>

      <div className="relative mt-auto pt-6">
        {plan.benefits.length > 0 ? (
          <div className={cx("mb-6 border-t pt-5", darkCard ? "border-paper/15" : "border-ink/10")}>
            <p
              className={cx(
                "text-label font-semibold uppercase",
                darkCard ? "text-paper/75" : "text-red-deep",
              )}
            >
              {labels.benefitsToggle}
            </p>
            <ul className="mt-3 space-y-2.5">
              {plan.benefits.map((benefit, index) => (
                <li
                  key={plan.id + "-benefit-" + index}
                  className="flex items-start gap-3 text-body leading-snug"
                >
                  <span
                    aria-hidden="true"
                    className={cx(
                      "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                      "bg-red/15 text-red",
                    )}
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="size-3">
                      <path
                        d="m5 12.5 4.5 4.5L19 7.5"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <p
          className={cx(
            "font-display font-extrabold",
            split ? "flex items-baseline gap-2" : "text-body",
          )}
          dir={plan.priceIsAmount ? "ltr" : "auto"}
        >
          {split ? (
            <>
              <span className="text-display-m leading-none">{split.amount}</span>
              <span
                className={cx(
                  "text-label font-semibold uppercase",
                  darkCard ? "text-paper/75" : "text-muted-on-light",
                )}
              >
                {split.currency}
              </span>
            </>
          ) : (
            <span className={plan.priceIsAmount ? "text-title sm:text-display-m" : undefined}>
              {plan.price}
            </span>
          )}
        </p>
        {plan.originalPrice ? (
          <p className={cx("mt-1 text-label", darkCard ? "text-paper/75" : "text-muted-on-light")}>
            <span className="sr-only">{fmt(labels.wasPrice, { price: plan.originalPrice })}</span>
            <s aria-hidden="true" dir="ltr">
              {plan.originalPrice}
            </s>
          </p>
        ) : null}

        {plan.href ? (
          <a
            href={plan.href}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp_click"
            data-track-section={"plan-" + plan.id}
            className={cx(
              "mt-5 flex min-h-14 w-full items-center justify-center gap-2 rounded-control px-3 text-center text-label font-semibold uppercase transition-[background-color,color,transform] duration-200 active:scale-[0.98] motion-reduce:active:scale-100",
              darkCard ? "bg-red text-paper hover:bg-red-deep" : "bg-ink text-paper hover:bg-red",
            )}
          >
            <WhatsAppIcon className="size-4 shrink-0" />
            <span>{plan.ctaLabel}</span>
          </a>
        ) : null}
      </div>
    </article>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-5">
      <path
        d={direction === "left" ? "M15 18 9 12l6-6" : "m9 18 6-6-6-6"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
