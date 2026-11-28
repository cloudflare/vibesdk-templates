import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { Button, ButtonLink } from "../../../shared/ui/Button";
import { TextArea, TextField } from "../../../shared/ui/Field";
import { PageHeader } from "../../../shared/ui/PageHeader";
import { notesPaths } from "../paths";
import type { NoteDraft, NoteErrors, SaveNoteResult } from "../types";

interface NoteFormProps {
  heading: string;
  initial: NoteDraft;
  /** Where "Cancel" goes. */
  cancelTo: string;
  save: (draft: NoteDraft) => Promise<SaveNoteResult>;
}

/** The note form, shared by the new and edit screens. Opens the saved note when saving succeeds. */
export function NoteForm({ heading, initial, cancelTo, save }: NoteFormProps) {
  const navigate = useNavigate();
  const [draft, setDraft] = useState(initial);
  const [errors, setErrors] = useState<NoteErrors>({});
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    const result = await save(draft);
    setSaving(false);
    if (result.ok) navigate(notesPaths.detail(result.note.id));
    else setErrors(result.errors);
  }

  return (
    <>
      <PageHeader title={heading} />
      <form className="form" onSubmit={submit}>
        <TextField
          name="title"
          label="Title"
          value={draft.title}
          error={errors.title}
          onChange={(title) => setDraft({ ...draft, title })}
        />
        <TextArea
          name="body"
          label="Note"
          value={draft.body}
          error={errors.body}
          onChange={(body) => setDraft({ ...draft, body })}
        />
        <div className="actions">
          <Button type="submit" kind="primary" disabled={saving}>
            Save
          </Button>
          <ButtonLink to={cancelTo}>Cancel</ButtonLink>
        </div>
      </form>
    </>
  );
}
