import { describe, expect, it } from "vitest";
import { NOTES_MAX, leadInputSchema } from "@/lib/leads/schema";

const base = { type: "join", name: "Omar", locale: "en" };
const messages = (input: unknown) => {
  const result = leadInputSchema.safeParse(input);
  return result.success ? [] : result.error.issues.map((i) => i.message);
};

describe("leadInputSchema", () => {
  it("accepts a minimal lead and trims the name", () => {
    const parsed = leadInputSchema.parse({ ...base, name: "  Omar  " });
    expect(parsed.name).toBe("Omar");
  });

  it("returns stable error keys, never English prose", () => {
    expect(messages({ ...base, name: "" })).toContain("name_required");
    expect(messages({ ...base, name: "x".repeat(61) })).toContain("name_too_long");
    expect(messages({ ...base, phone: "123" })).toContain("phone_invalid");
    expect(messages({ ...base, preferredDate: "tomorrow" })).toContain("date_invalid");
    expect(messages({ ...base, notes: "n".repeat(NOTES_MAX + 1) })).toContain("notes_too_long");
  });

  it("allows empty optional fields and a valid phone and date", () => {
    expect(messages({ ...base, phone: "", preferredDate: "", notes: "" })).toEqual([]);
    expect(messages({ ...base, phone: "011 0344 8464", preferredDate: "2026-12-01" })).toEqual([]);
  });

  it("rejects unknown lead types and locales", () => {
    expect(messages({ ...base, type: "buy" }).length).toBeGreaterThan(0);
    expect(messages({ ...base, locale: "fr" }).length).toBeGreaterThan(0);
  });
});
