import { describe, expect, it } from "vitest";
import { createMemoryDatabase } from "../shared/testing/memory-db";
import { features } from "./features";
import { createServer } from "./server";

describe("app shell", () => {
  it("wraps the home screen in the layout with a link to every feature", async () => {
    const page = await (await createServer(createMemoryDatabase(), features).request("/")).text();

    expect(page).toContain("<!doctype html>");
    for (const feature of features) {
      expect(page).toContain(`href="${feature.path}"`);
    }
  });

  it("serves a feature's screens inside the layout", async () => {
    const response = await createServer(createMemoryDatabase(), features).request("/notes");
    const page = await response.text();

    expect(response.status).toBe(200);
    expect(page).toContain('<nav class="site-nav">');
    expect(page).toContain("No notes yet.");
  });

  it("answers unknown pages with the not-found screen", async () => {
    const response = await createServer(createMemoryDatabase(), features).request("/missing");

    expect(response.status).toBe(404);
    expect(await response.text()).toContain("Page not found");
  });
});
