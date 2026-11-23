import { describe, expect, it } from "vitest";
import { galleryConfig } from "@/content/gallery";
import { hero } from "@/content/hero";
import { photos } from "@/content/photos";
import { pricing } from "@/content/pricing";
import { programs } from "@/content/programs";
import { site } from "@/content/site";
import { mailLink, telLink, whatsappLink } from "@/lib/leads/links";
import { buildGymJsonLd } from "@/lib/seo/jsonld";

describe("content files", () => {
  it("parse against their schemas (module load would throw otherwise)", () => {
    expect(site.name.en).toBe("Diamond Gym");
    expect(hero.slots.length).toBeGreaterThan(0);
    expect(galleryConfig.initialBatchSize).toBeGreaterThanOrEqual(4);
  });

  it("holds only owner-supplied business facts; everything else is pending (null)", () => {
    expect(site.phone).toBe("+201103448464");
    expect(site.email).toBe("Diamondgym2022@gmail.com");
    expect(site.openingHours).toBeNull();
    expect(Object.values(site.social).every((v) => v === null)).toBe(true);
    for (const branch of site.branches) {
      expect(branch.phone, branch.id).toBeNull();
      expect(branch.openingHours, branch.id).toBeNull();
    }
  });

  it("stores the two supplied locations verbatim", () => {
    expect(site.locations.map((l) => l.plusCode)).toEqual(["3QV6+J32", "3PMV+XX3"]);
    expect(site.locations[0]?.mapsUrl).toBe(
      "https://www.google.com/maps/search/?api=1&query=3QV6%2BJ32%2C%20Al%20Agamy%20Al%20Bahri%2C%20Dekhela%2C%20Alexandria%20Governorate%205313302%2C%20Egypt",
    );
    expect(site.locations[1]?.mapsUrl).toBe(
      "https://www.google.com/maps/search/?api=1&query=3PMV%2BXX3%2C%20ADH%20Dheraa%20Al%20Bahri%2C%20Amreya%201%2C%20Alexandria%20Governorate%205252801%2C%20Egypt",
    );
    expect(site.locations[0]?.address.en).toBe(
      "Al Agamy Al Bahri, Dekhela, Alexandria Governorate 5313302, Egypt",
    );
    expect(site.locations[1]?.address.en).toBe(
      "ADH Dheraa Al Bahri, Amreya 1, Alexandria Governorate 5252801, Egypt",
    );
  });

  it("names both branches but does NOT assign locations until the owner confirms (P-21)", () => {
    expect(site.branches.map((b) => b.id)).toEqual(["el-hadid-wel-solb", "benzina-el-salam"]);
    expect(site.branches.map((b) => b.name.ar)).toEqual(["فرع الحديد والصلب", "فرع بنزينة السلام"]);
    expect(site.branches.every((b) => b.locationId === null)).toBe(true);
  });

  it("has exactly the four confirmed programs and no invented descriptions", () => {
    expect(programs.map((p) => p.id)).toEqual(["box", "football", "fitness", "gymnastics"]);
    expect(programs.map((p) => p.name.ar)).toEqual([
      "بوكس",
      "كرة القدم",
      "اللياقة البدنية",
      "الجمباز",
    ]);
    expect(programs.every((p) => p.summary === undefined)).toBe(true);
  });

  it("has exactly one main hero slot", () => {
    expect(hero.slots.filter((s) => s.role === "main")).toHaveLength(1);
  });

  it("registers only photos that exist as masters (checked by the image pipeline)", () => {
    expect(photos.map((p) => p.id).sort()).toEqual(
      [
        "about-detail",
        "about-landscape",
        "about-portrait",
        "hero-detail",
        "hero-main",
        "hero-secondary",
        "program-fitness",
      ].sort(),
    );
    expect(photos.every((p) => p.alt.en.length > 0 && p.alt.ar.length > 0)).toBe(true);
  });
});

