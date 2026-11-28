import { beforeEach, describe, expect, it } from "vitest";
import type { Database } from "../../shared/db";
import { createMemoryDatabase } from "../../shared/testing/memory-db";
import { migrateNotes } from "./data";
import { createNotesService, type NotesService } from "./logic";
import { notesRoutes } from "./routes";

const FORM_HEADERS = { "content-type": "application/x-www-form-urlencoded" };

let db: Database;

beforeEach(() => {
  db = createMemoryDatabase();
  migrateNotes(db);
});

async function postForm(path: string, fields: Record<string, string>): Promise<Response> {
  const request = { method: "POST", headers: FORM_HEADERS, body: new URLSearchParams(fields) };
  return notesRoutes(db).request(path, request);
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
  it("shows the empty state before any note exists", async () => {
    const response = await notesRoutes(db).request("/");

    expect(response.status).toBe(200);
    expect(await response.text()).toContain("No notes yet.");
  });

  it("creates a note from the form and redirects to it", async () => {
    const response = await postForm("/", { title: "Groceries", body: "Milk" });

    expect(response.status).toBe(302);
    expect(response.headers.get("location")).toBe("/notes/1");

    const detail = await notesRoutes(db).request("/1");
    expect(await detail.text()).toContain("Groceries");
  });

  it("shows the form again with the error and the typed text", async () => {
    const response = await postForm("/", { title: "", body: "Milk" });
    const page = await response.text();

    expect(response.status).toBe(422);
    expect(page).toContain("Give the note a title.");
    expect(page).toContain("Milk");
  });

  it("escapes note text on the screen", async () => {
    await postForm("/", { title: "<script>alert(1)</script>", body: "" });

    const page = await (await notesRoutes(db).request("/1")).text();

    expect(page).not.toContain("<script>");
    expect(page).toContain("&lt;script&gt;");
  });

  it("edits a note", async () => {
    await postForm("/", { title: "Draft", body: "" });

    const response = await postForm("/1", { title: "Final", body: "Done" });

    expect(response.headers.get("location")).toBe("/notes/1");
    expect(await (await notesRoutes(db).request("/1")).text()).toContain("Final");
  });

  it("deletes a note and returns to the list", async () => {
    await postForm("/", { title: "Temporary", body: "" });

    const response = await postForm("/1/delete", {});

    expect(response.headers.get("location")).toBe("/notes");
    expect((await notesRoutes(db).request("/1")).status).toBe(404);
  });

  it("answers 404 for ids that are not numbers or do not exist", async () => {
    expect((await notesRoutes(db).request("/abc")).status).toBe(404);
    expect((await notesRoutes(db).request("/42/edit")).status).toBe(404);
    expect((await postForm("/42", { title: "Ghost", body: "" })).status).toBe(404);
  });
});
