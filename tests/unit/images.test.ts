import { describe, expect, it } from "vitest";
import { resolveImageFrom } from "@/lib/images/resolve";
import { buildSrcSet, variantUrl, type Manifest } from "@/lib/images/manifest";
import { photoRegistrySchema } from "@/content/schemas";

const registry = photoRegistrySchema.parse([
  {
    id: "hero-main",
    collection: "hero",
    alt: { en: "Main hall", ar: "القاعة الرئيسية" },
    caption: { en: "Floor", ar: "" },
    focal: { x: 0.3, y: 0.6 },
  },
  { id: "no-variants", collection: "gallery", alt: { en: "x", ar: "" } },
]);

const manifest: Manifest = {
  version: 1,
  photos: {
    "hero-main": {
      collection: "hero",
      width: 3000,
      height: 2000,
      hash: "abcd1234",
      widths: [640, 960, 1280, 1920, 2560],
      blur: "data:image/webp;base64,AAAA",
      color: "#112233",
    },
  },
};

describe("image URLs", () => {
  it("builds content-hashed variant URLs", () => {
    expect(variantUrl("hero-main", "abcd1234", 960, "avif")).toBe(
      "/images/p/hero-main-960w-abcd1234.avif",
    );
    expect(buildSrcSet("hero-main", manifest.photos["hero-main"]!, "webp")).toBe(
      "/images/p/hero-main-640w-abcd1234.webp 640w, /images/p/hero-main-960w-abcd1234.webp 960w, /images/p/hero-main-1280w-abcd1234.webp 1280w, /images/p/hero-main-1920w-abcd1234.webp 1920w, /images/p/hero-main-2560w-abcd1234.webp 2560w",
    );
  });
});

describe("resolveImageFrom", () => {
  it("resolves a registered, generated photo", () => {
    const image = resolveImageFrom(registry, manifest, "hero-main", "en");
    expect(image).not.toBeNull();
    expect(image).toMatchObject({
      id: "hero-main",
      alt: "Main hall",
      width: 3000,
      height: 2000,
      src: "/images/p/hero-main-1280w-abcd1234.webp",
      largeSrc: "/images/p/hero-main-2560w-abcd1234.webp",
      color: "#112233",
      focal: { x: 0.3, y: 0.6 },
    });
    expect(image?.avifSrcSet).toContain("hero-main-640w-abcd1234.avif 640w");
  });

  it("uses Arabic alt/caption when present, English otherwise", () => {
    expect(resolveImageFrom(registry, manifest, "hero-main", "ar")?.alt).toBe("القاعة الرئيسية");
    expect(resolveImageFrom(registry, manifest, "hero-main", "ar")?.caption).toBe("Floor");
  });

  it("returns null when the photo is unknown or has no generated variants (placeholder case)", () => {
    expect(resolveImageFrom(registry, manifest, "nope", "en")).toBeNull();
    expect(resolveImageFrom(registry, manifest, "no-variants", "en")).toBeNull();
  });

  it("falls back to the focal point for the mobile focal point", () => {
    expect(resolveImageFrom(registry, manifest, "hero-main", "en")?.mobileFocal).toEqual({
      x: 0.3,
      y: 0.6,
    });
  });
});
