import { toWhatsAppNumber } from "@/lib/phone";

export const MESSAGE_MAX_LENGTH = 900;

/** Unicode control characters and bidi override/isolate characters (text-spoofing defence). */
const UNSAFE_CHARS =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069\u200E\u200F]/g;

/** Strips unsafe characters, normalizes newlines, collapses runs of spaces, trims. */
export function sanitizeText(input: string): string {
  return input
    .replace(/\r\n?/g, "\n")
    .replace(UNSAFE_CHARS, "")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Builds `https://wa.me/<digits>?text=<encoded>`. Returns `null` when the number is not valid
 * E.164. The text is sanitized and capped at MESSAGE_MAX_LENGTH characters. Pure and deterministic.
 */
export function buildWhatsAppUrl(e164Number: string, text: string): string | null {
  const digits = toWhatsAppNumber(e164Number);
  if (!digits) return null;
  let message = sanitizeText(text);
  if (message.length > MESSAGE_MAX_LENGTH) message = message.slice(0, MESSAGE_MAX_LENGTH).trimEnd();
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${query}`;
}
