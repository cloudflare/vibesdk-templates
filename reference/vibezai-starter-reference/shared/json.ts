import type { Context } from "hono";

/** Reads the named fields of a JSON body as text. Missing or non-text fields come back empty. */
export async function readTextFields<Field extends string>(
  c: Context,
  fields: readonly Field[],
): Promise<Record<Field, string>> {
  const body = await readJsonObject(c);
  const values = {} as Record<Field, string>;
  for (const field of fields) {
    const value = body[field];
    values[field] = typeof value === "string" ? value : "";
  }
  return values;
}

/** Turns a route parameter into a row id, or undefined when it is not one. */
export function parseId(param: string | undefined): number | undefined {
  const id = Number(param);
  return Number.isInteger(id) && id > 0 ? id : undefined;
}

async function readJsonObject(c: Context): Promise<Record<string, unknown>> {
  try {
    const body: unknown = await c.req.json();
    return typeof body === "object" && body !== null ? (body as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}
