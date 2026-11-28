import type { HtmlEscapedString } from "hono/utils/html";

/** Escaped HTML produced by the `html` tag from "hono/html". */
export type Markup = HtmlEscapedString | Promise<HtmlEscapedString>;

export interface PageProps {
  /** Shown in the browser tab. */
  title: string;
}

declare module "hono" {
  interface ContextRenderer {
    (content: Markup, props: PageProps): Response | Promise<Response>;
  }
}
