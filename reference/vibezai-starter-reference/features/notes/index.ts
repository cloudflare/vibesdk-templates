import type { ServerFeature } from "../../shared/feature";
import { migrateNotes } from "./data";
import { notesRoutes } from "./routes";

/** A saved note and the shapes used to save one. Types only; any code may use them. */
export type { Note, NoteDraft, NoteErrors, SaveNoteResult } from "./types";

/** Reads and changes notes in the app's database. Any server code may call it. */
export { createNotesService, type NotesService } from "./logic";

/** Creates the notes table and serves the notes routes at /api/notes. Only the app server uses it. */
export const notesFeature: ServerFeature = {
  name: "notes",
  migrate: migrateNotes,
  routes: notesRoutes,
};
