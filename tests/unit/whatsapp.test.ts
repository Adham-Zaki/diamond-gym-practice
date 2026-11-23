import { describe, expect, it } from "vitest";
import { MESSAGE_MAX_LENGTH, buildWhatsAppUrl, sanitizeText } from "@/lib/leads/whatsapp";

const NUMBER = "+201103448464";

describe("buildWhatsAppUrl", () => {
  it("builds a wa.me link with digits only and an encoded message", () => {
    expect(buildWhatsAppUrl(NUMBER, "Hello Diamond Gym")).toBe(
      "https://wa.me/201103448464?text=Hello%20Diamond%20Gym",
    );
  });

  it("encodes newlines, punctuation and Arabic text so it round-trips", () => {
    const text = "مرحباً دايموند جيم\nالاسم: أحمد & Co. 100%";
    const url = buildWhatsAppUrl(NUMBER, text);
    expect(url).not.toBeNull();
    expect(decodeURIComponent(url!.split("?text=")[1]!)).toBe(text);
    expect(url).toContain("%0A");
  });

  it("omits the text parameter for an empty message", () => {
    expect(buildWhatsAppUrl(NUMBER, "   ")).toBe("https://wa.me/201103448464");
  });

  it("rejects invalid numbers", () => {
    expect(buildWhatsAppUrl("01103448464", "Hi")).toBeNull();
    expect(buildWhatsAppUrl("", "Hi")).toBeNull();
  });

  it("caps the message length", () => {
    const url = buildWhatsAppUrl(NUMBER, "a".repeat(MESSAGE_MAX_LENGTH + 500));
    const decoded = decodeURIComponent(url!.split("?text=")[1]!);
    expect(decoded.length).toBeLessThanOrEqual(MESSAGE_MAX_LENGTH);
  });
});

describe("sanitizeText", () => {
  it("strips control and bidi override characters", () => {
    expect(sanitizeText("a\u202Eb\u2066c\u0000d\u200Fe")).toBe("abcde");
  });

  it("normalizes newlines and whitespace", () => {
    expect(sanitizeText("  a \t b\r\n\r\n\r\n\r\nc  ")).toBe("a b\n\nc");
  });
});
