# AGENTS.md

Rules for coding agents working in this repo.

## Project

Ledger is a small web app to manage bank accounts and move money between them.
Users can create accounts, transfer funds between any two different accounts (also across currencies) and see the history of transfers.
There is no login. The backend is mocked with MSW and runs in the browser.

## Stack

- Next.js (App Router)
- React + TypeScript
- MUI for UI components, styled only through `src/theme.ts`
- MSW for the mock REST API
- Zod for validation, shared by forms and mock API
- Vitest for unit tests, Playwright for end-to-end tests
- ESLint for linting, Prettier for formatting
- npm, Node 26 (see `.nvmrc`)

## Commands

```bash
npm install
npm run dev          # start the app on http://localhost:3000
npm run build        # static build into out/
npm run lint
npm run format       # Prettier (write)
npm run format:check # Prettier (check, used in CI)
npm run typecheck
npm test             # unit tests (Vitest)
npm run test:e2e     # end-to-end tests (Playwright)
```

Run `format`, `lint`, `typecheck` and `test` before saying a task is done.

## Folder structure

```
src/
├── app/                 routes: layout, Accounts (/), Transfers (/transfers)
├── components/
│   ├── ui/              shared components used by more than one screen
│   ├── accounts/        components only used by the accounts feature
│   └── transfers/       components only used by the transfers feature
├── hooks/               data hooks (useAccounts, useTransfers)
├── lib/                 plain TypeScript: money, fx, format, schemas, types, api client
├── mocks/               MSW handlers, in-memory db, seed data
└── theme.ts             MUI theme: all design tokens and component styles
e2e/                     Playwright tests
docs/                    plan, design system, decisions
```

## Code rules

- No comments in the code. Use clear names instead.
- TypeScript strict mode. No `any`, no `as` casts to silence errors, no `!` non-null assertions.
- One component per file. File name = component name in PascalCase. Named exports only.
- Import with the `@/` alias, not long relative paths.
- The React Compiler handles memoization. Do not write `useMemo`, `useCallback` or `React.memo` unless a measured problem needs it.
- Add `'use client'` only to files that need it (state, effects, browser APIs, MUI).
- The mock API returns error codes. Map codes to user messages in one place.
- Keep business rules in `src/lib/` as pure functions with no React. Unit test them.
- Format money and dates only with `Intl` in the user's locale. No date or money library.
- One shared component per UI pattern. Reuse before you create.
- Style through the theme. No hard-coded colors, sizes or fonts in components.
- Keep `src/theme.ts` as one file while it stays readable (about 300 lines). Past that, split it into `src/theme/` (`palette.ts`, `typography.ts`, `components.ts`, `index.ts`), still exporting one `theme`.
- Use native HTML: `<button>`, `<a>`, `<label>`, `<table>`, `<ul>`, native `<select>`. Never put click handlers on a `div` or `span`.
- Keep client JavaScript small. Do not add a dependency for something a few lines of code can do. Ask before adding any new package.
- Load dialogs with `next/dynamic` so their code is only loaded when opened.
