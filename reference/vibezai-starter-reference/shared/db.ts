export type SqlValue = string | number | null;

export type Row = Record<string, SqlValue>;

/**
 * The slice of the app's SQLite storage that features use. The live app passes
 * `ctx.storage.sql`; tests pass an in-memory database with the same shape.
 * Run one statement per call.
 */
export interface Database {
  exec<T extends Row>(query: string, ...bindings: SqlValue[]): { toArray(): T[] };
}
