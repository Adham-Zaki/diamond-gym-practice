import { z } from "zod";

/**
 * Zod schemas for every content file (docs/technical-architecture.md §6).
 * Content files themselves are added in later batches; unknown business facts are
 * `null`/empty, never invented (docs/project-register.md).
 */

// ---------- Primitives ----------

/** kebab-case identifier; photo ids must equal the master filename stem. */
export const idSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "must be kebab-case");

/**
 * Localized text. `ar` may be an empty string while Arabic copy is pending native review;
 * the launch check (a later batch) fails the release if any `ar` is still empty.
 */
export const localizedTextSchema = z.object({
  en: z.string().min(1, "English text is required"),
  ar: z.string(),
});
export type LocalizedText = z.infer<typeof localizedTextSchema>;

export const e164Schema = z
  .string()
  .regex(/^\+[1-9]\d{7,14}$/, "must be E.164, e.g. +201234567890");

const httpsUrlSchema = z.url().refine((u) => u.startsWith("https://"), "must be an https:// URL");

const timeSchema = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "must be HH:MM (24h)");

function findDuplicates(ids: string[]): string[] {
  const seen = new Set<string>();
  const dupes = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) dupes.add(id);
    seen.add(id);
  }
  return [...dupes];
}

// ---------- Site / business information ----------

export const weekdaySchema = z.enum(["mon", "tue", "wed", "thu", "fri", "sat", "sun"]);

export const openingHoursEntrySchema = z.object({
  days: z.array(weekdaySchema).min(1),
  opens: timeSchema,
  /** A closing time earlier than the opening time means "after midnight". */
  closes: timeSchema,
  note: localizedTextSchema.optional(),
});

const MAPS_URL_RE =
  /^https:\/\/(www\.google\.com\/maps[/?]|maps\.google\.com\/|maps\.app\.goo\.gl\/|goo\.gl\/maps\/)/;
const googleMapsUrlSchema = z
  .url()
  .refine((u) => MAPS_URL_RE.test(u), "must be a Google Maps https:// URL");

/** Open Location Code ("Plus Code"), e.g. 3QV6+J32. */
const plusCodeSchema = z
  .string()
  .regex(
    /^[23456789CFGHJMPQRVWX]{4,8}\+[23456789CFGHJMPQRVWX]{2,3}$/,
    "must be a Plus Code, e.g. 3QV6+J32",
  );

/**
 * A physical location supplied by the owner. Which branch it belongs to is a separate,
 * explicit step (`branch.locationId`) so an unconfirmed pairing can never be shown as fact.
 */
export const locationSchema = z.object({
  id: idSchema,
  plusCode: plusCodeSchema,
  address: z.object({ en: z.string().min(1), ar: z.string().min(1).nullable() }),
  mapsUrl: googleMapsUrlSchema,
});
export type Location = z.infer<typeof locationSchema>;

export const branchSchema = z.object({
  id: idSchema,
  name: localizedTextSchema,
  /**
   * Id of the location that belongs to this branch. `null` = the owner has NOT confirmed which
   * supplied location this branch is (register P-21); the UI then shows neutral locations.
   */
  locationId: idSchema.nullable(),
  /** Branch-specific phone; `null` = none supplied. */
  phone: e164Schema.nullable(),
  /** Branch-specific hours; `null` = none supplied. */
  openingHours: z.array(openingHoursEntrySchema).min(1).nullable(),
});
export type Branch = z.infer<typeof branchSchema>;

