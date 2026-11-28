import { html } from "hono/html";
import { buttonLink, pageHeader, submitButton } from "../../../shared/ui/components";
import type { Markup } from "../../../shared/ui/render";
import type { Note } from "../data";
import { notesPaths } from "../paths";
import { formatDate } from "./list";

export function noteDetailScreen(note: Note): Markup {
  const actions = html`
    ${buttonLink("Edit", notesPaths.edit(note.id))}
    <form method="post" action="${notesPaths.remove(note.id)}">${submitButton("Delete", "danger")}</form>
  `;
  return html`
    ${pageHeader({ title: note.title, actions })}
    <p class="meta">Updated <time>${formatDate(note.updatedAt)}</time></p>
    <p class="note-body">${note.body}</p>
    ${buttonLink("All notes", notesPaths.list)}
  `;
}
