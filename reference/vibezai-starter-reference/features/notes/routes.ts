import { Hono, type Context } from "hono";
import type { Database } from "../../shared/db";
import { parseId, readFormText } from "../../shared/forms";
import { createNotesService, EMPTY_NOTE_DRAFT, type NoteDraft, type NoteErrors } from "./logic";
import { notesPaths } from "./paths";
import { noteDetailScreen } from "./screens/detail";
import { noteFormScreen } from "./screens/form";
import { notesListScreen } from "./screens/list";

const DRAFT_FIELDS = ["title", "body"] as const;
const INVALID = 422;

export function notesRoutes(db: Database): Hono {
  const notes = createNotesService(db);
  const routes = new Hono();

  routes.get("/", (c) => c.render(notesListScreen(notes.list()), { title: "Notes" }));

  routes.get("/new", (c) => renderNewForm(c, EMPTY_NOTE_DRAFT));

  routes.post("/", async (c) => {
    const draft = await readFormText(c, DRAFT_FIELDS);
    const result = notes.create(draft);
    if (result.ok) return c.redirect(notesPaths.detail(result.note.id));
    c.status(INVALID);
    return renderNewForm(c, draft, result.errors);
  });

  routes.get("/:id", (c) => {
    const note = findNote(c);
    return note ? c.render(noteDetailScreen(note), { title: note.title }) : c.notFound();
  });

  routes.get("/:id/edit", (c) => {
    const note = findNote(c);
    return note ? renderEditForm(c, note.id, note) : c.notFound();
  });

  routes.post("/:id", async (c) => {
    const id = parseId(c.req.param("id"));
    if (!id) return c.notFound();
    const draft = await readFormText(c, DRAFT_FIELDS);
    const result = notes.update(id, draft);
    if (!result) return c.notFound();
    if (result.ok) return c.redirect(notesPaths.detail(id));
    c.status(INVALID);
    return renderEditForm(c, id, draft, result.errors);
  });

  routes.post("/:id/delete", (c) => {
    const id = parseId(c.req.param("id"));
    return id && notes.remove(id) ? c.redirect(notesPaths.list) : c.notFound();
  });

  function findNote(c: Context) {
    const id = parseId(c.req.param("id"));
    return id ? notes.get(id) : undefined;
  }

  return routes;
}

function renderNewForm(c: Context, draft: NoteDraft, errors?: NoteErrors) {
  const screen = noteFormScreen({
    heading: "New note",
    action: notesPaths.list,
    cancelHref: notesPaths.list,
    draft,
    errors,
  });
  return c.render(screen, { title: "New note" });
}

function renderEditForm(c: Context, id: number, draft: NoteDraft, errors?: NoteErrors) {
  const screen = noteFormScreen({
    heading: "Edit note",
    action: notesPaths.detail(id),
    cancelHref: notesPaths.detail(id),
    draft,
    errors,
  });
  return c.render(screen, { title: "Edit note" });
}
