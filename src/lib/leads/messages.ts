import type { Locale } from "@/lib/i18n/config";
import { sanitizeText, MESSAGE_MAX_LENGTH } from "./whatsapp";
import type { LeadInput, LeadType } from "./schema";

/**
 * Message templates, type x locale. Arabic wording needs native review (register P-09).
 * Messages never contain tracking IDs or data beyond what the visitor typed.
 */
interface Templates {
  greeting: Record<LeadType, string>;
  plan: (plan: string, branch?: string) => string;
  program: (program: string) => string;
  name: string;
  interest: string;
  date: string;
  phone: string;
  notes: string;
}

const TEMPLATES: Record<Locale, Templates> = {
  en: {
    greeting: {
      join: "Hello Diamond Gym, I'd like to ask about joining.",
      trial: "Hello Diamond Gym, I'd like to request a free trial.",
      question: "Hello Diamond Gym, I have a question.",
    },
    plan: (plan, branch) =>
      `Hello Diamond Gym, I'd like to ask about the ${plan} membership${branch ? ` at the ${branch}` : ""}.`,
    program: (program) => `Hello Diamond Gym, I'd like to ask about ${program}.`,
    name: "Name",
    interest: "Interested in",
    date: "Preferred date",
    phone: "Phone",
    notes: "Notes",
  },
  ar: {
    greeting: {
      join: "مرحباً دايموند جيم، أود الاستفسار عن الاشتراك.",
      trial: "مرحباً دايموند جيم، أود طلب تجربة مجانية.",
      question: "مرحباً دايموند جيم، لدي سؤال.",
    },
    plan: (plan, branch) =>
      `مرحباً دايموند جيم، أود الاستفسار عن اشتراك ${plan}${branch ? ` في ${branch}` : ""}.`,
    program: (program) => `مرحباً دايموند جيم، أود الاستفسار عن ${program}.`,
    name: "الاسم",
    interest: "مهتم بـ",
    date: "التاريخ المفضل",
    phone: "الهاتف",
    notes: "ملاحظات",
  },
};

/** Short message for a direct CTA (no form). */
export function buildQuickMessage(
  locale: Locale,
  kind: LeadType | { plan: string; branch?: string } | { program: string },
): string {
  const t = TEMPLATES[locale];
  if (typeof kind === "string") return t.greeting[kind];
  if ("plan" in kind) return t.plan(kind.plan, kind.branch);
  return t.program(kind.program);
}

/**
 * Full message from the form. Optional lines are appended on new lines; if the result is too
 * long, notes are truncated first so the essential lines always survive.
 */
export function buildLeadMessage(lead: LeadInput): string {
  const t = TEMPLATES[lead.locale];
  const base: string[] = [t.greeting[lead.type], `${t.name}: ${lead.name}`];
  if (lead.interest) base.push(`${t.interest}: ${lead.interest}`);
  if (lead.preferredDate) base.push(`${t.date}: ${lead.preferredDate}`);
  if (lead.phone) base.push(`${t.phone}: ${lead.phone}`);

  const head = sanitizeText(base.join("\n"));
  const notes = lead.notes ? sanitizeText(lead.notes) : "";
  if (!notes) return head;

  const prefix = `${t.notes}: `;
  const room = MESSAGE_MAX_LENGTH - head.length - 1 - prefix.length;
  if (room <= 0) return head;
  return `${head}\n${prefix}${notes.slice(0, room).trimEnd()}`;
}
