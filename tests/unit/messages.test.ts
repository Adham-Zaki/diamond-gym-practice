import { describe, expect, it } from "vitest";
import { buildLeadMessage, buildQuickMessage } from "@/lib/leads/messages";
import { MESSAGE_MAX_LENGTH } from "@/lib/leads/whatsapp";
import { createWhatsAppChannel } from "@/lib/leads/channel";
import type { LeadInput } from "@/lib/leads/schema";

const lead = (over: Partial<LeadInput> = {}): LeadInput => ({
  type: "join",
  name: "Omar",
  locale: "en",
  ...over,
});

describe("buildQuickMessage", () => {
  it("covers every type in both locales", () => {
    expect(buildQuickMessage("en", "join")).toContain("joining");
    expect(buildQuickMessage("en", "trial")).toContain("free trial");
    expect(buildQuickMessage("en", "question")).toContain("question");
    expect(buildQuickMessage("ar", "join")).toContain("الاشتراك");
    expect(buildQuickMessage("ar", "trial")).toContain("تجربة مجانية");
    expect(buildQuickMessage("ar", "question")).toContain("سؤال");
  });

  it("interpolates a plan or program name", () => {
    expect(buildQuickMessage("en", { plan: "Monthly" })).toContain("the Monthly membership");
    expect(buildQuickMessage("en", { program: "Strength Training" })).toContain(
      "Strength Training",
    );
    expect(buildQuickMessage("ar", { plan: "شهري" })).toContain("اشتراك شهري");
  });
});

describe("buildLeadMessage", () => {
  it("builds the minimal English message", () => {
    expect(buildLeadMessage(lead())).toBe(
      "Hello Diamond Gym, I'd like to ask about joining.\nName: Omar",
    );
  });

  it("appends optional lines in order", () => {
    const msg = buildLeadMessage(
      lead({
        type: "trial",
        interest: "Fitness",
        preferredDate: "2026-12-01",
        phone: "011 1234 5678",
        notes: "Evening please",
      }),
    );
    expect(msg.split("\n")).toEqual([
      "Hello Diamond Gym, I'd like to request a free trial.",
      "Name: Omar",
      "Interested in: Fitness",
      "Preferred date: 2026-12-01",
      "Phone: 011 1234 5678",
      "Notes: Evening please",
    ]);
  });

  it("builds an Arabic message", () => {
    const msg = buildLeadMessage(lead({ locale: "ar", name: "أحمد", type: "question" }));
    expect(msg).toBe("مرحباً دايموند جيم، لدي سؤال.\nالاسم: أحمد");
  });

  it("truncates notes first and keeps the essential lines", () => {
    const msg = buildLeadMessage(lead({ notes: "x".repeat(5000), interest: "Fitness" }));
    expect(msg.length).toBeLessThanOrEqual(MESSAGE_MAX_LENGTH);
    expect(msg).toContain("Name: Omar");
    expect(msg).toContain("Interested in: Fitness");
    expect(msg).toContain("Notes: xxx");
  });

  it("strips spoofing characters from visitor input", () => {
    expect(buildLeadMessage(lead({ name: "Om\u202Ear" }))).toContain("Name: Omar");
  });
});

describe("createWhatsAppChannel", () => {
  it("returns a wa.me URL carrying the message", () => {
    const result = createWhatsAppChannel("+201103448464").submit(lead());
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.url.startsWith("https://wa.me/201103448464?text=")).toBe(true);
      expect(decodeURIComponent(result.url)).toContain("Name: Omar");
    }
  });

  it("reports a missing or invalid number", () => {
    expect(createWhatsAppChannel(null).submit(lead())).toEqual({ ok: false, reason: "no_number" });
    expect(createWhatsAppChannel("0110").submit(lead())).toEqual({
      ok: false,
      reason: "invalid_number",
    });
  });
});
