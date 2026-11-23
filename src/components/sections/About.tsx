import { Container } from "@/components/ui/Container";
import { FacetFrame } from "@/components/ui/FacetFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

/**
 * About, with "Why Diamond" merged in as the typographic index of themes (owner decision).
 * Three photographs at different scales and offsets; the headline spans most of the width.
 * Only brief-supported statements appear; nothing is invented.
 */
export function About({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).about;

  return (
    <section id="about" aria-labelledby="about-title" className="surface-light py-24 lg:py-40">
      <Container>
        <div className="grid gap-x-10 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div data-reveal>
              <SectionHeading id="about-title" index={t.index} tone="light">
                <span className="block">{t.titleOne}</span>
                <span className="block">{t.titleTwo}</span>
              </SectionHeading>
            </div>

            <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-12">
              <div data-reveal className="order-2 md:order-1">
                <div className="aspect-[4/3]">
                  <SmartImage
                    photoId="about-landscape"
                    locale={locale}
                    label="About · landscape"
                    sizes="(min-width: 1024px) 28vw, (min-width: 768px) 40vw, 100vw"
                  />
                </div>
              </div>
              <div data-reveal className="order-1 flex flex-col gap-6 md:order-2">
                <p className="text-body-l">{t.intro}</p>
                <p className="text-body text-muted-on-light">{t.closing}</p>
              </div>
            </div>

            <div data-reveal className="mt-16">
              <h3 className="text-label font-semibold text-muted-on-light uppercase">
                {t.themesLabel}
              </h3>
              <ol className="mt-4">
                {t.themes.map((theme, i) => (
                  <li
                    key={theme}
                    className="flex items-baseline gap-6 border-t border-ink/15 py-5 last:border-b"
                  >
                    <span className="w-8 text-label font-semibold text-red-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-display-m font-extrabold uppercase font-stretch-extra-condensed">
                      {theme}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div data-reveal className="relative lg:col-span-5 lg:mt-28">
            <FacetFrame className="aspect-[3/4] w-full">
              <SmartImage
                photoId="coaching-team"
                locale={locale}
                label="About · tall portrait"
                sizes="(min-width: 1024px) 38vw, 100vw"
              />
            </FacetFrame>
            <div className="absolute start-4 -bottom-10 aspect-square w-[34%] border-8 border-paper lg:-start-6">
              <SmartImage
                photoId="about-detail"
                locale={locale}
                label="About · detail"
                sizes="(min-width: 1024px) 13vw, 34vw"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
