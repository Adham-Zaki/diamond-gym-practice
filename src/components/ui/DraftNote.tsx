import { env } from "@/lib/env";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

/**
 * Marks content that is still awaiting owner confirmation. Rendered only in non-production
 * builds, so previews make placeholders obvious while production stays clean.
 */
export function DraftNote({ locale, tone = "dark" }: { locale: Locale; tone?: "dark" | "light" }) {
  if (env.isProduction) return null;
  return (
    <p
      data-draft-note
      className={
        tone === "dark"
          ? "mt-8 inline-block border border-dashed border-red-on-dark/60 px-3 py-2 text-caption text-red-on-dark"
          : "mt-8 inline-block border border-dashed border-red-deep/60 px-3 py-2 text-caption text-red-deep"
      }
    >
      {getDictionary(locale).common.draftNote}
    </p>
  );
}
