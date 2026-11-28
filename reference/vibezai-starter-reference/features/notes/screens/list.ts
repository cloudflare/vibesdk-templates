import { html } from "hono/html";
import { buttonLink, emptyState, pageHeader } from "../../../shared/ui/components";
import type { Markup } from "../../../shared/ui/render";
import type { Note } from "../data";
import { notesPaths } from "../paths";

export function notesListScreen(notes: Note[]): Markup {
  const newNote = buttonLink("New note", notesPaths.create, "primary");
  return html`
    ${pageHeader({ title: "Notes", actions: newNote })}
    ${notes.length === 0 ? emptyState("No notes yet.", newNote) : noteList(notes)}
  `;
}

function noteList(notes: Note[]): Markup {
  return html`
    <ul class="card-list">
      ${notes.map(
        (note) => html`
          <li>
            <a class="card" href="${notesPaths.detail(note.id)}">
              <strong>${note.title}</strong>
              <time>${formatDate(note.updatedAt)}</time>
            </a>
          </li>
        `,
      )}
    </ul>
  `;
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toISOString().slice(0, 10);
}
