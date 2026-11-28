# Usage

## Layout

```
app/        App shell: server entry, browser entry, feature lists, layout, home and not-found screens
auth/       Sign-in check that runs before every server route
shared/     Code any feature may use
  client/   Browser helpers: API calls, data loading, feature type
  ui/       Shared React components
features/   One folder per feature
public/     Static files served as-is (index.html, styles.css)
```

A feature folder holds everything for that feature:

```
features/notes/
  index.ts        Public server file. The only file other server code may import.
  client.ts       Public browser file. The only file other browser code may import.
  types.ts        Types shared by server and browser. No code that runs.
  data.ts         Server: Zod schema, table and SQL
  logic.ts        Server: rules and operations, no HTTP
  routes.ts       Server: JSON routes, mounted at /api/notes
  api.ts          Browser: calls to those routes
  paths.ts        Browser: the feature's screen paths
  screens/        Browser: one React component per screen
  notes.test.ts   Server tests
  screens/notes-screens.test.tsx   Screen tests
```

`features/notes` is the finished example. Copy its shape for every new feature.

## Rules

- Server code never goes in the browser. Browser files (`.tsx`, `api.ts`, `client.ts`, `shared/client/`) must not import `data.ts`, `logic.ts`, `routes.ts`, `index.ts`, `hono`, `zod`, `auth/` or `shared/db.ts`. They may use `import type`. The linter rejects anything else.
- Other code imports a feature only through `index.ts` (server) or `client.ts` (browser). The linter rejects deeper imports.
- Inside a feature, files import each other with relative paths.
- The app shell, sign-in and shared UI stay outside `features/`. Code used by two features moves to `shared/`.
- Every export in `index.ts` and `client.ts` has a one-line comment: what it does, what it changes, who may call it.
- Files stay under 300 lines and functions under 50. No `any`, no `console` calls, no dead code.

## Adding a feature

1. Create `features/<name>/` with the same files as `features/notes/`.
2. Export a `ServerFeature` from `index.ts` and add it to `app/features.server.ts`. That creates its tables and mounts its routes at `/api/<name>`.
3. Export a `ClientFeature` from `client.ts` and add it to `app/features.client.ts`. That adds its screens and its navigation link.

## Screens

- Screens are React components. The platform compiles `app/client.tsx` and everything it imports into `/app/client.js`. There is no build step to run and no JSX setup to change.
- Use `Link` and `useNavigate` from `react-router` for navigation, with root-relative paths such as `/notes/3`.
- Load data with `useLoad` and show it with `Loaded`. Call the server only through the feature's `api.ts`, which uses `callApi` from `shared/client/http.ts`. Never call `fetch` with a hard-coded path: previews run under a path prefix that `callApi` handles.
- Build screens from the components in `shared/ui/` before writing new markup. Add new shared components there.
- Checks run on the server. A failed save answers 422 with `{ errors }`, and the form shows each message under its field.

## Data

- Storage is the app's own SQLite database, passed in as `db` (`shared/db.ts`). Run one statement per `db.exec` call.
- `migrate` runs on every start. Use `CREATE TABLE IF NOT EXISTS`.
- Check input with a Zod schema in `data.ts`. Do not declare databases, KV, R2 or Durable Objects in `wrangler.jsonc`.

## Tests

- Server tests use `createMemoryDatabase()` from `shared/testing/memory-db.ts`. Test the logic directly and the routes with `routes.request(path)`.
- Screen tests start with `// @vitest-environment jsdom`, stub `fetch`, and render the feature's screens in a memory router.
- `bun run test`, `bun run typecheck` and `bun run lint` must pass.

## Do not change

- `wrangler.jsonc`, the `tsconfig.*.json` files, `vitest.config.ts`, `eslint.config.js`, `app/index.ts`, `public/index.html`, `shared/db.ts`, `shared/client/http.ts`, `shared/testing/memory-db.ts`
- Dependencies: only pure JavaScript packages. Nothing that needs a build step, install script or binary file.
