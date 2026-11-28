import { createMiddleware } from "hono/factory";

export interface User {
  id: string;
  name: string;
}

export interface AuthEnv {
  Variables: { user: User };
}

const OWNER: User = { id: "owner", name: "Owner" };

/**
 * Runs before every feature route and sets the current user. The starter has
 * one user, the app's owner; sign-in replaces this lookup without touching
 * the features.
 */
export const requireUser = createMiddleware<AuthEnv>(async (c, next) => {
  c.set("user", OWNER);
  await next();
});
