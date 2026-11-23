import { describe, expect, it } from "vitest";
import { galleryConfig } from "@/content/gallery";
import { hero } from "@/content/hero";
import { photos } from "@/content/photos";
import { pricing } from "@/content/pricing";
import { programs } from "@/content/programs";
import { site } from "@/content/site";
import { parseEnv } from "@/lib/env";
import { resolveImage } from "@/lib/images/resolve";

/**
 * Release gate. Each failing test names an item from docs/project-register.md that must be
 * resolved before launch. Run with:
 *   NEXT_PUBLIC_SITE_ENV=production NEXT_PUBLIC_SITE_URL=https://<domain> pnpm check:launch
 * (PowerShell: $env:NEXT_PUBLIC_SITE_ENV="production"; $env:NEXT_PUBLIC_SITE_URL="https://<domain>"; pnpm check:launch)
 */
describe("launch gate: configuration", () => {
  it("P-06: production environment with a real https site URL", () => {
    const env = parseEnv({
      siteEnv: process.env.NEXT_PUBLIC_SITE_ENV,
      siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
    });
    expect(env.isProduction, "set NEXT_PUBLIC_SITE_ENV=production").toBe(true);
    expect(process.env.NEXT_PUBLIC_SITE_URL, "set NEXT_PUBLIC_SITE_URL").toBeTruthy();
  });
});

describe("launch gate: business information", () => {
  it("P-21: every branch is matched to its Google Maps location by the owner", () => {
    for (const branch of site.branches) {
      expect(branch.locationId, `site.branches["${branch.id}"].locationId is null`).not.toBeNull();
    }
  });

  it("P-09: Arabic addresses are provided for every location", () => {
    for (const location of site.locations) {
      expect(location.address.ar, `location ${location.id} has no Arabic address`).not.toBeNull();
    }
  });

  it("P-03: opening hours are confirmed (or explicitly waived with LAUNCH_WAIVE_HOURS=1)", () => {
    if (process.env.LAUNCH_WAIVE_HOURS === "1") return;
    const hasAny =
      site.openingHours !== null || site.branches.every((b) => b.openingHours !== null);
    expect(hasAny, "no opening hours supplied (general or per branch)").toBe(true);
  });

  it("P-10: a WhatsApp number is configured", () => {
    expect(site.whatsapp).not.toBeNull();
  });

  it.todo(
    "P-10 (manual): confirm the number is WhatsApp-enabled and who answers, and in which languages",
  );
  it.todo("P-22 (manual): branch-specific phone numbers, if any");
  it.todo(
    "P-11 (manual): confirm the free-trial offer and its terms before describing them anywhere",
  );
  it.todo("P-13 (manual): confirm the email address may be public");
  it.todo(
    "P-18 (manual): Google Business Profile claimed; name, address, phone, hours match the site",
  );
  it.todo("P-24 (manual): confirm what the Benzina 'One session' option includes");
});

describe("launch gate: membership", () => {
  it("P-01: a price policy is decided", () => {
    expect(pricing.pricePolicy, "pricing.pricePolicy is null").not.toBeNull();
  });

  it("every branch has at least one active plan", () => {
    for (const branch of site.branches) {
      const entry = pricing.branches.find((b) => b.branchId === branch.id);
      expect(entry?.plans.filter((p) => p.active).length ?? 0, branch.id).toBeGreaterThan(0);
    }
  });

  it("P-23: every active plan states its billing period", () => {
    for (const branch of pricing.branches) {
      for (const plan of branch.plans.filter((p) => p.active)) {
        expect(plan.duration, `${branch.branchId}/${plan.id} has no duration`).toBeDefined();
      }
    }
  });
});

describe("launch gate: photography (no placeholder may reach production)", () => {
  const slotIds = [
    ...hero.slots.map((s) => s.photoId),
    "about-landscape",
    "about-portrait",
    "about-detail",
    ...programs.filter((p) => p.active).map((p) => p.photoId),
  ];

  it.each([...new Set(slotIds)])("P-08: photo slot %s resolves to a real photo", (id) => {
    expect(resolveImage(id, "en"), `no photo registered and generated for "${id}"`).not.toBeNull();
  });

  it("P-08: the gallery has real photos", () => {
    const gallery = photos.filter((p) => p.gallery && resolveImage(p.id, "en"));
    expect(gallery.length, "no photo has gallery: true").toBeGreaterThan(0);
  });

  it("P-08: every registered photo has a generated master", () => {
    for (const photo of photos) {
      expect(resolveImage(photo.id, "en"), `master missing for "${photo.id}"`).not.toBeNull();
    }
  });
});

describe("launch gate: Arabic completeness (native review is still a manual step, P-09)", () => {
  it("every photo has Arabic alt text", () => {
    for (const p of photos) expect(p.alt.ar, `photo ${p.id}`).not.toBe("");
  });

  it("every program, plan and collection has Arabic text", () => {
    for (const p of programs) {
      expect(p.name.ar, `program ${p.id}`).not.toBe("");
      if (p.summary) expect(p.summary.ar, `program ${p.id} summary`).not.toBe("");
    }
    for (const branch of pricing.branches) {
      for (const plan of branch.plans) {
        expect(plan.name.ar, `plan ${plan.id}`).not.toBe("");
        if (plan.duration) expect(plan.duration.ar, `plan ${plan.id} duration`).not.toBe("");
        for (const b of plan.benefits) expect(b.ar, `plan ${plan.id} benefit`).not.toBe("");
      }
    }
    for (const c of galleryConfig.collections) expect(c.name.ar, `collection ${c.id}`).not.toBe("");
  });
});
