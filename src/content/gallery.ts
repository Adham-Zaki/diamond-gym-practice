import { galleryConfigSchema } from "./schemas";
import { parseContent } from "@/lib/content/parse";

/**
 * Gallery configuration. The gallery shows every photo in photos.ts with `gallery: true`.
 * `collections` (optional) names the filter categories; a collection id must match the folder
 * name under assets/photos/. Names are provisional until the photos are reviewed (P-08).
 * `placeholderSlots` only affects non-production builds while no photos exist.
 */
export const galleryConfig = parseContent(
  galleryConfigSchema,
  {
    collections: [],
    initialBatchSize: 12,
    placeholderSlots: 0,
  },
  "src/content/gallery.ts",
);
