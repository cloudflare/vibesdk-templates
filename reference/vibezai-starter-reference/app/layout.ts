import { html } from "hono/html";
import type { Feature } from "../shared/feature";
import type { Markup, PageProps } from "../shared/ui/render";

const APP_NAME = "My App";

interface LayoutProps extends PageProps {
  content: Markup;
  features: readonly Feature[];
}

/** The page shell around every screen: head, navigation and footer. */
export function layout({ title, content, features }: LayoutProps): Markup {
  return html`<!doctype html>
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>${title} · ${APP_NAME}</title>
        <link rel="stylesheet" href="/styles.css" />
      </head>
      <body>
        <nav class="site-nav">
          <a class="brand" href="/">${APP_NAME}</a>
          ${features.map((feature) => html`<a href="${feature.path}">${feature.title}</a>`)}
        </nav>
        <main>${content}</main>
        <footer class="site-footer">${APP_NAME}</footer>
      </body>
    </html>`;
}
