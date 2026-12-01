# Ledger

Manage bank accounts and move money between them, also across currencies.
Runs fully in the browser: the REST API is mocked with MSW.

**Live app:** [arnaud-eb.github.io/ledger](https://arnaud-eb.github.io/ledger/)

## Run it locally

```bash
nvm use        # Node 26
npm install
npm run dev    # http://localhost:3000
```

Data resets on every page load. The mock API adds a 100–400 ms delay on purpose.

## Run the tests

```bash
npm test                         # unit tests (Vitest)
npx playwright install chromium  # once
npm run test:e2e                 # builds, serves out/ on :3003, runs Playwright
```

E2E runs headless on desktop, plus the tests tagged `@mobile` on a phone viewport (`fr-LU`, with axe checks). To watch: `npx playwright test --ui` (click a test, tick both projects) or `npx playwright test --headed --workers=1`. These run against the current `out/`, so run `npm run build` after a change.

## Main decisions

- Next.js static export, hosted on GitHub Pages.
- MSW mock API that checks every rule again (balance, same account, amount).
- MUI with one theme file (`src/theme.ts`), see [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).
- No React Query or form library: one data hook and plain form state.

## Not done

Closing accounts, saving data between reloads, SEO.

## How AI was used

I built this with Claude Code. I made the product and technical decisions and reviewed every change before committing it.

- `AGENTS.md`: the rules the agent follows in this repo
