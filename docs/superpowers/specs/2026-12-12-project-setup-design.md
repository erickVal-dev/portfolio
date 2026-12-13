# Portfolio — Project Setup Design

Date: 2026-12-12 · Status: implemented

## Intent

A personal portfolio for a software engineer applying to a product management
internship (career switch). This first stage sets up an empty, deploy-ready
project whose conventions are enforced from day one, so coding agents follow
them without being reminded. Content and visual design come in later stages,
once the internship posting and CV are provided.

## Goals

- Next.js project that builds and runs locally on Node 26.
- Conventions enforced by tools where possible (format, lint, types, build), with
  one `check` command that CI also runs.
- Agent instructions that every tool can read (`AGENTS.md`), loaded by Claude Code
  (`CLAUDE.md`), and committed with the code.
- Personal engineering standards loaded automatically for Claude Code across all
  personal projects, without touching work-related global configuration.

## Non-goals (this stage)

- Visual design, real content, analytics, deployment, GitHub repository.

## Anti-goals

- Generic, template-looking UI (the site itself is a product-taste signal).
- Rules that exist only as prose when a tool could enforce them.
- Personal paths or work references inside committed files.

## Constraints

- Location: `<workspace>/portfolio`, where `<workspace>` is the local parent
  folder that holds personal projects.
- Do not modify global agent configuration; the only file written outside the
  repo is the parent workspace `CLAUDE.md`.
- Do not commit or push without explicit authorization.
- Next.js 16 differs from older versions: read `node_modules/next/dist/docs/`
  before writing framework code.

## Approaches considered

| Decision    | Options                                                                                                   | Chosen          | Why                                                                                                        |
| ----------- | --------------------------------------------------------------------------------------------------------- | --------------- | ---------------------------------------------------------------------------------------------------------- |
| Framework   | Next.js · plain React (Vite SPA)                                                                          | Next.js         | Real HTML for crawlers and link previews (recruiters share links), fast mobile loads, image/font handling  |
| Hosting     | Vercel · Firebase Hosting / App Hosting                                                                   | Vercel (later)  | Zero-config for Next.js, branch previews, free Hobby plan with no card and no overage billing              |
| Database    | Firestore · none                                                                                          | None            | All content is static; Markdown files in the repo are versioned and free                                   |
| Styling     | Tailwind · CSS Modules · Material UI                                                                      | Tailwind 4      | Fast responsive work, consistent scale; MUI rejected for its stock look and weight                         |
| Analytics   | PostHog · Vercel Web Analytics                                                                            | PostHog (later) | Custom events (CV download, case-study completion) give a funnel to discuss in interviews; cookieless mode |
| Agent rules | Git-ignored AGENTS.md + symlinks · committed AGENTS.md + CLAUDE.md, shared standards via parent CLAUDE.md | Committed       | Works for fresh clones and cloud agents; versioned with the code                                           |

## Decisions

- **Runtime:** Node 26.15.0 (current LTS) via `.nvmrc`; `engines.node` `26.x`.
  Vercel supports 26 as its default.
- **Stack:** Next.js 16.5 App Router, React 19, strict TypeScript, Tailwind 4, npm.
- **Dependencies:** exact versions (`.npmrc` `save-exact=true`); lockfile committed.
- **Layout:** `src/` with `@/*` alias. Folder map: `src/app/` (routes, composition),
  `src/features/<feature>/` (feature UI, logic, data), `src/components/ui/`
  (cross-feature primitives), `src/lib/` (shared infrastructure, named by
  responsibility). Folders are created only when they hold real code.
- **Design tokens:** Tailwind 4 `@theme` block in `src/app/globals.css`; semantic
  names; placeholder values until the design stage.
- **Formatting:** Prettier + `prettier-plugin-tailwindcss` (class ordering).
- **Module boundaries:** ESLint built-in `no-restricted-imports` blocks importing
  another feature's internals (only its public entry point).
- **Scripts:** `format`, `format:check`, `lint` (zero warnings), `typecheck`,
  `build`, `check` (format:check + lint + typecheck + build).
- **CI:** GitHub Actions runs `npm ci` and `npm run check` on pushes to `main` and PRs.
- **Agent instructions:** committed `AGENTS.md` (stack, folder map, Tailwind/token
  rules, accessibility/SEO/performance, workflow, commands), adapted from
  an existing project's; committed `CLAUDE.md` containing `@AGENTS.md`. Keep Next.js's
  auto-generated agent block intact.
- **Shared standards:** `<workspace>/CLAUDE.md` (outside the
  repo) imports `.agents/standards/engineering.md`. Applies to every Claude Code
  session under `Personal/`.
- **Placeholder page:** minimal home page; `lang="en"` until the posting confirms
  the language.
- **Git:** initialized; no commit or push until authorized.

## Deferred

- PostHog integration — with the first real pages (needs the user's project key).
- Markdown vs MDX for case studies — when content arrives.
- Test framework — when there is logic worth testing.
- GitHub repository and Vercel project — when going live (needs the user's accounts).

## Left to the builder

- Exact ESLint restricted-import patterns and Prettier options.
- AGENTS.md wording, as long as it stays lean and covers the decisions above.

## Known limitation

- Shared standards load automatically only in local Claude Code sessions. Codex
  and cloud agents get the committed `AGENTS.md` only.
