import { DurableObject } from "cloudflare:workers";
import type { Hono } from "hono";
import type { AuthEnv } from "../auth";
import { features } from "./features";
import { createServer } from "./server";

/** The app's single backend object. The platform sends every non-asset request here. */
export class App extends DurableObject<object> {
  private readonly server: Hono<AuthEnv>;

  constructor(ctx: DurableObjectState, env: object) {
    super(ctx, env);
    this.server = createServer(ctx.storage.sql, features);
  }

  async fetch(request: Request): Promise<Response> {
    return this.server.fetch(request);
  }
}
