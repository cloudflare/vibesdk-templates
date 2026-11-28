import { html } from "hono/html";
import type { Markup } from "./render";

type ButtonKind = "primary" | "secondary" | "danger";

interface PageHeaderProps {
  title: string;
  actions?: Markup;
}

interface FieldProps {
  name: string;
  label: string;
  value: string;
  error?: string;
}

interface TextAreaProps extends FieldProps {
  rows?: number;
}

export function pageHeader({ title, actions }: PageHeaderProps): Markup {
  return html`
    <header class="page-header">
      <h1>${title}</h1>
      <div class="actions">${actions}</div>
    </header>
  `;
}

export function buttonLink(label: string, href: string, kind: ButtonKind = "secondary"): Markup {
  return html`<a class="button ${kind}" href="${href}">${label}</a>`;
}

export function submitButton(label: string, kind: ButtonKind = "primary"): Markup {
  return html`<button class="button ${kind}" type="submit">${label}</button>`;
}

export function textField({ name, label, value, error }: FieldProps): Markup {
  return html`
    <label class="field">
      <span>${label}</span>
      <input type="text" name="${name}" value="${value}" aria-invalid="${Boolean(error)}" />
      ${fieldError(error)}
    </label>
  `;
}

export function textArea({ name, label, value, error, rows = 8 }: TextAreaProps): Markup {
  return html`
    <label class="field">
      <span>${label}</span>
      <textarea name="${name}" rows="${rows}" aria-invalid="${Boolean(error)}">${value}</textarea>
      ${fieldError(error)}
    </label>
  `;
}

export function emptyState(message: string, action: Markup): Markup {
  return html`
    <div class="empty-state">
      <p>${message}</p>
      ${action}
    </div>
  `;
}

function fieldError(error: string | undefined): Markup {
  return error ? html`<small class="field-error">${error}</small>` : html``;
}
