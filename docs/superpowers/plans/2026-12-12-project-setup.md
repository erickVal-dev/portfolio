# Portfolio Project Setup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** An empty, deploy-ready Next.js portfolio project on Node 26 whose conventions are enforced by tools and documented for agents.

**Architecture:** Scaffold with `create-next-app` 16.5.1 (App Router, `src/`, Tailwind 4, ESLint), then layer on exact-version pinning, Prettier, an ESLint module-boundary rule, a single `check` script run by CI, and committed agent instructions. Personal standards load for Claude Code through a `CLAUDE.md` in the parent `Personal/` folder.

**Tech Stack:** Node 26.15.0, npm, Next.js 16.5.1, React 19, TypeScript 5 (strict), Tailwind CSS 4, ESLint 10, Prettier 3 + prettier-plugin-tailwindcss, GitHub Actions.

**Spec:** `docs/superpowers/specs/2026-12-12-project-setup-design.md`

## Global Constraints

- Project root: `<workspace>/portfolio`. Run `nvm use` there before any npm command.
- Node `26.15.0` in `.nvmrc`; `engines.node` = `26.x`.
- Every direct dependency pinned to an exact version (`.npmrc`: `save-exact=true`). Lockfile kept.
- TypeScript stays on 5.x (TypeScript 7 is not part of this setup).
- Never commit or push. Git is initialized only; the user authorizes the first commit.
- Do not modify global agent configuration; the only file written outside the repo is the parent workspace `CLAUDE.md`.
- Before editing framework files, read the relevant guide in `node_modules/next/dist/docs/`.
- No personal names, emails or local absolute paths in committed files.

## Review Focus

1. `next dev` rewrites the Next.js block in `AGENTS.md` → `format:check` must not start failing afterwards. Pinned in Task 3, Step 4.
2. `format:check` scanning generated files (`.next/`, `next-env.d.ts`, `package-lock.json`) → must not report them. Pinned in Task 2, Step 6.
3. A deep import into another feature's internals (`@/features/<name>/...`) → lint must fail with a message naming the public entry. Pinned in Task 2, Steps 1–4.
4. Running npm with the user's default Node 20 → install should fail fast with an engine error rather than half-work. Pinned in Task 1, Step 7.
5. CI resolving Node from `.nvmrc` → workflow must use `node-version-file: .nvmrc`; verified only once pushed (stated in final report).

---

### Task 1: Scaffold the project on Node 26

**Files:**

