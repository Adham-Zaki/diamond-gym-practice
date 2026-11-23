import { siteSchema } from "./schemas";
import { parseContent } from "@/lib/content/parse";

/**
 * Business information. Only owner-confirmed facts are filled in; everything else is `null`
 * and is hidden or degraded gracefully by the UI (docs/project-register.md).
 *
 * SOURCES
 *  - phone / email: product brief ("011 03448464", Diamondgym2022@gmail.com).
 *  - branches + locations: owner handoff pack, data/branches.md.
 */
export const site = parseContent(
  siteSchema,
  {
    name: { en: "Diamond Gym", ar: "دايموند جيم" },

    /** General business phone (brief), stored as E.164. */
    phone: "+201103448464",

    /**
     * WhatsApp number used by every WhatsApp action. ASSUMED to be the same as the phone number:
     * the owner has NOT confirmed it is WhatsApp-enabled (register P-10). Change it here only.
     */
    whatsapp: "+201103448464",

    /** From the brief. Whether it should be public is pending (P-13). */
    email: "Diamondgym2022@gmail.com",

    /** PENDING (P-05): no social profiles have been supplied. */
    social: { instagram: null, facebook: null, tiktok: null, youtube: null, x: null },

    /** PENDING (P-03): no general opening hours have been supplied. */
    openingHours: null,

    /**
     * The two locations supplied by the owner, exactly as given (Plus Code, address, and the
     * Google Maps link). Do NOT edit these strings.
     */
    locations: [
      {
        id: "location-1",
        plusCode: "3QV6+J32",
        address: {
          en: "Al Agamy Al Bahri, Dekhela, Alexandria Governorate 5313302, Egypt",
          ar: null,
        },
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=3QV6%2BJ32%2C%20Al%20Agamy%20Al%20Bahri%2C%20Dekhela%2C%20Alexandria%20Governorate%205313302%2C%20Egypt",
      },
      {
        id: "location-2",
        plusCode: "3PMV+XX3",
        address: {
          en: "ADH Dheraa Al Bahri, Amreya 1, Alexandria Governorate 5252801, Egypt",
          ar: null,
        },
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=3PMV%2BXX3%2C%20ADH%20Dheraa%20Al%20Bahri%2C%20Amreya%201%2C%20Alexandria%20Governorate%205252801%2C%20Egypt",
      },
    ],

    /**
     * The two branches (names confirmed by the owner).
     *
     * PENDING (P-21): the owner supplied two locations but has NOT explicitly confirmed which
     * one belongs to which branch. The handoff lists location-1 under El Hadid Wel Solb and
     * location-2 under Benzina El Salam, but marks that pairing "NOT confirmed". Until the owner
     * confirms, `locationId` stays `null` and the site shows both locations neutrally
     * ("Location 1 / Location 2") without naming a branch.
     *
     * TO CONFIRM: set `locationId: "location-1"` on el-hadid-wel-solb and
     * `locationId: "location-2"` on benzina-el-salam (or the reverse, as the owner confirms).
     * Nothing else needs to change.
     *
     * Branch-specific phone numbers and hours: none supplied (P-22), so `null`.
     */
    branches: [
      {
        id: "el-hadid-wel-solb",
        name: { en: "El Hadid Wel Solb Branch", ar: "فرع الحديد والصلب" },
        locationId: null,
        phone: null,
        openingHours: null,
      },
      {
        id: "benzina-el-salam",
        name: { en: "Benzina El Salam Branch", ar: "فرع بنزينة السلام" },
        locationId: null,
        phone: null,
        openingHours: null,
      },
    ],
  },
  "src/content/site.ts",
);
