import type { ClientFeature } from "../../shared/client/feature";
import { notesPaths } from "./paths";
import { EditNoteScreen } from "./screens/EditNoteScreen";
import { NewNoteScreen } from "./screens/NewNoteScreen";
import { NoteDetailScreen } from "./screens/NoteDetailScreen";
import { NotesListScreen } from "./screens/NotesListScreen";

/** Browser calls to the notes routes. Any browser code may use them. */
export { notesApi } from "./api";

/** The notes screens and their paths under /notes. Only the app shell uses it. */
export const notesScreens: ClientFeature = {
  name: "notes",
  title: "Notes",
  path: notesPaths.list,
  screens: [
    { path: notesPaths.list, screen: NotesListScreen },
    { path: notesPaths.create, screen: NewNoteScreen },
    { path: notesPaths.detail(":id"), screen: NoteDetailScreen },
    { path: notesPaths.edit(":id"), screen: EditNoteScreen },
  ],
};