- Create (generator): `package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `AGENTS.md`, `README.md`, `.gitignore`, `src/app/{layout.tsx,page.tsx,globals.css}`
- Create: `.nvmrc`, `.npmrc`, `docs/superpowers/specs/2026-12-12-project-setup-design.md`, `docs/superpowers/plans/2026-12-12-project-setup.md`
- Modify: `package.json` (engines, exact versions), `.gitignore` (allow `.env.example`), `src/app/{layout.tsx,page.tsx,globals.css}`

**Interfaces:**

- Produces: npm scripts `dev`, `build`, `start` (generator); design tokens `--color-background`, `--color-foreground`, `--font-sans` in the `@theme` block of `src/app/globals.css`, exposed as Tailwind utilities `bg-background`, `text-foreground`, `font-sans`.

- [x] **Step 1: Install Node 26.15.0** — `nvm install 26.15.0`. Expected: `node -v` prints `v26.15.0`.
- [x] **Step 2: Generate the app** from `<workspace>`:
      `npx create-next-app@16.5.1 portfolio --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --agents-md --no-agent-feedback --empty --disable-git --yes`
      Keep the generated `next.config.ts` as is. Expected: install completes; `portfolio/AGENTS.md` contains the `nextjs-agent-rules` block.
- [x] **Step 3: Runtime and pinning** — write `.nvmrc` (`26.15.0`) and `.npmrc` (`save-exact=true` and `engine-strict=true`); set `engines.node` to `26.x`; re-install every dev dependency that has a range at an exact version: `@types/node@26.6.12`, `@types/react@19.3.3`, `@types/react-dom@19.3.0`, and the installed `eslint` and `typescript` (latest 5.x) versions. Expected: `grep -E '"\^|"~' package.json` prints nothing.
- [x] **Step 4: `git init`** and add `!.env.example` under the `.env*` line in `.gitignore`. No commit.
- [x] **Step 5: Placeholder page** — `layout.tsx`: metadata title `Portfolio`, description `Product-minded software engineer portfolio.`; `<html lang="en">`; body uses `bg-background text-foreground font-sans antialiased`. `globals.css`: `@theme` with the three tokens — neutral placeholder colours and a system font stack for `--font-sans` (real fonts arrive with the design). `page.tsx`: one `<main>` with an `<h1>` "Portfolio" and a one-line "Coming soon" paragraph. Read `node_modules/next/dist/docs/` on metadata first.
- [x] **Step 6: Move docs in** — copy the spec and this plan from the scratchpad into `docs/superpowers/specs/` and `docs/superpowers/plans/`.
- [x] **Step 7: Verify** — `nvm use && npm run build` succeeds on Node 26. Then `nvm exec 20 npm install --dry-run` fails with `EBADENGINE`. If it does not, remove the Review Focus claim and note it in the report instead.

### Task 2: Enforcement tooling and CI

**Files:**

- Create: `.prettierrc.json`, `.prettierignore`, `.github/workflows/checks.yml`
- Modify: `eslint.config.mjs`, `package.json` (scripts, devDependencies)

**Interfaces:**

- Consumes: generator scripts from Task 1.
- Produces: scripts `format` (`prettier --write .`), `format:check` (`prettier --check .`), `lint` (`eslint . --max-warnings=0`), `typecheck` (`next typegen && tsc --noEmit`), `check` (`npm run format:check && npm run lint && npm run typecheck && npm run build`).

- [x] **Step 1: Write the failing boundary probe** — temporary files `src/features/probe/internal.ts` (exports a constant) and `src/app/boundary-probe.ts` importing it via `@/features/probe/internal`.
- [x] **Step 2: Run** `npx eslint src/app/boundary-probe.ts`. Expected: passes (no rule yet).
- [x] **Step 3: Add the rule** in `eslint.config.mjs`: core `no-restricted-imports` with a pattern group `["@/features/*/*"]` and the message "Import from the feature's public entry (@/features/<name>), not its internals. Inside a feature, use relative imports." Severity `error`.
- [x] **Step 4: Re-run** the Step 2 command. Expected: fails with that message. Delete both probe files and `src/features/` afterwards.
- [x] **Step 5: Prettier** — install `prettier@3.10.2` and `prettier-plugin-tailwindcss@0.8.1` as exact dev dependencies. `.prettierrc.json`: `{"plugins": ["prettier-plugin-tailwindcss"], "tailwindStylesheet": "./src/app/globals.css"}`. `.prettierignore`: `.next`, `out`, `build`, `node_modules`, `package-lock.json`, `next-env.d.ts`, `AGENTS.md`. Add the five scripts above; run `npm run format` once.
- [x] **Step 6: Verify formatting rules** — put `className="text-foreground flex p-4"` on the page's `<main>`, run `npm run format:check`. Expected: fails on `page.tsx`. Run `npm run format`; expected order `flex p-4 text-foreground`; revert the probe class. Then `npm run build && npm run format:check`. Expected: passes, no generated file is listed.
- [x] **Step 7: CI** — `.github/workflows/checks.yml` on push to `main`, `pull_request` and `workflow_dispatch`; `permissions: contents: read`; steps `actions/checkout@v7`, `actions/setup-node@v7` with `node-version-file: .nvmrc` and `cache: npm`, `npm ci`, `npm run check`.
- [x] **Step 8: Verify** `npm run check`. Expected: all four stages pass.

### Task 3: Agent instructions and docs

**Files:**

- Modify: `AGENTS.md`, `README.md`
- Create: `CLAUDE.md`, `<workspace>/CLAUDE.md` (outside the repo)

**Interfaces:**

- Consumes: scripts from Task 2, tokens from Task 1.

- [x] **Step 1: `AGENTS.md`** — keep both generator blocks (`nextjs-agent-rules`, `nextjs-agent-upgrade`) unchanged at the end. Above them add sections, lean, adapted from an existing project's AGENTS.md:
  - **Project:** purpose (PM internship portfolio), stack and versions, `nvm use` first.
  - **Folder map:** the four `src/` locations and their ownership, `content/` reserved for case studies, folders only when they hold code.
  - **Module boundaries:** features expose `index.ts`; cross-feature imports only via `@/features/<name>`; relative imports must not leave the feature (lint enforces the alias case only).
  - **Styling:** Tailwind utilities; tokens only in the `@theme` block; no raw hex in components; let Prettier sort classes.
  - **Components:** server by default, small client boundaries, one substantial component per file, typed props.
  - **Accessibility, SEO, performance:** semantic landmarks, heading order, focus states, reduced motion, content in initial HTML, Next metadata, optimized images/fonts.
  - **Dependencies:** pinned; explain each new one's purpose.
  - **Workflow:** explain plan before substantial changes; stay in scope; no commit or push without authorization; update this file when architecture or commands change.
  - **Verification:** the five commands; CI runs `npm run check`; never claim a check passed without running it.
- [x] **Step 2: `CLAUDE.md`** — single line `@AGENTS.md`.
- [x] **Step 3: `README.md`** — replace generator text: one-line purpose, getting started (`nvm install`, `nvm use`, `npm ci`, `npm run dev`), command table, folder map.
- [x] **Step 4: Verify the Next.js block stays stable** — run `npm run dev` for ~10 s, request `http://localhost:3000` (expect HTTP 200 and the text "Portfolio"), stop the server, then `npm run format:check` passes and `AGENTS.md` still contains your sections plus both generator blocks.
- [x] **Step 5: Personal standards** — create `<workspace>/CLAUDE.md`: a heading, one line stating it applies to every project under this folder, then `@.agents/standards/engineering.md`. Verify the target exists: `test -f <workspace>/.agents/standards/engineering.md`.
- [x] **Step 6: Final check** — `npm run check` passes; `git status` shows only intended files, nothing staged or committed. Report: what changed, checks run, limitations (CI unverified until pushed; shared standards only reach local Claude Code sessions), and ask the user whether to make the first commit.
