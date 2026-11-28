import { beforeEach, describe, expect, it } from "vitest";
import type { Database } from "../../shared/db";
import { createMemoryDatabase } from "../../shared/testing/memory-db";
import { migrateNotes } from "./data";
import { createNotesService, type NotesService } from "./logic";
import { notesRoutes } from "./routes";

let db: Database;

beforeEach(() => {
  db = createMemoryDatabase();
  migrateNotes(db);
});

async function send(method: string, path: string, body?: unknown): Promise<Response> {
  return notesRoutes(db).request(path, {
    method,
    headers: { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

describe("notes logic", () => {
  let clock: number;
  let notes: NotesService;

  beforeEach(() => {
    clock = 1_000;
    notes = createNotesService(db, () => clock);
  });

  it("creates a note with trimmed text and timestamps", () => {
    const result = notes.create({ title: "  Groceries ", body: " Milk " });

    expect(result).toEqual({
      ok: true,
      note: { id: 1, title: "Groceries", body: "Milk", createdAt: 1_000, updatedAt: 1_000 },
    });
  });

  it("rejects a note without a title and saves nothing", () => {
    const result = notes.create({ title: "   ", body: "Milk" });

    expect(result).toEqual({ ok: false, errors: { title: "Give the note a title." } });
    expect(notes.list()).toEqual([]);
  });

  it("rejects a title that is too long", () => {
    const result = notes.create({ title: "x".repeat(121), body: "" });

    expect(result).toEqual({ ok: false, errors: { title: "Keep the title under 120 characters." } });
  });

  it("lists the most recently updated note first", () => {
    notes.create({ title: "First", body: "" });
    clock = 2_000;
    notes.create({ title: "Second", body: "" });
    clock = 3_000;
    notes.update(1, { title: "First, edited", body: "" });

    expect(notes.list().map((note) => note.title)).toEqual(["First, edited", "Second"]);
  });

  it("updates a note and keeps its creation time", () => {
    notes.create({ title: "Draft", body: "" });
    clock = 5_000;

    const result = notes.update(1, { title: "Final", body: "Done" });

    expect(result).toEqual({
      ok: true,
      note: { id: 1, title: "Final", body: "Done", createdAt: 1_000, updatedAt: 5_000 },
    });
  });

  it("returns undefined when updating a note that does not exist", () => {
    expect(notes.update(99, { title: "Ghost", body: "" })).toBeUndefined();
  });

  it("removes a note once", () => {
    notes.create({ title: "Temporary", body: "" });

    expect(notes.remove(1)).toBe(true);
    expect(notes.remove(1)).toBe(false);
    expect(notes.get(1)).toBeUndefined();
  });
});

describe("notes routes", () => {
  it("lists no notes before any exist", async () => {
    const response = await send("GET", "/");

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual([]);
  });

  it("creates a note and serves it back", async () => {
    const created = await send("POST", "/", { title: "Groceries", body: "Milk" });

    expect(created.status).toBe(201);
    expect(await created.json()).toMatchObject({ id: 1, title: "Groceries", body: "Milk" });
    expect(await (await send("GET", "/1")).json()).toMatchObject({ title: "Groceries" });
  });

  it("answers 422 with field errors for a note without a title", async () => {
    const response = await send("POST", "/", { title: "", body: "Milk" });

    expect(response.status).toBe(422);
    expect(await response.json()).toEqual({ errors: { title: "Give the note a title." } });
  });

  it("treats a body that is not JSON as an empty note", async () => {
    const response = await notesRoutes(db).request("/", { method: "POST", body: "not json" });

    expect(response.status).toBe(422);
  });

  it("updates a note", async () => {
    await send("POST", "/", { title: "Draft", body: "" });

    const response = await send("PUT", "/1", { title: "Final", body: "Done" });

    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ id: 1, title: "Final", body: "Done" });
  });

  it("deletes a note", async () => {
    await send("POST", "/", { title: "Temporary", body: "" });

    expect((await send("DELETE", "/1")).status).toBe(204);
    expect((await send("GET", "/1")).status).toBe(404);
  });

  it("answers 404 for ids that are not numbers or do not exist", async () => {
    expect((await send("GET", "/abc")).status).toBe(404);
    expect((await send("PUT", "/42", { title: "Ghost", body: "" })).status).toBe(404);
    expect((await send("DELETE", "/42")).status).toBe(404);
  });
});
