import { DatabaseSync } from "node:sqlite";
import type { Database, Row, SqlValue } from "../db";

/** An empty in-memory SQLite database for tests. Never import this from app code. */
export function createMemoryDatabase(): Database {
  const sqlite = new DatabaseSync(":memory:");
  return {
    exec<T extends Row>(query: string, ...bindings: SqlValue[]) {
      const rows = sqlite.prepare(query).all(...bindings) as T[];
      return { toArray: () => rows };
    },
  };
}
