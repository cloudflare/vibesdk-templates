# Usage

## Rules

`RULES.md` at the project root is the rule book: where files go, how they are named, how server and browser code stay apart, how features use each other, and the clean-code rules. Read it before changing anything and follow it on every change. `features/notes` is the finished example; copy its shape for every new feature.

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

- `RULES.md`, `wrangler.jsonc`, the `tsconfig.*.json` files, `vitest.config.ts`, `eslint.config.js`, `app/index.ts`, `public/index.html`, `shared/db.ts`, `shared/client/http.ts`, `shared/testing/memory-db.ts`
- Dependencies: only pure JavaScript packages. Nothing that needs a build step, install script or binary file.
