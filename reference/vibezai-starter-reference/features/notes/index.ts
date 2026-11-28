import type { Feature } from "../../shared/feature";
import { migrateNotes } from "./data";
import { notesPaths } from "./paths";
import { notesRoutes } from "./routes";

/** A saved note. Read-only shape; any feature may use it. */
export type { Note } from "./data";

/** Reads and changes notes in the app's database. Any server code may call it. */
export { createNotesService, type NotesService } from "./logic";

/** Mounts the notes screens at /notes and creates the notes table. Only the app shell uses it. */
export const notesFeature: Feature = {
  name: "notes",
  title: "Notes",
  path: notesPaths.list,
  migrate: migrateNotes,
  routes: notesRoutes,
};
