import { html } from "hono/html";
import { buttonLink, pageHeader, submitButton, textArea, textField } from "../../../shared/ui/components";
import type { Markup } from "../../../shared/ui/render";
import type { NoteDraft, NoteErrors } from "../logic";

interface NoteFormProps {
  heading: string;
  /** Where the form posts to. */
  action: string;
  /** Where "Cancel" goes. */
  cancelHref: string;
  draft: NoteDraft;
  errors?: NoteErrors;
}

export function noteFormScreen({ heading, action, cancelHref, draft, errors = {} }: NoteFormProps): Markup {
  return html`
    ${pageHeader({ title: heading })}
    <form class="form" method="post" action="${action}">
      ${textField({ name: "title", label: "Title", value: draft.title, error: errors.title })}
      ${textArea({ name: "body", label: "Note", value: draft.body, error: errors.body })}
      <div class="actions">${submitButton("Save")} ${buttonLink("Cancel", cancelHref)}</div>
    </form>
  `;
}
