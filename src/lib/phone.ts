const ARABIC_INDIC = "٠١٢٣٤٥٦٧٨٩";
const EXT_ARABIC_INDIC = "۰۱۲۳۴۵۶۷۸۹";

function toWesternDigits(input: string): string {
  return input
    .replace(/[٠-٩]/g, (d) => String(ARABIC_INDIC.indexOf(d)))
    .replace(/[۰-۹]/g, (d) => String(EXT_ARABIC_INDIC.indexOf(d)));
}

/**
 * Normalizes a phone number typed by a visitor to E.164, or returns `null` if it is not a
 * plausible number. Egyptian formats are accepted in local (`011…`, `03…`) and international
 * (`+20…`, `0020…`, `20…`) form, including Arabic-Indic digits. Other countries are accepted
 * only in explicit `+<country code>` form.
 */
export function normalizePhone(input: string): string | null {
  const cleaned = toWesternDigits(input).replace(/[\s\-().]/g, "");
  if (cleaned === "") return null;

  let digits: string;
  let explicitInternational = false;
  if (cleaned.startsWith("+")) {
    digits = cleaned.slice(1);
    explicitInternational = true;
  } else if (cleaned.startsWith("00")) {
    digits = cleaned.slice(2);
    explicitInternational = true;
  } else {
    digits = cleaned;
  }
  if (!/^\d+$/.test(digits)) return null;

  // Egyptian international form: 20 + national number (no leading 0).
  if (
    explicitInternational ||
    (digits.startsWith("20") && digits.length >= 11 && digits.length <= 12)
  ) {
    if (digits.startsWith("20")) {
      const national = digits.slice(2);
      return isEgyptianNational(national) ? `+20${national}` : null;
    }
    return /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : null;
  }

  // Egyptian local form: leading 0 + national number.
  if (digits.startsWith("0")) {
    const national = digits.slice(1);
    return isEgyptianNational(national) ? `+20${national}` : null;
  }
  return null;
}

/** Mobile: 10 digits starting 10/11/12/15. Landline: 8–9 digits starting with an area code 2–9. */
function isEgyptianNational(national: string): boolean {
  if (/^1[0125]\d{8}$/.test(national)) return true;
  return /^[2-9]\d{7,8}$/.test(national);
}

/** Digits only (no `+`), as required by wa.me links. */
export function toWhatsAppNumber(e164: string): string | null {
  return /^\+[1-9]\d{7,14}$/.test(e164) ? e164.slice(1) : null;
}
