import { ButtonLink } from "@/components/ui/ButtonLink";
import { FacetFrame } from "@/components/ui/FacetFrame";
import { WhatsAppIcon } from "@/components/ui/icons";
import { SmartImage } from "@/components/ui/SmartImage";
import { hero } from "@/content/hero";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { whatsappLink } from "@/lib/leads/links";

/**
 * Editorial hero: a very large condensed headline against a dominant facet-cut photograph that
 * bleeds off the inline-end edge, with a secondary photo overlapping it and a small detail photo.
 * The composition mirrors automatically in RTL. Only the main photo is high-priority.
 */
export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).hero;
  const join = whatsappLink(site, locale, "join");
  const trial = whatsappLink(site, locale, "trial");
  const [before = "", after = ""] = t.lineTwo.split("{accent}");

  const slot = (role: "main" | "secondary" | "detail") => hero.slots.find((s) => s.role === role);
  const main = slot("main");
  const secondary = slot("secondary");
  const detail = slot("detail");

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden surface-dark pt-20 lg:pt-0"
    >
      <div className="mx-auto grid min-h-svh w-full max-w-[1440px] grid-cols-1 px-5 pb-14 md:px-10 lg:grid-cols-12 lg:px-16 lg:pb-0">
        <div className="contents lg:col-span-6 lg:row-start-1 lg:flex lg:flex-col lg:justify-center lg:py-32">
          <div className="order-1 flex flex-col gap-6 py-6 lg:py-0">
            <p className="flex items-center gap-4 text-label font-semibold text-red-on-dark uppercase">
              <span aria-hidden="true" className="h-0.5 w-10 bg-red" />
              {t.eyebrow}
            </p>
            <h1
              id="hero-title"
              className="font-display text-display-xl font-extrabold uppercase font-stretch-extra-condensed"
            >
              <span className="block">{t.lineOne}</span>
              <span className="block">
                {before}
                <span className="text-red">{t.accent}</span>
                {after}
              </span>
            </h1>
          </div>

          <div className="order-3 flex flex-col gap-8 pt-10 lg:mt-10 lg:pt-0">
            <p className="max-w-[27rem] text-body-l text-muted-on-dark">{t.body}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              {join ? (
                <ButtonLink
                  href={join}
                  external
                  track="whatsapp_click"
                  trackSection="hero-join"
                  icon={<WhatsAppIcon className="size-5" />}
                >
                  {t.ctaPrimary}
                </ButtonLink>
              ) : null}
              {trial ? (
                <ButtonLink
                  href={trial}
                  external
                  variant="outline-dark"
                  track="whatsapp_click"
                  trackSection="hero-trial"
                >
                  {t.ctaSecondary}
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </div>

        {/* Photo composition: in flow on mobile (4:5 crop), absolutely placed and bleeding on lg. */}
        <div className="relative order-2 mt-4 mb-12 aspect-[4/5] max-h-[42svh] w-full justify-self-end lg:absolute lg:end-0 lg:top-[4.5rem] lg:bottom-0 lg:m-0 lg:aspect-auto lg:max-h-none lg:w-[56%]">
          <FacetFrame className="size-full">
            {main ? (
              <SmartImage
                photoId={main.photoId}
                locale={locale}
                label="Hero · main · wide"
                sizes="(min-width: 1024px) 56vw, 100vw"
                priority
              />
            ) : null}
          </FacetFrame>

          {secondary ? (
            <div className="absolute start-4 -bottom-8 aspect-[3/4] w-[38%] border-[6px] border-ink lg:start-[-11%] lg:bottom-12 lg:w-[27%]">
              <SmartImage
                photoId={secondary.photoId}
                locale={locale}
                label="Hero · secondary · portrait"
                sizes="(min-width: 1024px) 17vw, 38vw"
              />
            </div>
          ) : null}

          {detail ? (
            <div className="absolute end-8 bottom-8 hidden aspect-square w-[17%] border-[6px] border-ink lg:block">
              <SmartImage
                photoId={detail.photoId}
                locale={locale}
                label="Hero · detail"
                sizes="10vw"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
