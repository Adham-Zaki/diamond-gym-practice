import { describe, expect, it } from "vitest";
import { fmt, formatEgp } from "@/lib/format";
import { getPublicPlans, shouldShowPrice } from "@/lib/pricing";
import { membershipPlanSchema, type MembershipPlan } from "@/content/schemas";

const text = (en: string) => ({ en, ar: "" });
const plan = (id: string, over: Record<string, unknown> = {}): MembershipPlan =>
  membershipPlanSchema.parse({ id, name: text(id), price: null, ...over });

describe("getPublicPlans", () => {
  it("hides inactive plans and orders by `order` then file position", () => {
    const plans = [
      plan("c", { order: 2 }),
      plan("hidden", { active: false }),
      plan("a", { order: 1 }),
      plan("b", { order: 1 }),
    ];
    expect(getPublicPlans(plans).map((x) => x.id)).toEqual(["a", "b", "c"]);
  });

  it("supports adding and removing plans without touching anything else", () => {
    expect(getPublicPlans([plan("a")])).toHaveLength(1);
    expect(getPublicPlans([plan("a"), plan("b")])).toHaveLength(2);
    expect(getPublicPlans([])).toHaveLength(0);
  });
});

describe("shouldShowPrice", () => {
  it("shows a number only for public policy with a price", () => {
    const priced = plan("a", { price: 500 });
    expect(shouldShowPrice("public", priced)).toBe(true);
    expect(shouldShowPrice("inquiry-only", priced)).toBe(false);
    expect(shouldShowPrice(null, priced)).toBe(false);
    expect(shouldShowPrice("public", plan("b"))).toBe(false);
  });
});

describe("formatEgp", () => {
  it("uses Western digits and the right currency label per locale", () => {
    expect(formatEgp("en", 1200)).toBe("1,200 EGP");
    expect(formatEgp("ar", 1200)).toBe("1,200 جنيه");
    expect(formatEgp("en", 99.5)).toBe("99.5 EGP");
    expect(formatEgp("en", 7800)).toBe("7,800 EGP");
  });
});

describe("fmt", () => {
  it("replaces tokens and leaves unknown ones", () => {
    expect(fmt("{a} / {b}", { a: 1, b: "x" })).toBe("1 / x");
    expect(fmt("{a} {missing}", { a: 1 })).toBe("1 {missing}");
  });
});
