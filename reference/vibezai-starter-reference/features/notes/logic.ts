import type { Database } from "../../shared/db";
import { toFieldErrors, type FieldErrors } from "../../shared/validation";
import { createNotesStore, noteInputSchema, type Note, type NoteInput } from "./data";

/** What a person typed into the note form, before it is checked. */
export type NoteDraft = Record<keyof NoteInput, string>;

export type NoteErrors = FieldErrors<keyof NoteInput>;

export type SaveNoteResult = { ok: true; note: Note } | { ok: false; errors: NoteErrors };

export type NotesService = ReturnType<typeof createNotesService>;

export const EMPTY_NOTE_DRAFT: NoteDraft = { title: "", body: "" };

type Checked = { ok: true; input: NoteInput } | { ok: false; errors: NoteErrors };

export function createNotesService(db: Database, now: () => number = Date.now) {
  const store = createNotesStore(db);

  return {
    list: (): Note[] => store.list(),
    get: (id: number): Note | undefined => store.find(id),
    remove: (id: number): boolean => store.remove(id),

    create(draft: NoteDraft): SaveNoteResult {
      const checked = checkDraft(draft);
      if (!checked.ok) return checked;
      return { ok: true, note: store.insert(checked.input, now()) };
    },

    /** Returns undefined when the note does not exist. */
    update(id: number, draft: NoteDraft): SaveNoteResult | undefined {
      const checked = checkDraft(draft);
      if (!checked.ok) return checked;
      const note = store.update(id, checked.input, now());
      return note ? { ok: true, note } : undefined;
    },
  };
}

function checkDraft(draft: NoteDraft): Checked {
  const parsed = noteInputSchema.safeParse(draft);
  if (parsed.success) return { ok: true, input: parsed.data };
  return { ok: false, errors: toFieldErrors(parsed.error) };
}
