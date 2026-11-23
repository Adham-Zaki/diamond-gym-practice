import { programsSchema } from "./schemas";
import { parseContent } from "@/lib/content/parse";

/**
 * Programs: exactly the four the owner confirmed (handoff data/programs.md): Box, Football,
 * Fitness, Gymnastics. "Box" is NOT expanded into boxing/kickboxing.
 *
 * No descriptions, coaches, schedules, age groups or fees are supplied (P-25), so `summary` is
 * omitted. Add `summary: { en, ar }` only with owner-confirmed text. A program shows a real photo
 * only when a photo genuinely depicts it; otherwise a clean placeholder is shown.
 */
export const programs = parseContent(
  programsSchema,
  [
    {
      id: "box",
      name: { en: "Box", ar: "بوكس" },
      photoId: "program-box",
      order: 1,
    },
    {
      id: "football",
      name: { en: "Football", ar: "كرة القدم" },
      photoId: "program-football",
      order: 2,
    },
    {
      id: "fitness",
      name: { en: "Fitness", ar: "اللياقة البدنية" },
      photoId: "program-fitness",
      order: 3,
    },
    {
      id: "gymnastics",
      name: { en: "Gymnastics", ar: "الجمباز" },
      photoId: "program-gymnastics",
      order: 4,
    },
  ],
  "src/content/programs.ts",
);
