import { describe, expect, it } from "vitest";
import { normalizePhone, toWhatsAppNumber } from "@/lib/phone";

describe("normalizePhone", () => {
  it("normalizes Egyptian mobile numbers in every common format", () => {
    for (const input of [
      "01103448464",
      "011 0344 8464",
      "011-0344-8464",
      "+20 110 344 8464",
      "+201103448464",
      "00201103448464",
      "201103448464",
    ]) {
      expect(normalizePhone(input), input).toBe("+201103448464");
    }
  });

  it("accepts Arabic-Indic and Persian digits", () => {
    expect(normalizePhone("٠١١٠٣٤٤٨٤٦٤")).toBe("+201103448464");
    expect(normalizePhone("۰۱۱۰۳۴۴۸۴۶۴")).toBe("+201103448464");
  });

  it("accepts all Egyptian mobile prefixes and Alexandria landlines", () => {
    expect(normalizePhone("01012345678")).toBe("+201012345678");
    expect(normalizePhone("01212345678")).toBe("+201212345678");
    expect(normalizePhone("01512345678")).toBe("+201512345678");
    expect(normalizePhone("034234567")).toBe("+2034234567");
  });

  it("accepts other countries only in explicit international form", () => {
    expect(normalizePhone("+447911123456")).toBe("+447911123456");
    expect(normalizePhone("447911123456")).toBeNull();
  });

  it("rejects invalid input", () => {
    for (const input of [
      "",
      "   ",
      "123",
      "0110344846",
      "011034484644",
      "01303448464",
      "abc",
      "+0123456789",
      "+20",
    ]) {
      expect(normalizePhone(input), input).toBeNull();
    }
  });
});

describe("toWhatsAppNumber", () => {
  it("returns digits only for valid E.164", () => {
    expect(toWhatsAppNumber("+201103448464")).toBe("201103448464");
    expect(toWhatsAppNumber("01103448464")).toBeNull();
    expect(toWhatsAppNumber("+0123")).toBeNull();
  });
});
