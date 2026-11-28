/** Types shared by the server and the browser. This file holds no code that runs. */

export interface NoteInput {
  title: string;
  body: string;
}

export interface Note extends NoteInput {
  id: number;
  createdAt: number;
  updatedAt: number;
}

/** What a person typed into the note form, before it is checked. */
export type NoteDraft = NoteInput;

/** One message per field that failed its check. */
export type NoteErrors = Partial<Record<keyof NoteInput, string>>;

export type SaveNoteResult = { ok: true; note: Note } | { ok: false; errors: NoteErrors };