describe("membership prices (owner-supplied, kept per branch)", () => {
  const prices = (id: string) =>
    Object.fromEntries(
      pricing.branches.find((b) => b.branchId === id)!.plans.map((p) => [p.id, p.price]),
    );

  it("uses a public price policy", () => {
    expect(pricing.pricePolicy).toBe("public");
  });

  it("El Hadid Wel Solb: Hadid 550, Hadid + Cardio 650", () => {
    expect(prices("el-hadid-wel-solb")).toEqual({ hadid: 550, "hadid-cardio": 650 });
  });

  it("El Hadid plans carry no duration (billing period not provided)", () => {
    const plans = pricing.branches.find((b) => b.branchId === "el-hadid-wel-solb")!.plans;
    expect(plans.every((p) => p.duration === undefined)).toBe(true);
  });

  it("Benzina El Salam: 300 / 1000 / 2500 / 4500 / 7800", () => {
    expect(prices("benzina-el-salam")).toEqual({
      "one-session": 300,
      "one-month": 1000,
      "three-months": 2500,
      "six-months": 4500,
      "twelve-months": 7800,
    });
  });

  it("Benzina benefits match the supplied table exactly", () => {
    const plans = pricing.branches.find((b) => b.branchId === "benzina-el-salam")!.plans;
    const benefits = (id: string) => plans.find((p) => p.id === id)!.benefits.map((b) => b.en);
    expect(benefits("one-session")).toEqual([]);
    expect(benefits("one-month")).toEqual(["Freeze: 1 week"]);
    expect(benefits("three-months")).toEqual(["Freeze: 2 weeks", "Invitations: 2"]);
    expect(benefits("six-months")).toEqual([
      "Freeze: 3 weeks",
      "Invitations: 3",
      "Private sessions: 2",
    ]);
    expect(benefits("twelve-months")).toEqual([
      "Freeze: 6 weeks",
      "Invitations: 6",
      "Private sessions: 4",
    ]);
  });

  it("invents no discounts", () => {
    for (const b of pricing.branches)
      for (const p of b.plans) expect(p.originalPrice).toBeUndefined();
  });

  it("every priced branch id exists in site.ts", () => {
    const ids = site.branches.map((b) => b.id);
    for (const b of pricing.branches) expect(ids).toContain(b.branchId);
  });
});

describe("contact links", () => {
  it("derive from site.ts only", () => {
    expect(telLink(site)).toBe("tel:+201103448464");
    expect(mailLink(site)).toBe("mailto:Diamondgym2022@gmail.com");
    expect(whatsappLink(site, "en", "join")).toMatch(/^https:\/\/wa\.me\/201103448464\?text=/);
    expect(whatsappLink({ ...site, whatsapp: null }, "en", "join")).toBeNull();
  });

  it("plan links name the plan and the branch", () => {
    const url = whatsappLink(site, "en", { plan: "One month", branch: "Benzina El Salam Branch" })!;
    expect(decodeURIComponent(url)).toContain(
      "the One month membership at the Benzina El Salam Branch",
    );
  });
});

describe("JSON-LD", () => {
  it("describes the business with confirmed fields and brand assets", () => {
    const graph = buildGymJsonLd("en")["@graph"] as Record<string, unknown>[];
    const business = graph[0]!;
    expect(business["@type"]).toBe("ExerciseGym");
    expect(business.telephone).toBe("+201103448464");
    expect(String(business.logo)).toContain("/brand/logo.png");
  });

  it("publishes NO branch address while the pairing is unconfirmed", () => {
    const graph = buildGymJsonLd("en")["@graph"] as Record<string, unknown>[];
    expect(graph).toHaveLength(1);
    expect(JSON.stringify(graph)).not.toContain("Dekhela");
    expect(JSON.stringify(graph)).not.toContain("Amreya");
  });

  it("omits every unconfirmed or risky field", () => {
    const graph = buildGymJsonLd("ar")["@graph"] as Record<string, unknown>[];
    for (const key of [
      "openingHoursSpecification",
      "geo",
      "sameAs",
      "aggregateRating",
      "review",
      "priceRange",
    ]) {
      expect(graph[0]).not.toHaveProperty(key);
    }
    expect(graph[0]!.name).toBe("دايموند جيم");
  });
});
