import { z } from "zod";

const emptyToUndefined = (v: unknown) => (typeof v === "string" && v.trim() === "" ? undefined : v);

const rawSchema = z.object({
  siteEnv: z.preprocess(
    emptyToUndefined,
    z.enum(["development", "preview", "production"]).default("development"),
  ),
  siteUrl: z.preprocess(emptyToUndefined, z.url().optional()),
});

export interface AppEnv {
  readonly siteEnv: "development" | "preview" | "production";
  /** Absolute origin without trailing slash. */
  readonly siteUrl: string;
  readonly isProduction: boolean;
}

export const DEV_SITE_URL = "http://localhost:3000";

/** Pure parser (unit-tested). Throws a readable error on invalid configuration. */
export function parseEnv(raw: {
  siteEnv?: string | undefined;
  siteUrl?: string | undefined;
}): AppEnv {
  const parsed = rawSchema.safeParse(raw);
  if (!parsed.success) {
    const lines = parsed.error.issues.map(
      (i) => `  - ${i.path.map(String).join(".")}: ${i.message}`,
    );
    throw new Error(`Invalid environment configuration:\n${lines.join("\n")}`);
  }
  const { siteEnv, siteUrl } = parsed.data;
  const isProduction = siteEnv === "production";

  if (isProduction) {
    if (!siteUrl) {
      throw new Error("NEXT_PUBLIC_SITE_URL is required when NEXT_PUBLIC_SITE_ENV=production.");
    }
    if (!siteUrl.startsWith("https://")) {
      throw new Error("NEXT_PUBLIC_SITE_URL must be an https:// origin in production.");
    }
  }

  const origin = new URL(siteUrl ?? DEV_SITE_URL).origin;
  return { siteEnv, siteUrl: origin, isProduction };
}

/** NEXT_PUBLIC_* variables must be referenced literally so Next inlines them at build time. */
export const env: AppEnv = parseEnv({
  siteEnv: process.env.NEXT_PUBLIC_SITE_ENV,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL,
});
