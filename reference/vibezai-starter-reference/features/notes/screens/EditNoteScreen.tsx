import { Loaded } from "../../../shared/ui/Loaded";
import { notesApi } from "../api";
import { notesPaths } from "../paths";
import { NoteForm } from "./NoteForm";
import { NoteMissing } from "./NoteMissing";
import { useNote } from "./use-note";

export function EditNoteScreen() {
  const note = useNote();

  return (
    <Loaded state={note}>
      {(loaded) =>
        loaded ? (
          <NoteForm
            heading="Edit note"
            initial={{ title: loaded.title, body: loaded.body }}
            cancelTo={notesPaths.detail(loaded.id)}
            save={(draft) => notesApi.update(loaded.id, draft)}
          />
        ) : (
          <NoteMissing />
        )
      }
    </Loaded>
  );
}
