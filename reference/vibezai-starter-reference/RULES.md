# App rules

Every VibezAI app follows these rules. Read them before changing anything. Rules marked (lint) are checked by `bun run lint`, and a lint failure is a broken build.

## Where files go

```
app/        Wiring only: server entry, browser entry, the two feature lists, layout, home and not-found screens
auth/       The sign-in check that runs before every server route
shared/     Server code any feature may use
  client/   Browser helpers: callApi, useLoad, the ClientFeature type
  ui/       Shared React components
  testing/  Test helpers
features/   One folder per feature
public/     Static files served as they are: index.html, styles.css, images
```

- Anything the user can see or save belongs to a feature: its screens, routes, tables and checks all live in `features/<name>/`.
- `app/` holds no feature code. A new feature is added by one line in `app/features.server.ts` and one in `app/features.client.ts`.
- Code that two features need moves to `shared/` (server), `shared/client/` (browser helpers) or `shared/ui/` (components). Never copy it.
- `public/` holds no scripts. React screens are compiled by the platform from `app/client.tsx`.
- Tests sit next to the code they test.

Every feature folder has the same files. `features/notes` is the finished example; copy its shape.

```
index.ts       Server public file: the only file other server code may import
client.ts      Browser public file: the only file other browser code may import
types.ts       Shapes used by both sides. Types only, no code that runs
data.ts        Server: Zod schema, table and SQL
logic.ts       Server: rules and operations, no HTTP
routes.ts      Server: JSON routes, mounted at /api/<name>
api.ts         Browser: calls to those routes
paths.ts       Browser: the feature's screen paths
screens/       Browser: one React screen per file, plus its tests
<name>.test.ts Server tests
```

## How files are named

- Feature folders are lowercase, plural and kebab-case: `features/job-quotes`.
- React components are PascalCase `.tsx`. Screens end in `Screen`: `QuoteListScreen.tsx`.
- Every other file is kebab-case `.ts`: `format-date.ts`, `use-quote.ts`. Hooks start with `use`.
- Tests are `<name>.test.ts` or `<name>.test.tsx`.
- Tables and columns are snake_case (`job_quotes`, `created_at`). TypeScript fields are camelCase (`createdAt`). `data.ts` converts between them in one place.
- A feature's exports start with its name: `quotesFeature`, `quotesScreens`, `quotesApi`, `quotesPaths`, `createQuotesService`.

## Server code never goes in the browser (lint)

- Browser files are every `.tsx` file, a feature's `client.ts`, `api.ts` and `paths.ts`, `shared/client/` and `app/features.client.ts`.
- Browser files never import `data.ts`, `logic.ts`, `routes.ts`, a feature's `index.ts`, `auth/`, `shared/db.ts`, `shared/feature.ts`, `shared/json.ts`, `shared/validation.ts`, `hono`, `zod` or `cloudflare:*`. They may use `import type`.
- The browser talks to the server only through the feature's `api.ts`, which uses `callApi`. Never call `fetch` with a hard-coded path: previews run under a path prefix that `callApi` handles.
- The server decides what is valid. A rejected save answers 422 with `{ errors }`, and the form shows each message under its field.
- Keys and secrets never go in browser code or in any committed file.

## Features use each other only through their public files (lint)

- `index.ts` is a feature's public server file and `client.ts` its public browser file. Nothing else in the folder may be imported from outside it.
- Server code imports another feature as `../<name>`. Browser code imports it as `../<name>/client`.
- Inside a feature, files import each other with relative paths.
- Export only what other code needs. Everything else stays private to the folder.
- Every export in `index.ts` and `client.ts` has a one-line comment: what it does, what it changes, and who may call it.
- A feature never reads or writes another feature's tables. It calls that feature's service.
- No import cycles. If two features need each other, move the shared part to `shared/` or to a new feature.

## Clean code, in our words

### Names
- A name says what the thing is or does: `unpaidInvoices`, not `data`, `list2` or `tmp`.
- Functions are verbs (`createQuote`), true-or-false values read as questions (`isPaid`, `hasItems`), everything else is a noun.
- One word per idea, everywhere. If the user says "customer", the screen, route, table and type all say customer.
- No abbreviations except `id`, `url` and `api`. A one-letter name is fine only in a loop of a few lines.

### Functions
- Under 50 lines (lint), and most under 20. One job each: if describing it needs "and", split it.
- Three parameters at most. Beyond that, pass one object.
- No true/false parameter that switches what a function does. Write two functions.
- Return early on bad input instead of nesting. No more than three levels of indentation inside a function.

### Comments
- Code says how. A comment says why, or states a rule the code cannot show.
- If a block needs a comment to explain what it does, turn it into a function with that name.
- No commented-out code, no TODOs, no notes about what changed. Git keeps the history.

### Layout
- Files under 300 lines (lint). Split by job before they get close.
- A file reads top to bottom: imports, constants, exports, then the private helpers they use.
- One exported component per `.tsx` file. Small private parts may sit below it.
- Numbers and status codes get named constants: `const INVALID = 422`.

### Design
- Each file has one job: `data.ts` stores, `logic.ts` decides, `routes.ts` speaks HTTP, `api.ts` calls the server, screens show things.
- `logic.ts` knows nothing about HTTP. `routes.ts` holds no business rules. Screens hold no rules beyond what to show.
- Reuse before writing: `shared/ui/`, `useLoad`, `Loaded`, `callApi`, and the notes feature's patterns.
- Pass in what a function depends on (`db`, `now`) instead of reaching for globals, so tests can swap it.
- Add an npm package only when the starter cannot do the job, and only a pure JavaScript one.

### Objects and data
- Data shapes are plain types in `types.ts`. Services are plain objects returned by a `create...` function. `App` is the only class.
- Check every input once, at the edge, with the Zod schema in `data.ts`. Past that point, trust the type.
- Expected failures are results, not exceptions: `{ ok: false, errors }` for a rejected save, `undefined` for a missing record. Throw only for bugs.
- No `any` (lint). Use `unknown` and narrow it.
- Never change an argument in place. Return a new value.

### Tests
- Every feature ships server tests (`<name>.test.ts`) and screen tests (`screens/<name>-screens.test.tsx`).
- Test what the user would notice: a save that works, a save that is rejected with a message, a missing record, a screen that shows the data.
- One behaviour per test, named as a sentence: "rejects a quote without a customer".
- Server tests use `createMemoryDatabase()`. Screen tests start with `// @vitest-environment jsdom` and stub `fetch`. No network, and pass a fixed `now` instead of the real clock.
- Each test builds its own data and passes on its own.
- A bug fix starts with a test that fails without the fix.
- `bun run test`, `bun run typecheck` and `bun run lint` pass before every deploy.

### Warning signs
Stop and fix the design when you see:
- A file close to 300 lines or a function close to 50.
- The same lines in two places.
- An import that reaches inside another feature's folder, or a comment that turns a lint rule off.
- `any`, a type cast that only silences the compiler, `console` calls, or commented-out code.
- A screen that calls `fetch`, runs SQL or makes business decisions.
- A small change that needs edits in many features.
- Names like `data`, `info`, `manager`, `helper` or `utils`.
- A test that is hard to write. The code under it is doing too much.
