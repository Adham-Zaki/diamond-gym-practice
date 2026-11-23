import { MapEmbed } from "@/components/islands/MapEmbed";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PhoneIcon, PinIcon } from "@/components/ui/icons";
import type { BranchCardData } from "@/lib/branches";
import { fmt } from "@/lib/format";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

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
 * One branch (or one neutral, unassigned location). The address and the pin are one link that
 * opens THIS card's exact Google Maps location; each card carries only its own data so the two
 * branches can never be confused.
 */
export function BranchCard({ card, locale }: { card: BranchCardData; locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.visit;
  const title = card.name ?? fmt(t.locationNumber, { n: card.number });
  const headingId = `branch-${card.id}`;

  return (
    <article
      aria-labelledby={headingId}
      data-branch-card={card.id}
      className="border border-ink-3 p-6"
    >
      <h3
        id={headingId}
        className="font-display text-display-m font-extrabold uppercase font-stretch-extra-condensed"
      >
        {title}
      </h3>

      <a
        href={card.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={fmt(t.openMapsFor, { name: title })}
        data-track="directions_click"
        data-track-section={`address-${card.id}`}
        className="group mt-5 flex items-start gap-3 text-body-l"
      >
        <PinIcon className="mt-1 size-5 shrink-0 text-red-on-dark" />
        <span
          dir={card.addressIsFallback ? "ltr" : undefined}
          className="underline decoration-red decoration-2 underline-offset-8 group-hover:text-red-on-dark"
        >
          {card.address}
        </span>
      </a>

      <p className="mt-3 text-caption text-muted-on-dark">
        {t.plusCode}: <span dir="ltr">{card.plusCode}</span>
      </p>

      {card.phone ? (
        <p className="mt-4 flex items-center gap-3 text-body-l">
          <PhoneIcon className="size-5 text-red-on-dark" />
          <a href={`tel:${card.phone}`} dir="ltr" className="hover:text-red-on-dark">
            {card.phone}
          </a>
        </p>
      ) : null}

      {card.hours ? (
        <div className="mt-4 space-y-1 text-body">
          <p className="text-label font-semibold text-muted-on-dark uppercase">{t.hoursLabel}</p>
          {card.hours.map((h) => (
            <p key={h.days.join("-")}>
              {h.days.map((d) => DAY_LABELS[locale][d]).join(" · ")} —{" "}
              <span dir="ltr">
                {h.opens}–{h.closes}
              </span>
            </p>
          ))}
        </div>
      ) : null}

      <div className="mt-6">
        <ButtonLink
          href={card.mapsUrl}
          external
          variant="outline-dark"
          track="directions_click"
          trackSection={`button-${card.id}`}
          newTabLabel={dict.a11y.opensInNewTab}
          icon={<PinIcon className="size-5" />}
          className="w-full sm:w-auto"
        >
          {t.openMaps}
        </ButtonLink>
      </div>

      {card.embedUrl ? (
        <MapEmbed
          src={card.embedUrl}
          title={fmt(t.mapFrameTitle, { name: title })}
          labels={{ show: t.showMap, hide: t.hideMap, note: t.mapLoadNote }}
        />
      ) : null}
    </article>
  );
}
