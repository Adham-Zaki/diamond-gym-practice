import { heroSchema } from "./schemas";
import { parseContent } from "@/lib/content/parse";

/** Hero photo slots. Each id must match an entry in photos.ts once the photo exists. */
export const hero = parseContent(
  heroSchema,
  {
    slots: [
      { role: "main", photoId: "hero-main" },
      { role: "secondary", photoId: "coach-portrait" },
      { role: "detail", photoId: "hero-detail" },
    ],
  },
  "src/content/hero.ts",
);
