import { useParams } from "react-router";
import { useLoad, type LoadState } from "../../../shared/client/use-load";
import { notesApi } from "../api";
import type { Note } from "../types";

/** Loads the note named by the `:id` part of the current path. The data is undefined when no such note exists. */
export function useNote(): LoadState<Note | undefined> {
  const id = Number(useParams().id);
  return useLoad(() => (Number.isInteger(id) ? notesApi.get(id) : Promise.resolve(undefined)), id);
}
