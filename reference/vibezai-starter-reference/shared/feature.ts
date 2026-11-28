import type { Hono } from "hono";
import type { Database } from "./db";

/** What a feature hands to the app shell through its public index.ts. */
export interface Feature {
  /** Folder name under features/. */
  name: string;
  /** Label shown in the navigation. */
  title: string;
  /** Where the feature's routes are mounted, for example "/notes". */
  path: string;
  /** Creates the feature's tables. Runs on every start, so it must be repeatable. */
  migrate(db: Database): void;
  /** Builds the feature's server routes and screens. */
  routes(db: Database): Hono;
}
