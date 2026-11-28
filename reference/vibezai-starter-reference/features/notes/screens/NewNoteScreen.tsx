import { notesApi } from "../api";
import { notesPaths } from "../paths";
import { NoteForm } from "./NoteForm";

const EMPTY_DRAFT = { title: "", body: "" };

export function NewNoteScreen() {
  return <NoteForm heading="New note" initial={EMPTY_DRAFT} cancelTo={notesPaths.list} save={notesApi.create} />;
}
