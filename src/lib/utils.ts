export type ClassValue = string | false | null | undefined;

/** Joins truthy class strings. Deliberately tiny; no dependency needed. */
export function cx(...values: ClassValue[]): string {
  return values.filter((v): v is string => typeof v === "string" && v.length > 0).join(" ");
}
