import type { Locale } from "@/lib/i18n/config";

/** Replaces `{name}` tokens in a dictionary template. Unknown tokens are left untouched. */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/**
 * Formats an EGP amount with Western digits in both locales (assumption A-03).
 * English: "1,200 EGP". Arabic: "1,200 جنيه".
 */
export function formatEgp(locale: Locale, amount: number): string {
  const number = new Intl.NumberFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-US", {
    maximumFractionDigits: 2,
  }).format(amount);
  return `${number} ${locale === "ar" ? "جنيه" : "EGP"}`;
}
