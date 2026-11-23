import type { LeadInput } from "./schema";
import { buildLeadMessage } from "./messages";
import { buildWhatsAppUrl } from "./whatsapp";

export type LeadResult =
  { ok: true; url: string } | { ok: false; reason: "no_number" | "invalid_number" };

/**
 * The single seam between the UI and lead delivery (ADR-0001). V1 hands the lead to WhatsApp;
 * a future backend adds another implementation without touching UI components.
 */
export interface LeadChannel {
  submit(lead: LeadInput): LeadResult;
}

export function createWhatsAppChannel(whatsappNumber: string | null): LeadChannel {
  return {
    submit(lead) {
      if (!whatsappNumber) return { ok: false, reason: "no_number" };
      const url = buildWhatsAppUrl(whatsappNumber, buildLeadMessage(lead));
      return url ? { ok: true, url } : { ok: false, reason: "invalid_number" };
    },
  };
}
