# Usage

## Layout

```
app/        App shell: entry point, feature list, page layout, home and not-found screens
auth/       Sign-in check that runs before every feature route
shared/     Code any feature may use: database type, form and validation helpers, UI parts
features/   One folder per feature
public/     Static files served as-is (styles.css)
```

A feature folder holds everything for that feature:

```
features/notes/
  index.ts        Public file. The only file other code may import.
  data.ts         Zod schema, types, table and SQL
  logic.ts        Rules and operations, no HTTP and no HTML
  routes.ts       Server routes
  paths.ts        The feature's URLs
  screens/        One file per screen
  notes.test.ts   Tests
```

`features/notes` is the finished example. Copy its shape for every new feature.

## Rules

- Other features and the app shell import a feature only through `features/<name>/index.ts`. The linter rejects deeper imports.
- Inside a feature, files import each other with relative paths.
- The app shell, sign-in and shared UI stay outside `features/`. Code used by two features moves to `shared/`.
- Every export in a feature's `index.ts` has a one-line comment: what it does, what it changes, who may call it.
- Files stay under 300 lines and functions under 50. No `any`, no `console` calls, no dead code.

## Adding a feature

1. Create `features/<name>/` with the same files as `features/notes/`.
2. Export a `Feature` object from its `index.ts` (`name`, `title`, `path`, `migrate`, `routes`).
3. Add it to the list in `app/features.ts`. That mounts its routes and adds it to the navigation.

## Screens

- Screens run on the server and return HTML built with the `html` tag from `hono/html`, which escapes every value. Do not use JSX and do not add a browser build step.
- Routes return a screen with `c.render(screen, { title })`. The app shell wraps it in the layout.
- Build screens from the parts in `shared/ui/components.ts` before writing new markup. Add new shared parts there.
- Use root-relative links, form actions and redirects (`/notes/3`). The platform adjusts them for previews.
- Changes are made with HTML forms that post to a route, then redirect. A failed form is shown again with status 422, the typed values and the field errors.

## Data

- Storage is the app's own SQLite database, passed in as `db` (`shared/db.ts`). Run one statement per `db.exec` call.
- `migrate` runs on every start. Use `CREATE TABLE IF NOT EXISTS`.
- Check input with a Zod schema in `data.ts`. Do not declare databases, KV, R2 or Durable Objects in `wrangler.jsonc`.

## Tests

- Tests live in the feature folder and use `createMemoryDatabase()` from `shared/testing/memory-db.ts`.
- Test the logic directly and the routes with `routes.request(path)`.
- `bun run test`, `bun run typecheck` and `bun run lint` must pass.

## Do not change

- `wrangler.jsonc`, `tsconfig.json`, `eslint.config.js`, `app/index.ts`, `shared/db.ts`, `shared/testing/memory-db.ts`
- Dependencies: only pure JavaScript packages. Nothing that needs a build step, install script or binary file.