export const siteSchema = z
  .object({
    name: localizedTextSchema,
    /** General business phone/WhatsApp/email (not branch-specific). */
    phone: e164Schema.nullable(),
    whatsapp: e164Schema.nullable(),
    email: z.email().nullable(),
    social: z.object({
      instagram: httpsUrlSchema.nullable(),
      facebook: httpsUrlSchema.nullable(),
      tiktok: httpsUrlSchema.nullable(),
      youtube: httpsUrlSchema.nullable(),
      x: httpsUrlSchema.nullable(),
    }),
    /** General hours; `null` means not confirmed. Branch hours live on each branch. */
    openingHours: z.array(openingHoursEntrySchema).min(1).nullable(),
    locations: z.array(locationSchema),
    branches: z.array(branchSchema),
  })
  .superRefine((site, ctx) => {
    const locationIds = site.locations.map((l) => l.id);
    for (const id of findDuplicates(locationIds)) {
      ctx.addIssue({
        code: "custom",
        path: ["locations"],
        message: `duplicate location id "${id}"`,
      });
    }
    for (const id of findDuplicates(site.branches.map((b) => b.id))) {
      ctx.addIssue({ code: "custom", path: ["branches"], message: `duplicate branch id "${id}"` });
    }
    const used = site.branches.flatMap((b) => (b.locationId ? [b.locationId] : []));
    for (const id of used) {
      if (!locationIds.includes(id)) {
        ctx.addIssue({
          code: "custom",
          path: ["branches"],
          message: `locationId "${id}" does not exist`,
        });
      }
    }
    for (const id of findDuplicates(used)) {
      ctx.addIssue({
        code: "custom",
        path: ["branches"],
        message: `location "${id}" assigned to two branches`,
      });
    }
  });
export type Site = z.infer<typeof siteSchema>;

// ---------- Photography ----------

export const focalPointSchema = z.object({
  x: z.number().min(0).max(1),
  y: z.number().min(0).max(1),
});
export type FocalPoint = z.infer<typeof focalPointSchema>;

export const photoSchema = z.object({
  id: idSchema,
  /** Folder under assets/photos/. Names are provisional until the photos are reviewed (P-08). */
  collection: idSchema,
  alt: localizedTextSchema,
  caption: localizedTextSchema.optional(),
  focal: focalPointSchema.default({ x: 0.5, y: 0.5 }),
  mobileFocal: focalPointSchema.optional(),
  /** Extra generated crops; `mobile-4x5` powers art-directed mobile images. */
  crops: z.array(z.enum(["mobile-4x5"])).default([]),
  gallery: z.boolean().default(false),
  featured: z.boolean().default(false),
  order: z.number().int().optional(),
});
export type Photo = z.infer<typeof photoSchema>;

export const photoRegistrySchema = z.array(photoSchema).superRefine((photos, ctx) => {
  for (const id of findDuplicates(photos.map((p) => p.id))) {
    ctx.addIssue({ code: "custom", message: `duplicate photo id "${id}"` });
  }
});

// ---------- Hero ----------

export const heroSlotSchema = z.object({
  role: z.enum(["main", "secondary", "detail"]),
  photoId: idSchema,
  /** Use the art-directed 4:5 mobile crop for this slot (the photo must declare `mobile-4x5`). */
  mobileCrop: z.boolean().default(false),
});

export const heroSchema = z
  .object({ slots: z.array(heroSlotSchema).min(1).max(4) })
  .superRefine(({ slots }, ctx) => {
    const count = (role: string) => slots.filter((s) => s.role === role).length;
    if (count("main") !== 1) {
      ctx.addIssue({
        code: "custom",
        path: ["slots"],
        message: 'exactly one slot must have role "main"',
      });
    }
    if (count("secondary") > 2) {
      ctx.addIssue({ code: "custom", path: ["slots"], message: 'at most two "secondary" slots' });
    }
    if (count("detail") > 1) {
      ctx.addIssue({ code: "custom", path: ["slots"], message: 'at most one "detail" slot' });
    }
  });
export type Hero = z.infer<typeof heroSchema>;

// ---------- Programs ----------

export const programSchema = z.object({
  id: idSchema,
  name: localizedTextSchema,
  /** Optional: omitted until the owner supplies a verified description. */
  summary: localizedTextSchema.optional(),
  photoId: idSchema,
  order: z.number().int().default(0),
  active: z.boolean().default(true),
  cta: z.object({ label: localizedTextSchema }).optional(),
});
export type Program = z.infer<typeof programSchema>;

