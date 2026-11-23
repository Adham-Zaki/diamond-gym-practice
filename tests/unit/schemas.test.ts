import { describe, expect, it } from "vitest";
import { ContentValidationError, parseContent } from "@/lib/content/parse";
import {
  galleryConfigSchema,
  heroSchema,
  idSchema,
  localizedTextSchema,
  photoRegistrySchema,
  pricingSchema,
  programsSchema,
  siteSchema,
} from "@/content/schemas";

const text = (en: string, ar = "") => ({ en, ar });

describe("primitives", () => {
  it("validates kebab-case ids", () => {
    expect(idSchema.safeParse("free-weights-01").success).toBe(true);
    expect(idSchema.safeParse("Free_Weights").success).toBe(false);
    expect(idSchema.safeParse("-bad").success).toBe(false);
  });

  it("requires English text but allows pending Arabic", () => {
    expect(localizedTextSchema.safeParse({ en: "x", ar: "" }).success).toBe(true);
    expect(localizedTextSchema.safeParse({ en: "", ar: "x" }).success).toBe(false);
  });
});

describe("siteSchema", () => {
  const pending = {
    name: text("Diamond Gym", "دايموند جيم"),
    phone: null,
    whatsapp: null,
    email: null,
    social: { instagram: null, facebook: null, tiktok: null, youtube: null, x: null },
    openingHours: null,
    locations: [],
    branches: [],
  };

  it("accepts a fully pending site (unknown facts are null)", () => {
    expect(siteSchema.safeParse(pending).success).toBe(true);
  });

  it("validates E.164 numbers, https URLs and hours", () => {
    expect(siteSchema.safeParse({ ...pending, phone: "+201103448464" }).success).toBe(true);
    expect(siteSchema.safeParse({ ...pending, phone: "01103448464" }).success).toBe(false);
    expect(siteSchema.safeParse({ ...pending, email: "not-an-email" }).success).toBe(false);
    expect(
      siteSchema.safeParse({
        ...pending,
        openingHours: [{ days: ["mon"], opens: "06:00", closes: "23:00" }],
      }).success,
    ).toBe(true);
    expect(
      siteSchema.safeParse({
        ...pending,
        openingHours: [{ days: ["mon"], opens: "6am", closes: "23:00" }],
      }).success,
    ).toBe(false);
  });
});

describe("photoRegistrySchema", () => {
  const photo = { id: "interior-01", collection: "interior", alt: text("Interior") };

  it("applies defaults", () => {
    const [p] = parseContent(photoRegistrySchema, [photo], "photos.ts");
    expect(p).toMatchObject({
      focal: { x: 0.5, y: 0.5 },
      crops: [],
      gallery: false,
      featured: false,
    });
  });

  it("rejects duplicate ids and out-of-range focal points", () => {
    expect(photoRegistrySchema.safeParse([photo, photo]).success).toBe(false);
    expect(photoRegistrySchema.safeParse([{ ...photo, focal: { x: 1.2, y: 0 } }]).success).toBe(
      false,
    );
  });
});

describe("heroSchema", () => {
  it("requires exactly one main slot", () => {
    expect(heroSchema.safeParse({ slots: [{ role: "main", photoId: "a" }] }).success).toBe(true);
    expect(heroSchema.safeParse({ slots: [{ role: "secondary", photoId: "a" }] }).success).toBe(
      false,
    );
    expect(
      heroSchema.safeParse({
        slots: [
          { role: "main", photoId: "a" },
          { role: "main", photoId: "b" },
        ],
      }).success,
    ).toBe(false);
  });

  it("limits secondary and detail slots", () => {
    const slot = (role: string, photoId: string) => ({ role, photoId });
    expect(
      heroSchema.safeParse({
        slots: [
          slot("main", "a"),
          slot("secondary", "b"),
          slot("secondary", "c"),
          slot("secondary", "d"),
        ],
      }).success,
    ).toBe(false);
    expect(
      heroSchema.safeParse({ slots: [slot("main", "a"), slot("detail", "b"), slot("detail", "c")] })
        .success,
    ).toBe(false);
  });
});

