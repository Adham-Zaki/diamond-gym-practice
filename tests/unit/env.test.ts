import { describe, expect, it } from "vitest";
import { DEV_SITE_URL, parseEnv } from "@/lib/env";

describe("parseEnv", () => {
  it("defaults to development with a localhost origin", () => {
    expect(parseEnv({})).toEqual({
      siteEnv: "development",
      siteUrl: DEV_SITE_URL,
      isProduction: false,
    });
  });

  it("treats empty strings as unset", () => {
    expect(parseEnv({ siteEnv: "", siteUrl: "" }).siteEnv).toBe("development");
  });

  it("normalizes the site URL to an origin without trailing slash", () => {
    expect(parseEnv({ siteUrl: "https://example.com/some/path/" }).siteUrl).toBe(
      "https://example.com",
    );
  });

  it("requires an https site URL in production", () => {
    expect(() => parseEnv({ siteEnv: "production" })).toThrow(/NEXT_PUBLIC_SITE_URL is required/);
    expect(() => parseEnv({ siteEnv: "production", siteUrl: "http://example.com" })).toThrow(
      /https/,
    );
    expect(parseEnv({ siteEnv: "production", siteUrl: "https://example.com" }).isProduction).toBe(
      true,
    );
  });

  it("rejects unknown environments and invalid URLs", () => {
    expect(() => parseEnv({ siteEnv: "staging" })).toThrow(/Invalid environment/);
    expect(() => parseEnv({ siteUrl: "not a url" })).toThrow(/Invalid environment/);
  });
});
