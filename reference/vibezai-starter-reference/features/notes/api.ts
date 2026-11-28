import { callApi } from "../../shared/client/http";
import type { Note, NoteDraft, NoteErrors, SaveNoteResult } from "./types";

const API = "/api/notes";
const NOT_FOUND = 404;
const INVALID = 422;

/** Browser-side calls to the notes routes. */
export const notesApi = {
  async list(): Promise<Note[]> {
    return (await callApi("GET", API)).data as Note[];
  },

  /** Resolves to undefined when the note does not exist. */
  async get(id: number): Promise<Note | undefined> {
    const response = await callApi("GET", `${API}/${id}`);
    return response.status === NOT_FOUND ? undefined : (response.data as Note);
  },

  create(draft: NoteDraft): Promise<SaveNoteResult> {
    return save("POST", API, draft);
  },

  update(id: number, draft: NoteDraft): Promise<SaveNoteResult> {
    return save("PUT", `${API}/${id}`, draft);
  },

  async remove(id: number): Promise<void> {
    await callApi("DELETE", `${API}/${id}`);
  },
};

async function save(method: string, path: string, draft: NoteDraft): Promise<SaveNoteResult> {
  const response = await callApi(method, path, draft);
  if (response.status === INVALID) {
    return { ok: false, errors: (response.data as { errors: NoteErrors }).errors };
  }
  if (response.status === NOT_FOUND) throw new Error("This note no longer exists.");
  return { ok: true, note: response.data as Note };
}
