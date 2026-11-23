import { ar } from "@/content/dictionaries/ar";
import { en } from "@/content/dictionaries/en";
import type { Dictionary } from "@/content/dictionaries/types";
import type { Locale } from "./config";

const dictionaries: Readonly<Record<Locale, Dictionary>> = { en, ar };

/** Synchronous, build-time dictionary lookup. Use from Server Components only. */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
