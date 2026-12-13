# Portfolio — Agent Instructions

Explicit user instructions take precedence over this file.

## Project

Personal portfolio for a software engineer applying to product management
internships. The site itself is a product-taste signal: favour clear, specific,
well-crafted UI over generic template patterns.

- Next.js 16 App Router, React 19, strict TypeScript, Tailwind CSS 4, npm.
- Node 26 (see `.nvmrc`). `npm install` and `npm ci` refuse other Node versions
  (`engine-strict`), but `npm run` does not check. Chain `nvm use` with the
  command in one shell call (`nvm use && npm run check`).
- Hosting: Vercel (not yet connected). No database.
- Decisions and plans live in `docs/superpowers/` (specs and plans by date).

## Folder map

- `src/app/`: routes, layouts, metadata and page composition only.
- `src/features/<feature>/`: a feature's components, hooks, types, data and
  logic, kept together.
- `src/components/ui/`: UI primitives used by more than one feature.
- `src/lib/`: shared infrastructure, named by responsibility (no `utils`,
  `helpers` or `common` dumping grounds).
- `content/`: the site's written content as typed TypeScript, with its images
  next to it (`content/profile/`, `content/projects/<slug>/`). Routes import it
  and pass it to features as props; features, `src/components` and `src/lib`
  never import content (ESLint enforces this). Content may import types from
  `src/lib` and types, validators or builders (such as `defineProjects`) from a
  feature's public entry point.
- `public/`: static assets with descriptive file names.
- `@/*` resolves to `src/*`; `@content/*` resolves to `content/*`.

Create a folder only when it holds real code. Search existing code and
installed packages before writing something new.

## Module boundaries

- Each feature exposes a public entry point at `src/features/<name>/index.ts`.
- Outside a feature, import only from `@/features/<name>`. ESLint fails on
  `@/features/<name>/...` deep imports.
- Inside a feature, use relative imports that stay inside the feature. Lint does
  not catch relative imports into another feature, so check them in review.
- Business logic must not depend on UI; routes stay focused on composition.

## Styling

- Style with Tailwind utilities. Prettier sorts classes automatically.
- Design tokens (colours, fonts, spacing) live only in the `@theme` block of
  `src/app/globals.css`, with semantic names. Components use the generated
  utilities (`bg-background`, `text-foreground`, `font-sans`), never raw hex or
  font values.
- Build one responsive layout, mobile first, with shared components. No
  separate mobile and desktop pages. Check intermediate widths, long text and
  browser zoom.

## Components

- Server Components by default; keep Client Component boundaries small.
- One substantial component per file, named for the component, with typed props.
- Extract shared UI only when it is actually reused.

## Accessibility, SEO and performance

- Semantic landmarks, one `h1` per page and a logical heading order.
- Real links for navigation, buttons for actions, visible focus states,
  accessible names and meaningful alternative text.
- Respect `prefers-reduced-motion`. Check colour contrast.
- Meaningful content in the initial HTML; never hide it behind animation or
  interaction. Use the Next.js Metadata API for titles, descriptions and
  Open Graph data.
- Optimise images and fonts through Next.js, and reserve media dimensions.
- Do not invent URLs, credentials, claims, metrics or social links. Ask for
  missing content instead.

## Dependencies

Direct dependency versions are pinned (`save-exact`). Add a dependency only for
a concrete need, explain its purpose, and keep the lockfile.

## Workflow

- Before a substantial change, briefly state the plan: file placement, reuse,
  and responsive, accessibility and SEO choices.
- Stay within the requested scope; no unrelated refactors or upgrades.
- Do not commit or push unless the user asks.
- Update this file when the architecture or commands change.

## Verification

- `npm run format` / `npm run format:check`: Prettier.
- `npm run lint`: ESLint, zero warnings allowed.
- `npm run typecheck`: route types and `tsc --noEmit`.
- `npm run build`: production build.
- `npm run check`: all of the above; GitHub Actions runs it on pushes and PRs.

No test framework is configured yet; add tests in proportion to the risk of new
logic. For UI changes, check mobile and desktop widths and keyboard navigation in
a browser. Never claim a check passed without running it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
