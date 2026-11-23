import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { DraftNote } from "@/components/ui/DraftNote";
import { WhatsAppIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  MembershipCarousel,
  type MembershipCarouselPlan,
} from "@/components/islands/MembershipCarousel";
import { pricing } from "@/content/pricing";
import { site } from "@/content/site";
import { getBranchName } from "@/lib/branches";
import { formatEgp } from "@/lib/format";
import type { Locale } from "@/lib/i18n/config";
import { getDirection } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { whatsappLink } from "@/lib/leads/links";
import { getPublicPlans, shouldShowPrice } from "@/lib/pricing";

export function Membership({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).membership;
  const branches = pricing.branches
    .map((branch) => ({ ...branch, plans: getPublicPlans(branch.plans) }))
    .filter((branch) => branch.plans.length > 0);
  const inquiry = branches.length === 0;
  const generalHref = whatsappLink(site, locale, "join");
  const hasMissingDuration = branches.some((branch) => branch.plans.some((plan) => !plan.duration));

  return (
    <section
      id="membership"
      aria-labelledby="membership-title"
      className="surface-light py-24 lg:py-40"
    >
      <Container>
        <div data-reveal className="grid gap-8 lg:grid-cols-12">
          <SectionHeading
            id="membership-title"
            index={t.index}
            tone="light"
            className="lg:col-span-7"
          >
            {t.title}
          </SectionHeading>
          <p className="self-end text-body-l text-muted-on-light lg:col-span-4 lg:col-start-9">
            {inquiry ? t.inquiryIntro : t.intro}
          </p>
        </div>

        {inquiry || hasMissingDuration ? <DraftNote locale={locale} tone="light" /> : null}

        {inquiry ? (
          <div data-reveal className="mt-16 border-y border-ink/20 py-8 lg:py-10">
            <p className="font-display text-display-m font-extrabold uppercase font-stretch-extra-condensed">
              {t.inquiryRowName}
            </p>
            <p className="mt-2 text-body text-muted-on-light">{t.inquiryRowDuration}</p>
            <p className="mt-5 text-body font-semibold">{t.askPrice}</p>
            {generalHref ? (
              <ButtonLink
                href={generalHref}
                external
                variant="outline-light"
                track="whatsapp_click"
                trackSection="membership-inquiry"
                icon={<WhatsAppIcon className="size-5" />}
                className="mt-5 w-full sm:w-auto"
              >
                {t.askCta}
              </ButtonLink>
            ) : null}
          </div>
        ) : (
          <div dir="ltr" className="mt-14 grid grid-cols-1 gap-12 lg:mt-20 lg:gap-16">
            {branches.map((branch) => {
              const branchName = getBranchName(site, branch.branchId, locale);
              const headingId = "membership-" + branch.branchId;
              const plans: MembershipCarouselPlan[] = branch.plans.map((plan) => {
                const name = plan.name[locale] || plan.name.en;
                const showPrice = shouldShowPrice(pricing.pricePolicy, plan);

                return {
                  id: plan.id,
                  name,
                  duration: plan.duration ? plan.duration[locale] || plan.duration.en : null,
                  description: plan.description
                    ? plan.description[locale] || plan.description.en
                    : null,
                  benefits: plan.benefits.map((benefit) => benefit[locale] || benefit.en),
                  priceIsAmount: showPrice && plan.price !== null,
                  price:
                    showPrice && plan.price !== null ? formatEgp(locale, plan.price) : t.askPrice,
                  originalPrice:
                    showPrice && plan.originalPrice ? formatEgp(locale, plan.originalPrice) : null,
                  featured: plan.featured,
                  href: whatsappLink(site, locale, { plan: name, branch: branchName }),
                  ctaLabel: plan.ctaLabel
                    ? plan.ctaLabel[locale] || plan.ctaLabel.en
                    : showPrice
                      ? t.joinCta
                      : t.askCta,
                };
              });

              return (
                <MembershipCarousel
                  key={branch.branchId}
                  branchName={branchName}
                  headingId={headingId}
                  direction={getDirection(locale)}
                  plans={plans}
                  labels={{
                    previousPlan: t.previousPlan,
                    nextPlan: t.nextPlan,
                    planPosition: t.planPosition,
                    plans: t.plans,
                    featured: t.featured,
                    benefitsToggle: t.benefitsToggle,
                    wasPrice: t.wasPrice,
                  }}
                />
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
}
