"use client";

import { useRef, useState, type KeyboardEvent } from "react";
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

export function MembershipCarousel({
  branchName,
  headingId,
  direction,
  plans,
  labels,
}: MembershipCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activePlan = plans[activeIndex];
  const panelId = "membership-panel-" + headingId;

  if (!activePlan) return null;

  function selectPlan(index: number) {
    const nextIndex = (index + plans.length) % plans.length;
    setActiveIndex(nextIndex);

    requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const behavior = reduceMotion ? "auto" : "smooth";
      slideRefs.current[nextIndex]?.scrollIntoView({
        behavior,
        block: "nearest",
        inline: "center",
      });
      tabRefs.current[nextIndex]?.scrollIntoView({
        behavior,
        block: "nearest",
        inline: "nearest",
      });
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
      const slideCenter = slide.getBoundingClientRect().left + slide.clientWidth / 2;
      const distance = Math.abs(center - slideCenter);
      if (distance < nearestDistance) {
        nearestIndex = index;
        nearestDistance = distance;
      }
    });

    setActiveIndex((current) => (current === nearestIndex ? current : nearestIndex));
  }

  const indicatorDirection = direction === "rtl" ? -1 : 1;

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
          role="tablist"
          aria-label={labels.plans}
          dir={direction}
          className="relative isolate flex w-full border-b border-ink/20 bg-transparent p-0"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute start-0 bottom-0 z-0 h-[3px] bg-red transition-transform duration-500 ease-brand motion-reduce:transition-none"
            style={{
              width: "calc(100% / " + plans.length + ")",
              transform: "translateX(" + indicatorDirection * activeIndex * 100 + "%)",
            }}
          />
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
                  "relative z-10 flex min-w-0 flex-1 flex-col items-start gap-1 px-2 py-3 text-start transition-colors duration-300 hover:text-red-deep focus-visible:outline-offset-2 sm:px-4",
                  isActive ? "text-red-deep" : "text-ink/70",
                )}
              >
                <span className="font-display text-title font-bold uppercase font-stretch-extra-condensed">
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
              className="shadow-md absolute start-[calc(12%_-_3rem)] top-1/2 z-20 hidden size-10 -translate-y-1/2 items-center justify-center bg-ink text-paper shadow-ink/20 transition-colors duration-200 hover:bg-red focus-visible:outline-offset-2 md:start-[calc(27%_-_3rem)] md:flex lg:start-[calc(32%_-_3rem)] xl:start-[calc(35%_-_3rem)]"
            >
              <Chevron direction={direction === "rtl" ? "right" : "left"} />
            </button>
            <button
              type="button"
              aria-label={labels.nextPlan}
              onClick={() => selectPlan(activeIndex + 1)}
              className="shadow-md absolute end-[calc(12%_-_3rem)] top-1/2 z-20 hidden size-10 -translate-y-1/2 items-center justify-center bg-ink text-paper shadow-ink/20 transition-colors duration-200 hover:bg-red focus-visible:outline-offset-2 md:end-[calc(27%_-_3rem)] md:flex lg:end-[calc(32%_-_3rem)] xl:end-[calc(35%_-_3rem)]"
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
          className="membership-carousel-track flex snap-x snap-mandatory gap-2 overflow-x-auto py-4 sm:gap-4"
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

  return (
    <article
      aria-current={active ? "true" : undefined}
      className={cx(
        "relative flex aspect-[3/4] min-h-[28rem] flex-col overflow-hidden p-5 transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-1 sm:min-h-[31rem] sm:p-6 lg:p-8",
        darkCard && plan.featured
          ? "shadow-xl bg-red text-paper shadow-red/15 facet"
          : darkCard
            ? "shadow-xl bg-ink text-paper shadow-ink/20"
            : "bg-paper-2 text-ink",
      )}
    >
      {active && !darkCard ? (
        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-red" />
      ) : null}
      <div className="flex min-h-6 items-center justify-end">
        {plan.featured ? (
          <span
            className={cx(
              "border-b pb-1 text-label font-semibold uppercase",
              darkCard ? "border-paper/60" : "border-red",
            )}
          >
            {labels.featured}
          </span>
        ) : null}
      </div>

      <div className="mt-3">
        {plan.duration ? (
          <p
            className={cx(
              "text-label font-semibold",
              darkCard ? "text-paper/75" : "text-muted-on-light",
            )}
          >
            {plan.duration}
          </p>
        ) : null}
        <h4 className="mt-2 font-display text-title leading-tight font-extrabold break-words uppercase font-stretch-extra-condensed sm:text-display-m">
          {plan.name}
        </h4>
        {plan.description ? (
          <p className={cx("mt-3 text-body", darkCard ? "text-paper/80" : "text-muted-on-light")}>
            {plan.description}
          </p>
        ) : null}
      </div>

      <div className="mt-auto pt-4">
        {plan.benefits.length > 0 ? (
          <div className="mb-4">
            <p
              className={cx(
                "text-label font-semibold uppercase",
                darkCard ? "text-paper/75" : "text-red-deep",
              )}
            >
              {labels.benefitsToggle}
            </p>
            <ul className="mt-3 space-y-3">
              {plan.benefits.map((benefit, index) => (
                <li
                  key={plan.id + "-benefit-" + index}
                  className="flex items-start gap-3 text-body"
                >
                  <span aria-hidden="true" className="mt-3 h-0.5 w-2 shrink-0 bg-red" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <p
          className={cx(
            "font-display text-title font-extrabold sm:text-display-m",
            !plan.priceIsAmount && "text-body",
          )}
          dir={plan.priceIsAmount ? "ltr" : "auto"}
        >
          {plan.price}
        </p>
        {plan.originalPrice ? (
          <p className={cx("text-label", darkCard ? "text-paper/75" : "text-muted-on-light")}>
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
              "mt-4 flex min-h-14 w-full items-center justify-center gap-2 border px-2 text-center text-label font-semibold uppercase transition-colors sm:px-3",
              darkCard
                ? "border-paper hover:bg-paper hover:text-ink"
                : "border-ink bg-ink text-paper hover:border-red hover:bg-red",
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
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
