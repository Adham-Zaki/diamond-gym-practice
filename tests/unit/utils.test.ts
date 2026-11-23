import { describe, expect, it } from "vitest";
import { cx } from "@/lib/utils";

describe("cx", () => {
  it("joins truthy values and drops falsy ones", () => {
    expect(cx("a", false, null, undefined, "", "b")).toBe("a b");
    expect(cx()).toBe("");
  });
});
