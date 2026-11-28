import { useNavigate } from "react-router";
import { Button, ButtonLink } from "../../../shared/ui/Button";
import { Loaded } from "../../../shared/ui/Loaded";
import { PageHeader } from "../../../shared/ui/PageHeader";
import { notesApi } from "../api";
import { notesPaths } from "../paths";
import type { Note } from "../types";
import { formatDate } from "./format-date";
import { NoteMissing } from "./NoteMissing";
import { useNote } from "./use-note";

export function NoteDetailScreen() {
  const note = useNote();

  return <Loaded state={note}>{(loaded) => (loaded ? <NoteDetail note={loaded} /> : <NoteMissing />)}</Loaded>;
}

function NoteDetail({ note }: { note: Note }) {
  const navigate = useNavigate();

  async function remove() {
    await notesApi.remove(note.id);
    navigate(notesPaths.list);
  }

  const actions = (
    <>
      <ButtonLink to={notesPaths.edit(note.id)}>Edit</ButtonLink>
      <Button kind="danger" onClick={remove}>
        Delete
      </Button>
    </>
  );

  return (
    <>
      <PageHeader title={note.title} actions={actions} />
      <p className="meta">
        Updated <time>{formatDate(note.updatedAt)}</time>
      </p>
      <p className="note-body">{note.body}</p>
      <ButtonLink to={notesPaths.list}>All notes</ButtonLink>
    </>
  );
}
