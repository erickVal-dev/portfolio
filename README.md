# Portfolio

Personal portfolio of a software engineer moving into product management.
Built with Next.js, TypeScript and Tailwind CSS.

## Getting started

Requires Node.js 26 (see `.nvmrc`) and npm. With nvm installed:

```sh
nvm install
nvm use
npm ci
npm run dev
```

Open http://localhost:3000.

## Commands

| Command                | Purpose                                      |
| ---------------------- | -------------------------------------------- |
| `npm run dev`          | Start the development server                 |
| `npm run format`       | Format all files with Prettier               |
| `npm run format:check` | Check formatting                             |
| `npm run lint`         | Run ESLint (zero warnings allowed)           |
| `npm run typecheck`    | Generate route types and check TypeScript    |
| `npm run build`        | Create a production build                    |
| `npm run check`        | Run format check, lint, type check and build |
| `npm start`            | Serve the production build                   |

GitHub Actions runs `npm run check` on pushes to `main` and on pull requests.

## Structure

```text
src/app/              Routes, layouts, metadata and page composition
src/features/<name>/  Feature code, exposed through its index.ts
src/components/ui/    UI primitives shared across features
src/lib/              Shared infrastructure, named by responsibility
content/              Typed written content and its images, by topic
docs/superpowers/     Design specs and implementation plans
```

Folders are created as features need them. Design tokens live in the `@theme`
block of `src/app/globals.css`. Conventions for contributors and coding agents
are in `AGENTS.md`.
