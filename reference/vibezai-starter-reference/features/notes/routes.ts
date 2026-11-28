import { Hono } from "hono";
import type { Database } from "../../shared/db";
import { parseId, readTextFields } from "../../shared/json";
import { createNotesService } from "./logic";

const DRAFT_FIELDS = ["title", "body"] as const;
const CREATED = 201;
const NOT_FOUND = 404;
const INVALID = 422;

/** JSON routes for notes, mounted at /api/notes. */
export function notesRoutes(db: Database): Hono {
  const notes = createNotesService(db);
  const routes = new Hono();
  const notFound = { error: "Note not found" };

  routes.get("/", (c) => c.json(notes.list()));

  routes.post("/", async (c) => {
    const result = notes.create(await readTextFields(c, DRAFT_FIELDS));
    return result.ok ? c.json(result.note, CREATED) : c.json({ errors: result.errors }, INVALID);
  });

  routes.get("/:id", (c) => {
    const id = parseId(c.req.param("id"));
    const note = id ? notes.get(id) : undefined;
    return note ? c.json(note) : c.json(notFound, NOT_FOUND);
  });

  routes.put("/:id", async (c) => {
    const id = parseId(c.req.param("id"));
    const result = id ? notes.update(id, await readTextFields(c, DRAFT_FIELDS)) : undefined;
    if (!result) return c.json(notFound, NOT_FOUND);
    return result.ok ? c.json(result.note) : c.json({ errors: result.errors }, INVALID);
  });

  routes.delete("/:id", (c) => {
    const id = parseId(c.req.param("id"));
    return id && notes.remove(id) ? c.body(null, 204) : c.json(notFound, NOT_FOUND);
  });

  return routes;
}
