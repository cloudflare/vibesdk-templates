import { Link } from "react-router";
import { useLoad } from "../../../shared/client/use-load";
import { ButtonLink } from "../../../shared/ui/Button";
import { EmptyState } from "../../../shared/ui/EmptyState";
import { Loaded } from "../../../shared/ui/Loaded";
import { PageHeader } from "../../../shared/ui/PageHeader";
import { notesApi } from "../api";
import { notesPaths } from "../paths";
import type { Note } from "../types";
import { formatDate } from "./format-date";

export function NotesListScreen() {
  const notes = useLoad(notesApi.list, "all");
  const newNote = (
    <ButtonLink to={notesPaths.create} kind="primary">
      New note
    </ButtonLink>
  );

  return (
    <>
      <PageHeader title="Notes" actions={newNote} />
      <Loaded state={notes}>
        {(list) => (list.length === 0 ? <EmptyState message="No notes yet." /> : <NoteList notes={list} />)}
      </Loaded>
    </>
  );
}

function NoteList({ notes }: { notes: Note[] }) {
  return (
    <ul className="card-list">
      {notes.map((note) => (
        <li key={note.id}>
          <Link className="card" to={notesPaths.detail(note.id)}>
            <strong>{note.title}</strong>
            <time>{formatDate(note.updatedAt)}</time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