describe("programsSchema", () => {
  const program = {
    id: "strength",
    name: text("Strength"),
    summary: text("Summary"),
    photoId: "strength-01",
  };

  it("accepts a variable number of programs, including none", () => {
    expect(programsSchema.safeParse([]).success).toBe(true);
    expect(programsSchema.safeParse([program, { ...program, id: "fitness" }]).success).toBe(true);
  });

  it("rejects duplicate ids", () => {
    expect(programsSchema.safeParse([program, program]).success).toBe(false);
  });
});

describe("pricingSchema", () => {
  const plan = (over: Record<string, unknown> = {}) => ({
    id: "monthly",
    name: text("Monthly"),
    price: null,
    ...over,
  });
  const pricing = (policy: unknown, plans: unknown[], branchId = "main") => ({
    pricePolicy: policy,
    branches: [{ branchId, plans }],
  });

  it("accepts an undecided policy with null prices and plans without a duration", () => {
    expect(pricingSchema.safeParse(pricing(null, [plan()])).success).toBe(true);
    expect(pricingSchema.safeParse(pricing("inquiry-only", [plan()])).success).toBe(true);
  });

  it("requires prices on active plans when policy is public", () => {
    expect(pricingSchema.safeParse(pricing("public", [plan()])).success).toBe(false);
    expect(pricingSchema.safeParse(pricing("public", [plan({ price: 500 })])).success).toBe(true);
    expect(pricingSchema.safeParse(pricing("public", [plan({ active: false })])).success).toBe(
      true,
    );
  });

  it("validates originalPrice against price", () => {
    expect(
      pricingSchema.safeParse(pricing("public", [plan({ price: 500, originalPrice: 600 })]))
        .success,
    ).toBe(true);
    expect(
      pricingSchema.safeParse(pricing("public", [plan({ price: 500, originalPrice: 400 })]))
        .success,
    ).toBe(false);
    expect(pricingSchema.safeParse(pricing(null, [plan({ originalPrice: 400 })])).success).toBe(
      false,
    );
  });

  it("allows at most one featured active plan per branch and unique ids", () => {
    const a = plan({ id: "a", featured: true });
    const b = plan({ id: "b", featured: true });
    expect(pricingSchema.safeParse(pricing(null, [a, b])).success).toBe(false);
    expect(pricingSchema.safeParse(pricing(null, [a, { ...b, active: false }])).success).toBe(true);
    expect(pricingSchema.safeParse(pricing(null, [a, { ...a }])).success).toBe(false);
  });

  it("keeps branches separate: the same plan id may exist in two branches", () => {
    const result = pricingSchema.safeParse({
      pricePolicy: "public",
      branches: [
        { branchId: "one", plans: [plan({ price: 1 })] },
        { branchId: "two", plans: [plan({ price: 2 })] },
      ],
    });
    expect(result.success).toBe(true);
  });

  it("rejects a duplicated branch id", () => {
    const result = pricingSchema.safeParse({
      pricePolicy: null,
      branches: [
        { branchId: "one", plans: [] },
        { branchId: "one", plans: [] },
      ],
    });
    expect(result.success).toBe(false);
  });
});

describe("galleryConfigSchema", () => {
  it("applies the default batch size and bounds it", () => {
    expect(galleryConfigSchema.parse({ collections: [] }).initialBatchSize).toBe(12);
    expect(galleryConfigSchema.safeParse({ collections: [], initialBatchSize: 2 }).success).toBe(
      false,
    );
  });
});

describe("parseContent", () => {
  it("throws a readable error naming the file and path", () => {
    expect(() => parseContent(programsSchema, [{ id: "Bad Id" }], "programs.ts")).toThrow(
      ContentValidationError,
    );
    expect(() => parseContent(programsSchema, [{ id: "Bad Id" }], "programs.ts")).toThrow(
      /programs\.ts[\s\S]*0\.id/,
    );
  });
});
