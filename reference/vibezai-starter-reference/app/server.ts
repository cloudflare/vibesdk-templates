import { Hono } from "hono";
import { requireUser, type AuthEnv } from "../auth";
import type { Database } from "../shared/db";
import type { Feature } from "../shared/feature";
import { layout } from "./layout";
import { homeScreen, notFoundScreen } from "./screens";

/** Builds the whole app: shell, sign-in check and every feature's routes. */
export function createServer(db: Database, features: readonly Feature[]): Hono<AuthEnv> {
  const server = new Hono<AuthEnv>();

  server.use(async (c, next) => {
    c.setRenderer((content, props) => c.html(layout({ ...props, content, features })));
    await next();
  });
  server.use(requireUser);

  server.get("/", (c) => c.render(homeScreen(features), { title: "Home" }));
  for (const feature of features) {
    feature.migrate(db);
    server.route(feature.path, feature.routes(db));
  }
  server.notFound((c) => {
    c.status(404);
    return c.render(notFoundScreen(), { title: "Page not found" });
  });

  return server;
}