export const programsSchema = z.array(programSchema).superRefine((programs, ctx) => {
  for (const id of findDuplicates(programs.map((p) => p.id))) {
    ctx.addIssue({ code: "custom", message: `duplicate program id "${id}"` });
  }
});

// ---------- Pricing ----------

export const membershipPlanSchema = z
  .object({
    id: idSchema,
    name: localizedTextSchema,
    /** Optional: omitted when the owner has not supplied a billing period (never assume one). */
    duration: localizedTextSchema.optional(),
    /** `null` renders an inquiry CTA instead of a number. Prices are never invented. */
    price: z.number().positive().nullable(),
    originalPrice: z.number().positive().optional(),
    description: localizedTextSchema.optional(),
    benefits: z.array(localizedTextSchema).default([]),
    featured: z.boolean().default(false),
    active: z.boolean().default(true),
    order: z.number().int().default(0),
    ctaLabel: localizedTextSchema.optional(),
  })
  .superRefine((plan, ctx) => {
    if (plan.originalPrice !== undefined) {
      if (plan.price === null) {
        ctx.addIssue({ code: "custom", path: ["originalPrice"], message: "requires a price" });
      } else if (plan.originalPrice <= plan.price) {
        ctx.addIssue({
          code: "custom",
          path: ["originalPrice"],
          message: "must be greater than price",
        });
      }
    }
  });
export type MembershipPlan = z.infer<typeof membershipPlanSchema>;

export const branchPricingSchema = z
  .object({
    /** Must match a branch id in site.ts. */
    branchId: idSchema,
    plans: z.array(membershipPlanSchema),
  })
  .superRefine((branch, ctx) => {
    for (const id of findDuplicates(branch.plans.map((p) => p.id))) {
      ctx.addIssue({ code: "custom", path: ["plans"], message: `duplicate plan id "${id}"` });
    }
    if (branch.plans.filter((p) => p.active && p.featured).length > 1) {
      ctx.addIssue({
        code: "custom",
        path: ["plans"],
        message: "at most one active plan per branch may be featured",
      });
    }
  });
export type BranchPricing = z.infer<typeof branchPricingSchema>;

export const pricingSchema = z
  .object({
    /** `null` = undecided (P-01). `public` requires a price on every active plan. */
    pricePolicy: z.enum(["public", "inquiry-only"]).nullable(),
    /** Each branch has its own, separate price list. */
    branches: z.array(branchPricingSchema),
  })
  .superRefine((pricing, ctx) => {
    for (const id of findDuplicates(pricing.branches.map((b) => b.branchId))) {
      ctx.addIssue({ code: "custom", path: ["branches"], message: `duplicate branchId "${id}"` });
    }
    if (pricing.pricePolicy === "public") {
      for (const branch of pricing.branches) {
        for (const plan of branch.plans.filter((p) => p.active)) {
          if (plan.price === null) {
            ctx.addIssue({
              code: "custom",
              path: ["branches", branch.branchId, plan.id, "price"],
              message: 'active plans need a price when pricePolicy is "public"',
            });
          }
        }
      }
    }
  });
export type Pricing = z.infer<typeof pricingSchema>;

// ---------- Gallery ----------

export const galleryConfigSchema = z.object({
  collections: z.array(
    z.object({
      id: idSchema,
      name: localizedTextSchema,
      order: z.number().int().default(0),
    }),
  ),
  initialBatchSize: z.number().int().min(4).max(48).default(12),
  /**
   * Number of designed placeholder tiles shown in non-production builds while no gallery photos
   * exist. Ignored once real photos are registered; production never shows placeholders.
   */
  placeholderSlots: z.number().int().min(0).max(24).default(0),
});
export type GalleryConfig = z.infer<typeof galleryConfigSchema>;
