import { LeadForm } from "@/components/islands/LeadForm";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { DraftNote } from "@/components/ui/DraftNote";
import { MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BranchCard } from "./BranchCard";
import { programs } from "@/content/programs";
import { pricing } from "@/content/pricing";
import { site } from "@/content/site";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getBranchName, getBranchesView } from "@/lib/branches";
import { fmt } from "@/lib/format";
import { mailLink, telLink, whatsappLink } from "@/lib/leads/links";
import { getPublicPlans } from "@/lib/pricing";

const DAY_LABELS = {
  en: { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" },
  ar: {
    mon: "الاثنين",
    tue: "الثلاثاء",
    wed: "الأربعاء",
    thu: "الخميس",
    fri: "الجمعة",
    sat: "السبت",
    sun: "الأحد",
  },
} as const;

/**
 * "Visit & Join": location and contact on an ink panel, the WhatsApp lead form on a white panel.
 * Merges the former Contact and Free Trial sections (owner decision). Every fact comes from
 * `site.ts`; hours, map and socials appear only when confirmed.
 */
export function Visit({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.visit;
  const view = getBranchesView(site, locale);

  const whatsapp = whatsappLink(site, locale, "question");
  const tel = telLink(site);
  const mail = mailLink(site);

  const programOptions = programs.filter((p) => p.active).map((p) => p.name[locale] || p.name.en);
  const planOptions = pricing.branches.flatMap((b) =>
    getPublicPlans(b.plans).map(
      (p) => `${getBranchName(site, b.branchId, locale)} — ${p.name[locale] || p.name.en}`,
    ),
  );

  return (
    <section id="visit" aria-labelledby="visit-title" className="grid lg:grid-cols-2">
      <div className="surface-dark px-5 py-24 md:px-10 lg:px-16 lg:py-40">
        <div className="ms-auto max-w-[44rem] lg:max-w-none lg:ps-0">
          <div data-reveal>
            <SectionHeading id="visit-title" index={t.index} tone="dark">
              {t.contactTitle}
            </SectionHeading>
          </div>

          <div data-reveal className="mt-14">
            <h3 className="text-label font-semibold text-muted-on-dark uppercase">
              {t.branchesTitle}
            </h3>
            {view.unmappedBranchNames.length > 0 ? (
              <p className="mt-3 max-w-prose text-body text-muted-on-dark">
                {fmt(t.mappingPending, { names: view.unmappedBranchNames.join(" · ") })}
              </p>
            ) : null}
            <div className="mt-6 grid gap-6">
              {view.cards.map((card) => (
                <BranchCard key={card.id} card={card} locale={locale} />
              ))}
            </div>
          </div>

          <dl data-reveal className="mt-10 divide-y divide-ink-3 border-y border-ink-3">
            {site.phone ? (
              <div className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="flex items-center gap-2 text-label font-semibold text-muted-on-dark uppercase">
                  <PhoneIcon className="size-4" />
                  {t.phoneLabel}
                </dt>
                <dd className="text-body-l">
                  <a
                    href={tel ?? "#"}
                    dir="ltr"
                    data-track="call_click"
                    data-track-section="contact"
                    className="underline decoration-red decoration-2 underline-offset-8 hover:text-red-on-dark"
                  >
                    {formatPhoneForDisplay(site.phone)}
                  </a>
                </dd>
              </div>
            ) : null}
            {site.email ? (
              <div className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="flex items-center gap-2 text-label font-semibold text-muted-on-dark uppercase">
                  <MailIcon className="size-4" />
                  {t.emailLabel}
                </dt>
                <dd className="text-body-l break-all">
                  <a
                    href={mail ?? "#"}
                    dir="ltr"
                    data-track="email_click"
                    data-track-section="contact"
                    className="underline decoration-red decoration-2 underline-offset-8 hover:text-red-on-dark"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
            ) : null}
            {site.openingHours ? (
              <div className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                <dt className="text-label font-semibold text-muted-on-dark uppercase">
                  {t.hoursLabel}
                </dt>
                <dd className="space-y-1 text-body-l">
                  {site.openingHours.map((h) => (
                    <p key={h.days.join("-")}>
                      {h.days.map((d) => DAY_LABELS[locale][d]).join(" · ")} —{" "}
                      <span dir="ltr">
                        {h.opens}–{h.closes}
                      </span>
                    </p>
                  ))}
                </dd>
              </div>
            ) : null}
          </dl>

          <div data-reveal className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {whatsapp ? (
              <ButtonLink
                href={whatsapp}
                external
                track="whatsapp_click"
                trackSection="contact"
                icon={<WhatsAppIcon className="size-5" />}
              >
                {dict.common.whatsapp}
              </ButtonLink>
            ) : null}
            {tel ? (
              <ButtonLink
                href={tel}
                variant="outline-dark"
                track="call_click"
                trackSection="contact"
                icon={<PhoneIcon className="size-5" />}
              >
                {dict.common.call}
              </ButtonLink>
            ) : null}
          </div>
          {view.hasNeutralLocations || !site.openingHours ? <DraftNote locale={locale} /> : null}
        </div>
      </div>

      <div className="surface-light px-5 py-24 md:px-10 lg:px-16 lg:py-40">
        <div data-reveal className="max-w-[44rem]">
          <h2 className="font-display text-display-l font-extrabold uppercase font-stretch-extra-condensed">
            {t.formTitle}
          </h2>
          <div className="mt-12">
            <LeadForm
              locale={locale}
              whatsappNumber={site.whatsapp}
              labels={t.form}
              programOptions={programOptions}
              planOptions={planOptions}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** E.164 Egyptian mobile → "+20 110 344 8464" style grouping for display only. */
function formatPhoneForDisplay(e164: string): string {
  const m = /^\+20(\d{3})(\d{3})(\d{4})$/.exec(e164);
  return m ? `+20 ${m[1]} ${m[2]} ${m[3]}` : e164;
}
