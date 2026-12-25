# Toolchain: bun + biome + fallow

Status: ready-for-agent
Depends on: none — lands first; every other revive spec assumes this toolchain.

## Problem Statement

As a developer working on Space Runner today, I'm stuck on a 2020-era toolchain: yarn + webpack 4 + ts-loader, eslint (airbnb-base) + prettier for quality, husky pre-commit hooks, and TypeScript 3.9. This makes the dev loop slow, the prod build fragile (the webpack configs point at `./src/scripts/App.ts` while the file on disk is `src/scripts/app.ts` — it only resolves on case-insensitive filesystems), there is no test runner, and code quality needs two slow tools instead of one fast one. I can't iterate quickly on the game revamp.

## Solution

Replace the entire toolchain with bun + biome + fallow in one migration: `bun install` becomes the package manager (yarn.lock removed), `bun build` replaces both webpack configs (dev server + prod static bundle), `bun test` becomes the test runner, biome replaces eslint + prettier (lint and format in one fast tool), and fallow adds dead-code, duplication, and complexity analysis. The output stays a static `dist/` bundle served by `index.html`, so GitHub Pages deployment is unchanged. A single `bun run quality` command (biome check + fallow) replaces `yarn quality`; husky is removed.

## User Stories

1. As a developer, I want to install dependencies with `bun install`, so that installs are fast and one tool maintains the lockfile.
2. As a developer, I want `bun run dev` to serve the game with hot reload, so that I can iterate without a webpack dev server.
3. As a developer, I want `bun run build` to produce the same static bundle the game loads today, so that GitHub Pages deployment keeps working unchanged.
4. As a developer, I want a production build flag that minifies the bundle, so that the shipped game stays small.
5. As a developer, I want `bun run quality` to lint, format-check, and dead-code-check in one command, so that I have a single fast quality gate.
6. As a developer, I want biome to format and lint my code, so that I get Prettier-style formatting and ESLint-style checks from one fast tool.
7. As a developer, I want fallow to flag unused exports, files, and dependencies, so that dead code from the revamp doesn't accumulate.
8. As a developer, I want `bun test` to run unit tests, so that game logic can be verified without a browser.
9. As a maintainer, I want a type-check command, so that TypeScript errors are caught even though bun transpiles without checking types.
10. As a maintainer, I want the license in package.json to say MIT, so that it matches LICENSE.md and the readme (PRODUCT.md flags the current ISC mismatch).
11. As a contributor, I want the old eslint/prettier/husky configs removed, so that there is exactly one quality toolchain and no conflicting configs.
12. As a developer on a case-sensitive filesystem, I want the build to work regardless of file casing, so that the `App.ts`/`app.ts` mismatch can never break a build again.

## Implementation Decisions

- bun replaces yarn wholesale: `yarn.lock` removed, `bun.lock` added; every script runs under bun.
- `bun build` replaces `webpack.config.js` and `webpack.config.prod.js` (both deleted). The dev script serves the app with bun's built-in dev server; the build script emits the static bundle into `dist/` alongside the existing assets. The `index.html` + `dist/` output layout is unchanged so GitHub Pages keeps working.
- biome replaces eslint + prettier: `.eslintrc.json`, `.prettierrc.json`, `.prettierignore`, and all eslint/prettier packages (including airbnb-base) are removed. A single biome config carries formatting (match the current 2-space/quote conventions as closely as biome defaults allow) and linting (recommended ruleset).
- fallow is added for dead-code, duplication, and dependency analysis; its entry point is the game's script entry. Findings from the first fallow run are cleaned up or explicitly justified in the same change — no backlog of warnings.
- husky is removed; no pre-commit hook lands in this change. The quality gate is `bun run quality`, run manually or by agents. Hook automation is out of scope.
- TypeScript stays a dev dependency for type-checking only (`bun run typecheck` → `tsc --noEmit`); bun transpiles TS natively at build time.
- `bun test` is wired up; the first tests cover the existing pure logic (score sorting, leaderboard selection, readable-date formatting) to prove the test seam before the 3D rewrite replaces the game code.
- `package.json` license corrected ISC → MIT.
- The readme "Built With" section is updated to reflect bun/biome/fallow.

## Testing Decisions

- Good tests verify external behavior of pure functions (sorting, score selection, date formatting), not implementation details.
- The existing pure helpers are covered with `bun test`; the toolchain spec establishes the convention: tests live nearest the module, one test file per module.
- No prior art exists in the repo for tests; this spec creates it.
- The build itself is verified by loading the built `index.html` in a browser and playing one Run (manual checklist, not automated).

## Out of Scope

- Any gameplay, visual, or audio change.
- CI pipeline work (the repo has no CI; AGENTS.md defers CI until the first develop→main PR).
- Pre-commit hook automation.
- Migrating game logic to the 3D architecture (the 3D spec owns that).

## Further Notes

- This spec merges the maintainer's two tasks ("switch to bun" + "biome/fallow/bun instead of eslint/prettier") because the biome/fallow scripts only make sense inside bun scripts — splitting them would create an artificial dependency.
- The known `App.ts` vs `app.ts` build bug disappears with webpack removal; no separate fix is needed.
- The bugs-audit and perf-audit tasks were dropped by maintainer decision (the 3D rewrite supersedes them); their findings become forbidden-pattern rules inside the 3D spec instead.
