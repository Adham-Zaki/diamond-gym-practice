"use client";

import { useId, useState, type FormEvent } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowIcon, WhatsAppIcon } from "@/components/ui/icons";
import { trackEvent } from "@/lib/analytics";
import { fmt } from "@/lib/format";
import { createWhatsAppChannel } from "@/lib/leads/channel";
import {
  LEAD_TYPES,
  NOTES_MAX,
  leadInputSchema,
  type LeadErrorKey,
  type LeadType,
} from "@/lib/leads/schema";
import { cx } from "@/lib/utils";
import type { Dictionary } from "@/content/dictionaries/types";

interface LeadFormProps {
  locale: "en" | "ar";
  whatsappNumber: string | null;
  labels: Dictionary["visit"]["form"];
  programOptions: string[];
  planOptions: string[];
}

type FieldName = "name" | "phone" | "date" | "notes";
const FIELD_FOR_ERROR: Record<LeadErrorKey, FieldName> = {
  name_required: "name",
  name_too_long: "name",
  phone_invalid: "phone",
  date_invalid: "date",
  notes_too_long: "notes",
};
const FIELD_ORDER: FieldName[] = ["name", "phone", "date", "notes"];

const inputClass =
  "block min-h-14 w-full border-[1.5px] bg-transparent px-4 py-3 text-body text-ink rounded-field placeholder:text-muted-on-light";

/**
 * Free-trial / join / question form. It validates client-side and hands the lead to WhatsApp via
 * the LeadChannel seam (ADR-0001, ADR-0009). Nothing is stored or sent to any server.
 */
