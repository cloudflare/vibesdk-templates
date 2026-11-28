import type { Context } from "hono";

/** Reads the named fields of a submitted form as text. Missing fields come back empty. */
export async function readFormText<Field extends string>(
  c: Context,
  fields: readonly Field[],
): Promise<Record<Field, string>> {
  const body = await c.req.parseBody();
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
