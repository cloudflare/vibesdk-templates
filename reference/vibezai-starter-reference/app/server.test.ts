import { describe, expect, it } from "vitest";
import { createMemoryDatabase } from "../shared/testing/memory-db";
import { serverFeatures } from "./features.server";
import { createServer } from "./server";

describe("app server", () => {
  it("mounts every feature under /api/<name>", async () => {
    const server = createServer(createMemoryDatabase(), serverFeatures);

    for (const feature of serverFeatures) {
      expect((await server.request(`/api/${feature.name}`)).status).toBe(200);
    }
  });

  it("answers unknown routes with a JSON 404", async () => {
    const response = await createServer(createMemoryDatabase(), serverFeatures).request("/api/missing");

    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({ error: "Not found" });
  });
});