export function LeadForm({
  locale,
  whatsappNumber,
  labels,
  programOptions,
  planOptions,
}: LeadFormProps) {
  const uid = useId();
  const [type, setType] = useState<LeadType>("join");
  const [name, setName] = useState("");
  const [interest, setInterest] = useState("");
  const [date, setDate] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Partial<Record<FieldName, LeadErrorKey>>>({});
  const [result, setResult] = useState<{ url: string } | null>(null);
  const [started, setStarted] = useState(false);

  const id = (suffix: string) => `${uid}-${suffix}`;
  const typeLabel: Record<LeadType, string> = {
    join: labels.typeJoin,
    trial: labels.typeTrial,
    question: labels.typeQuestion,
  };

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = leadInputSchema.safeParse({
      type,
      name,
      phone: phone || undefined,
      interest: interest || undefined,
      preferredDate: date || undefined,
      notes: notes || undefined,
      locale,
    });

    if (!parsed.success) {
      const next: Partial<Record<FieldName, LeadErrorKey>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.message as LeadErrorKey;
        const field = FIELD_FOR_ERROR[key];
        if (field && !next[field]) next[field] = key;
      }
      setErrors(next);
      const first = FIELD_ORDER.find((f) => next[f]);
      if (first) document.getElementById(id(first))?.focus();
      return;
    }

    setErrors({});
    const outcome = createWhatsAppChannel(whatsappNumber).submit(parsed.data);
    if (!outcome.ok) return;
    trackEvent("form_submit_whatsapp", { type, locale });
    window.open(outcome.url, "_blank", "noopener");
    setResult({ url: outcome.url });
  }

  if (result) {
    return (
      <div role="status" className="border-[1.5px] border-ink p-8">
        <p className="font-display text-display-m font-extrabold uppercase font-stretch-extra-condensed">
          {labels.successTitle}
        </p>
        <p className="mt-4 max-w-prose text-body-l">{labels.successBody}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink
            href={result.url}
            external
            icon={<WhatsAppIcon className="size-5" />}
            track="whatsapp_click"
            trackSection="form-success"
          >
            {labels.openWhatsapp}
          </ButtonLink>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="min-h-12 text-label font-semibold uppercase underline decoration-red decoration-2 underline-offset-8"
          >
            {labels.sendAnother}
          </button>
        </div>
      </div>
    );
  }

  const fieldError = (field: FieldName) => (errors[field] ? labels.errors[errors[field]] : null);

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onFocusCapture={() => {
        if (!started) {
          setStarted(true);
          trackEvent("form_start", { locale });
        }
      }}
      className="flex flex-col gap-7"
    >
      <fieldset>
        <legend className="mb-3 text-label font-semibold uppercase">{labels.typeLegend}</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {LEAD_TYPES.map((t) => (
            <div key={t}>
              <input
                type="radio"
                name={id("type")}
                id={id(`type-${t}`)}
                value={t}
                checked={type === t}
                onChange={() => setType(t)}
                className="peer sr-only"
              />
              <label
                htmlFor={id(`type-${t}`)}
                className="flex min-h-14 cursor-pointer items-center justify-center border-[1.5px] border-ink px-3 text-center text-label font-semibold uppercase transition-colors peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink"
              >
                {typeLabel[t]}
              </label>
            </div>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={id("name")} className="mb-2 block text-label font-semibold uppercase">
          {labels.name}
        </label>
        <input
          id={id("name")}
          name="name"
          type="text"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? id("name-error") : undefined}
          className={cx(inputClass, errors.name ? "border-red-deep" : "border-ink")}
        />
        {fieldError("name") ? (
          <FieldError id={id("name-error")} message={fieldError("name")!} />
        ) : null}
      </div>

      <div>
        <label htmlFor={id("interest")} className="mb-2 block text-label font-semibold uppercase">
          {labels.interest}
        </label>
        <select
          id={id("interest")}
          name="interest"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
          className={cx(inputClass, "border-ink")}
        >
          <option value="">{labels.interestNone}</option>
          {programOptions.length > 0 ? (
            <optgroup label={labels.interestPrograms}>
              {programOptions.map((o) => (
                <option key={`p-${o}`} value={o}>
                  {o}
                </option>
              ))}
            </optgroup>
          ) : null}
          {planOptions.length > 0 ? (
            <optgroup label={labels.interestPlans}>
              {planOptions.map((o) => (
                <option key={`m-${o}`} value={o}>
                  {o}
                </option>
              ))}
            </optgroup>
          ) : null}
        </select>
      </div>

      <div className="grid gap-7 md:grid-cols-2">
        <div>
          <label htmlFor={id("date")} className="mb-2 block text-label font-semibold uppercase">
            {labels.date}{" "}
            <span className="font-normal text-muted-on-light normal-case">{labels.optional}</span>
          </label>
          <input
            id={id("date")}
            name="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={errors.date ? true : undefined}
            aria-describedby={errors.date ? id("date-error") : undefined}
            className={cx(inputClass, errors.date ? "border-red-deep" : "border-ink")}
          />
          {fieldError("date") ? (
            <FieldError id={id("date-error")} message={fieldError("date")!} />
          ) : null}
        </div>
        <div>
          <label htmlFor={id("phone")} className="mb-2 block text-label font-semibold uppercase">
            {labels.phone}{" "}
            <span className="font-normal text-muted-on-light normal-case">{labels.optional}</span>
          </label>
          <input
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={cx(id("phone-hint"), errors.phone && id("phone-error"))}
            className={cx(
              inputClass,
              "text-start",
              errors.phone ? "border-red-deep" : "border-ink",
            )}
          />
          <p id={id("phone-hint")} className="mt-2 text-caption text-muted-on-light">
            {labels.phoneHint}
          </p>
          {fieldError("phone") ? (
            <FieldError id={id("phone-error")} message={fieldError("phone")!} />
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor={id("notes")} className="mb-2 block text-label font-semibold uppercase">
          {labels.notes}{" "}
          <span className="font-normal text-muted-on-light normal-case">{labels.optional}</span>
        </label>
        <textarea
          id={id("notes")}
          name="notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          aria-invalid={errors.notes ? true : undefined}
          aria-describedby={cx(id("notes-count"), errors.notes && id("notes-error"))}
          className={cx(inputClass, "resize-y", errors.notes ? "border-red-deep" : "border-ink")}
        />
        <p id={id("notes-count")} className="mt-2 text-caption text-muted-on-light" dir="ltr">
          {fmt(labels.notesCounter, { count: notes.length, max: NOTES_MAX })}
        </p>
        {fieldError("notes") ? (
          <FieldError id={id("notes-error")} message={fieldError("notes")!} />
        ) : null}
      </div>

      <div>
        <button
          type="submit"
          disabled={!whatsappNumber}
          className="inline-flex min-h-14 w-full items-center justify-center gap-3 bg-red px-7 text-label font-semibold text-paper uppercase transition-colors hover:bg-red-deep disabled:cursor-not-allowed disabled:bg-muted-on-light sm:w-auto"
        >
          <WhatsAppIcon className="size-5" />
          {labels.submit}
          <ArrowIcon className="size-5 rtl:-scale-x-100" />
        </button>
        <p className="mt-3 text-caption text-muted-on-light">
          {whatsappNumber ? labels.hint : labels.numberMissing}
        </p>
      </div>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="mt-2 flex items-start gap-2 text-caption font-semibold text-red-deep">
      <span
        aria-hidden="true"
        className="mt-0.5 inline-block size-4 shrink-0 bg-red-deep text-center text-[0.7rem] leading-4 text-paper"
      >
        !
      </span>
      {message}
    </p>
  );
}
