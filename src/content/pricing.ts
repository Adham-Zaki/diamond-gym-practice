import { pricingSchema } from "./schemas";
import { parseContent } from "@/lib/content/parse";

/**
 * Membership prices, kept SEPARATE per branch. Source: owner handoff pack,
 * data/membership-pricing.md. All amounts are EGP and are preserved exactly; nothing here is
 * invented (no discounts, fees, taxes, payment or cancellation terms).
 *
 * PENDING:
 *  - El Hadid Wel Solb: the billing period of the 550 / 650 prices was NOT provided (P-23). They
 *    have no `duration` and must not be described as monthly, per session, etc.
 *  - Benzina El Salam "One session": the session type is not specified (P-24); it is shown as
 *    "One session" only (not a day pass, not a trial).
 *  - The English names of the two El Hadid options (Hadid, Hadid + Cardio) are a plain
 *    transliteration of the supplied Arabic names (حديد، حديد + كارديو), not a translation; the
 *    owner should confirm the English wording (P-27).
 */
export const pricing = parseContent(
  pricingSchema,
  {
    pricePolicy: "public",
    branches: [
      {
        branchId: "el-hadid-wel-solb",
        plans: [
          {
            id: "hadid",
            name: { en: "Hadid", ar: "حديد" },
            price: 550,
            order: 1,
          },
          {
            id: "hadid-cardio",
            name: { en: "Hadid + Cardio", ar: "حديد + كارديو" },
            price: 650,
            order: 2,
            featured: true,
          },
        ],
      },
      {
        branchId: "benzina-el-salam",
        plans: [
          {
            id: "one-session",
            name: { en: "One session", ar: "جلسة واحدة" },
            duration: { en: "One session", ar: "جلسة واحدة" },
            price: 300,
            order: 1,
          },
          {
            id: "one-month",
            name: { en: "One month", ar: "شهر واحد" },
            duration: { en: "1 month", ar: "شهر واحد" },
            price: 1000,
            benefits: [{ en: "Freeze: 1 week", ar: "التجميد: أسبوع واحد" }],
            order: 2,
          },
          {
            id: "three-months",
            name: { en: "3 months", ar: "3 أشهر" },
            duration: { en: "3 months", ar: "3 أشهر" },
            price: 2500,
            benefits: [
              { en: "Freeze: 2 weeks", ar: "التجميد: أسبوعان" },
              { en: "Invitations: 2", ar: "الدعوات: 2" },
            ],
            order: 3,
            featured: true,
          },
          {
            id: "six-months",
            name: { en: "6 months", ar: "6 أشهر" },
            duration: { en: "6 months", ar: "6 أشهر" },
            price: 4500,
            benefits: [
              { en: "Freeze: 3 weeks", ar: "التجميد: 3 أسابيع" },
              { en: "Invitations: 3", ar: "الدعوات: 3" },
              { en: "Private sessions: 2", ar: "الجلسات الخاصة: 2" },
            ],
            order: 4,
          },
          {
            id: "twelve-months",
            name: { en: "12 months", ar: "12 شهراً" },
            duration: { en: "12 months", ar: "12 شهراً" },
            price: 7800,
            benefits: [
              { en: "Freeze: 6 weeks", ar: "التجميد: 6 أسابيع" },
              { en: "Invitations: 6", ar: "الدعوات: 6" },
              { en: "Private sessions: 4", ar: "الجلسات الخاصة: 4" },
            ],
            order: 5,
          },
        ],
      },
    ],
  },
  "src/content/pricing.ts",
);
