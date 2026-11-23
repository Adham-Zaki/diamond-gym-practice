import type { z } from "zod";

export class ContentValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ContentValidationError";
  }
}

/**
 * Validates a content file's data against its schema and returns the parsed value.
 * Throws a readable, path-annotated error so a bad edit fails `pnpm build` clearly.
 */
export function parseContent<S extends z.ZodType>(
  schema: S,
  data: unknown,
  label: string,
): z.output<S> {
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  const lines = result.error.issues.map(
    (i) => `  - ${i.path.length ? i.path.map(String).join(".") : "(root)"}: ${i.message}`,
  );
  throw new ContentValidationError(`Invalid content in ${label}:\n${lines.join("\n")}`);
}
