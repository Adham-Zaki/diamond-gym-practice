import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { DraftNote } from "@/components/ui/DraftNote";
import { FacetFrame } from "@/components/ui/FacetFrame";
import { WhatsAppIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SmartImage } from "@/components/ui/SmartImage";
import { programs } from "@/content/programs";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { whatsappLink } from "@/lib/leads/links";
import { cx } from "@/lib/utils";

/**
 * Program rows (not cards): large index, condensed name, optional summary, facet photograph.
 * Count-agnostic: any number of active programs lays out; none hides the section.
 */
export function Programs({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).programs;
  const active = programs
    .map((p, index) => ({ p, index }))
    .filter(({ p }) => p.active)
    .sort((a, b) => a.p.order - b.p.order || a.index - b.index)
    .map(({ p }) => p);
  if (active.length === 0) return null;

  return (
    <section id="programs" aria-labelledby="programs-title" className="surface-dark py-24 lg:py-40">
      <Container>
        <div data-reveal>
          <SectionHeading id="programs-title" index={t.index} tone="dark">
            {t.title}
          </SectionHeading>
          <DraftNote locale={locale} />
        </div>

        <ol aria-label={t.listLabel} className="mt-16 lg:mt-24">
          {active.map((program, i) => {
            const name = program.name[locale] || program.name.en;
            const summary = program.summary ? program.summary[locale] || program.summary.en : null;
            const href = whatsappLink(site, locale, { program: name });
            const flip = i % 2 === 1;
            return (
              <li
                key={program.id}
                data-reveal
                className="group relative border-t border-paper/20 py-10 last:border-b lg:py-14"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-red transition-transform duration-500 ease-brand group-focus-within:scale-x-100 group-hover:scale-x-100 rtl:origin-right"
                />
                <div className="grid items-center gap-8 lg:grid-cols-12">
                  <div className={cx("lg:col-span-6", flip && "lg:order-2 lg:col-start-7")}>
                    <p className="text-label font-semibold text-red-on-dark">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 font-display text-display-l font-extrabold uppercase font-stretch-extra-condensed">
                      {name}
                    </h3>
                    {summary ? (
                      <p className="mt-5 max-w-prose text-body-l text-muted-on-dark">{summary}</p>
                    ) : null}
                    {href ? (
                      <div className="mt-6">
                        <ButtonLink
                          href={href}
                          external
                          variant="quiet-dark"
                          arrow
                          track="whatsapp_click"
                          trackSection={`program-${program.id}`}
                          icon={<WhatsAppIcon className="size-5" />}
                        >
                          {t.cta}
                        </ButtonLink>
                      </div>
                    ) : null}
                  </div>
                  <div
                    className={cx(
                      "lg:col-span-5",
                      flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8",
                    )}
                  >
                    <FacetFrame className="aspect-[16/10] w-full">
                      <SmartImage
                        photoId={program.photoId}
                        locale={locale}
                        label={`Program · ${program.id}`}
                        sizes="(min-width: 1024px) 40vw, 100vw"
                      />
                    </FacetFrame>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
