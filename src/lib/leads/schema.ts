import { z } from "zod";
import { normalizePhone } from "@/lib/phone";

export const LEAD_TYPES = ["join", "trial", "question"] as const;
export type LeadType = (typeof LEAD_TYPES)[number];

export const NOTES_MAX = 300;

/**
 * Validation messages are stable keys, mapped to localized text by the form
 * (dictionary `visit.form.errors`). Zod's own English text never reaches the UI.
 */
export const leadInputSchema = z.object({
  type: z.enum(LEAD_TYPES),
  name: z.string().trim().min(2, "name_required").max(60, "name_too_long"),
  /** Optional: WhatsApp already exposes the sender's number (register A-10). */
  phone: z
    .string()
    .trim()
    .optional()
    .refine((v) => v === undefined || v === "" || normalizePhone(v) !== null, "phone_invalid"),
  /** Display name of the selected program or plan. */
  interest: z.string().trim().max(80).optional(),
  preferredDate: z
    .string()
    .trim()
    .optional()
    .refine((v) => v === undefined || v === "" || /^\d{4}-\d{2}-\d{2}$/.test(v), "date_invalid"),
  notes: z.string().trim().max(NOTES_MAX, "notes_too_long").optional(),
  locale: z.enum(["en", "ar"]),
});

export type LeadInput = z.infer<typeof leadInputSchema>;
export type LeadErrorKey =
  "name_required" | "name_too_long" | "phone_invalid" | "date_invalid" | "notes_too_long";
