import type { Hono } from "hono";
import type { Database } from "./db";

/** The server half of a feature, exported from its public index.ts. */
export interface ServerFeature {
  /** Folder name under features/. Its routes are mounted at /api/<name>. */
  name: string;
  /** Creates the feature's tables. Runs on every start, so it must be repeatable. */
  migrate(db: Database): void;
  /** Builds the feature's JSON routes. */
  routes(db: Database): Hono;
}
