# Template Selection

The VibezAI starter. Use it for every new business app: customer lists, quotes, jobs, bookings, notes, trackers and other apps that store records and show lists, forms and detail pages.

Use when:
- The app saves data and needs add, view, edit and delete screens
- The app will grow feature by feature

Avoid when:
- The request is a slide deck or a purely static page with no data

Built with:
- Hono server routes inside one `App` Durable Object, screens rendered on the server with `hono/html`
- The app's own SQLite database, Zod validation, plain CSS
- One folder per feature under `features/`, each with a public `index.ts`
