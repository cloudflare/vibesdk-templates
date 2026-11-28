import type { ZodError } from "zod";

/** One message per field, keyed by field name. */
export type FieldErrors<Field extends string> = Partial<Record<Field, string>>;

/** Keeps the first message for each field of a failed Zod parse. */
export function toFieldErrors<Field extends string>(error: ZodError): FieldErrors<Field> {
  const errors: FieldErrors<Field> = {};
  for (const issue of error.issues) {
    const field = String(issue.path[0]) as Field;
    errors[field] ??= issue.message;
  }
  return errors;
}
