import type { Locale } from "@/lib/i18n/config";
import type { Site } from "@/content/schemas";
import { buildQuickMessage } from "./messages";
import { buildWhatsAppUrl } from "./whatsapp";
import type { LeadType } from "./schema";

type QuickKind = LeadType | { plan: string; branch?: string } | { program: string };

/** WhatsApp link for a direct CTA, or `null` when no WhatsApp number is configured. */
export function whatsappLink(site: Site, locale: Locale, kind: QuickKind): string | null {
  if (!site.whatsapp) return null;
  return buildWhatsAppUrl(site.whatsapp, buildQuickMessage(locale, kind));
}

export function telLink(site: Site): string | null {
  return site.phone ? `tel:${site.phone}` : null;
}

export function mailLink(site: Site): string | null {
  return site.email ? `mailto:${site.email}` : null;
}
