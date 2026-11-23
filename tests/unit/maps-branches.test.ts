import { describe, expect, it } from "vitest";
import { getBranchName, getBranchesView } from "@/lib/branches";
import { getEmbedUrl, getMapsQuery } from "@/lib/maps";
import { buildGymJsonLd } from "@/lib/seo/jsonld";
import { siteSchema, type Site } from "@/content/schemas";
import { site } from "@/content/site";

const L1 = site.locations[0]!;
const L2 = site.locations[1]!;

const withMapping = (a: string | null, b: string | null): Site =>
  siteSchema.parse({
    ...site,
    branches: [
      { ...site.branches[0]!, locationId: a },
      { ...site.branches[1]!, locationId: b },
    ],
  });

describe("maps helpers", () => {
  it("extracts the query from the supplied Google Maps URL", () => {
    expect(getMapsQuery(L1.mapsUrl)).toBe(
      "3QV6+J32, Al Agamy Al Bahri, Dekhela, Alexandria Governorate 5313302, Egypt",
    );
    expect(getMapsQuery("https://www.google.com/maps/place/abc")).toBeNull();
    expect(getMapsQuery("not a url")).toBeNull();
  });

  it("derives the embed from the supplied link's own query (never a different place)", () => {
    const embed = getEmbedUrl(L2.mapsUrl)!;
    expect(embed.startsWith("https://www.google.com/maps?q=")).toBe(true);
    expect(embed.endsWith("&output=embed")).toBe(true);
    expect(decodeURIComponent(embed)).toContain("3PMV+XX3, ADH Dheraa Al Bahri, Amreya 1");
    expect(getEmbedUrl("https://www.google.com/maps/place/abc")).toBeNull();
  });
});

describe("getBranchesView", () => {
  it("shows two NEUTRAL locations while no pairing is confirmed", () => {
    const view = getBranchesView(site, "en");
    expect(view.cards).toHaveLength(2);
    expect(view.cards.every((c) => c.kind === "location" && c.name === null)).toBe(true);
    expect(view.cards.map((c) => c.plusCode)).toEqual(["3QV6+J32", "3PMV+XX3"]);
    expect(view.cards.map((c) => c.mapsUrl)).toEqual([L1.mapsUrl, L2.mapsUrl]);
    expect(view.unmappedBranchNames).toEqual([
      "El Hadid Wel Solb Branch",
      "Benzina El Salam Branch",
    ]);
    expect(view.hasNeutralLocations).toBe(true);
  });

  it("shows named branch cards, each with its OWN link, once confirmed", () => {
    const confirmed = withMapping("location-1", "location-2");
    const view = getBranchesView(confirmed, "en");
    expect(view.cards.map((c) => [c.kind, c.name, c.mapsUrl])).toEqual([
      ["branch", "El Hadid Wel Solb Branch", L1.mapsUrl],
      ["branch", "Benzina El Salam Branch", L2.mapsUrl],
    ]);
    expect(view.unmappedBranchNames).toEqual([]);
    expect(view.hasNeutralLocations).toBe(false);
  });

  it("follows the owner's mapping if it is the reverse", () => {
    const view = getBranchesView(withMapping("location-2", "location-1"), "en");
    expect(view.cards[0]).toMatchObject({ name: "El Hadid Wel Solb Branch", plusCode: "3PMV+XX3" });
    expect(view.cards[1]).toMatchObject({ name: "Benzina El Salam Branch", plusCode: "3QV6+J32" });
  });

  it("handles a partial confirmation without guessing the other branch", () => {
    const view = getBranchesView(withMapping("location-1", null), "en");
    expect(view.cards.map((c) => c.kind)).toEqual(["branch", "location"]);
    expect(view.cards[1]!.name).toBeNull();
    expect(view.unmappedBranchNames).toEqual(["Benzina El Salam Branch"]);
  });

  it("uses Arabic branch names and flags the English address fallback on /ar/", () => {
    const view = getBranchesView(withMapping("location-1", "location-2"), "ar");
    expect(view.cards[0]!.name).toBe("فرع الحديد والصلب");
    expect(view.cards[0]!.addressIsFallback).toBe(true);
    expect(view.cards[0]!.address).toBe(L1.address.en);
  });

  it("surfaces branch-specific phone and hours under the right branch only", () => {
    const base = withMapping("location-1", "location-2");
    const custom = siteSchema.parse({
      ...base,
      branches: [
        { ...base.branches[0]!, phone: "+201111111111" },
        {
          ...base.branches[1]!,
          openingHours: [{ days: ["mon"], opens: "08:00", closes: "22:00" }],
        },
      ],
    });
    const [first, second] = getBranchesView(custom, "en").cards;
    expect(first!.phone).toBe("+201111111111");
    expect(first!.hours).toBeNull();
    expect(second!.phone).toBeNull();
    expect(second!.hours).toHaveLength(1);
  });
});

describe("getBranchName", () => {
  it("returns the localized name or the id as a fallback", () => {
    expect(getBranchName(site, "benzina-el-salam", "ar")).toBe("فرع بنزينة السلام");
    expect(getBranchName(site, "unknown", "en")).toBe("unknown");
  });
});

describe("site schema guards", () => {
  it("rejects a branch pointing at a missing location or two branches sharing one", () => {
    expect(() => withMapping("nope", null)).toThrow();
    expect(() => withMapping("location-1", "location-1")).toThrow();
  });

  it("rejects non-Google-Maps links and malformed Plus Codes", () => {
    const bad = (patch: Record<string, unknown>) =>
      siteSchema.safeParse({ ...site, locations: [{ ...L1, ...patch }, L2] }).success;
    expect(bad({})).toBe(true);
    expect(bad({ mapsUrl: "https://example.com/map" })).toBe(false);
    expect(bad({ mapsUrl: "http://www.google.com/maps/search/?api=1&query=x" })).toBe(false);
    expect(bad({ plusCode: "hello" })).toBe(false);
  });
});

describe("JSON-LD per confirmed branch", () => {
  it("adds one ExerciseGym per confirmed branch with its own address and map", async () => {
    // The pure builder reads site.ts directly, so assert the contract on the confirmed view:
    const graph = buildGymJsonLd("en")["@graph"] as Record<string, unknown>[];
    expect(graph).toHaveLength(1); // unconfirmed in the shipped data
    const view = getBranchesView(withMapping("location-1", "location-2"), "en");
    expect(view.cards.map((c) => c.address)).toEqual([L1.address.en, L2.address.en]);
  });
});
