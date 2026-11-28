import { html } from "hono/html";
import type { Feature } from "../shared/feature";
import { buttonLink, pageHeader } from "../shared/ui/components";
import type { Markup } from "../shared/ui/render";

export function homeScreen(features: readonly Feature[]): Markup {
  return html`
    ${pageHeader({ title: "Home" })}
    <ul class="card-list">
      ${features.map((feature) => html`<li><a class="card" href="${feature.path}">${feature.title}</a></li>`)}
    </ul>
  `;
}

export function notFoundScreen(): Markup {
  return html`
    ${pageHeader({ title: "Page not found" })}
    <p>That page does not exist.</p>
    ${buttonLink("Back to home", "/")}
  `;
}
