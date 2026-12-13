# Portfolio site: first edition

Date: 2026-12-13. Status: built on the `firstEdition` branch.

## Intent

A portfolio for a software engineer moving into product management, first
used for the Method 2027 Summer Residency (Product Management Resident)
application. A reviewer should understand within a minute who Erick is, what
he has shipped and how he thinks about problems, and be able to read a full
case study for each project.

The site is itself a product-taste signal: specific, well-crafted UI rather
than a template.

## Goals and non-goals

- Goals: a home page with three projects, AI practices, experience and
  contact; one case-study page per project covering problem, discovery,
  scope, results and lessons; fast, accessible, readable on any screen.
- Non-goals: a blog, a CMS, analytics, dark mode, a contact form.
- Anti-goals: invented metrics or claims; private data from clients,
  employers or classmates; a look that reads as a generic template.

## Design

- Light background, a floating pill header, burgundy accent.
- Fonts: Funnel Display for headings, Funnel Sans for text, Geist Mono for
  small labels.
- Each project has a pastel colour (butter, sage, sky) used for its home-page
  band, its case-study header and its next-project link.
- Images sit directly on the page with rounded corners and a soft shadow:
  screenshots full width, phone screens side by side.
- Short metadata lists (location and languages, project context, tags) are
  separated by vertical dividers that hide at the start of each line.
- Hero: photo beside the headline on wide screens; on phones, location and
  languages sit above a centred photo and the name is left to the header.
- Sections fade in once, over 0.7s, the first time they scroll into view
  (`RevealOnScroll` in the site shell drives the `reveal` utility). Content on
  screen at load never fades, everything stays visible without JavaScript, and
  reduced motion turns the effect off.

## Pages

- `/`: hero, selected work (three project bands), AI practices, experience,
  contact (the footer, on every page).
- `/projects/<slug>`: header, cover image, three key facts, a sticky table of
  contents on wide screens, the case study's sections, then a link to the next
  project. DiegoPreviene and SUPROM tell one story each, in five parts (problem,
  discovery, scope, results, lessons). Avida covers several features, so it has
  an overview, one section per feature (problem, what I built, result), and
  lessons. Feature sections lead with the feature's name as the heading, with
  a one-line subtitle below it.
- `not-found`, `sitemap.xml`, `robots.txt`, an "EV" tab icon and a static
  1200×630 link-preview image shared by every page.
- The preview image (`src/app/opengraph-image.png`) and its alt text repeat
  the headline, the domain and the project names. Regenerate both when any of
  those change.
- Case studies are prerendered and rendered without a Suspense boundary, so
  their content is in the initial HTML. Because the whole page depends on the
  slug, the route sets `instant = false`; links to it prefetch the page.
- Unknown project URLs show the 404 page with `noindex`, but with HTTP status
  200 in production (Cache Components streams the layout before the slug is
  checked). Nothing links to them, so this is accepted.

## Architecture

- Content is typed TypeScript in `content/`, imported through `@content/*`.
  Routes read it and pass it to features as props; features never import
  content (ESLint enforces this). Content imports types from `src/lib` and
  from features, and `defineProjects` and `standardCaseStudySections` from the
  projects feature.
- A case study is an ordered list of sections, each with a key, label, title
  and blocks. `standardCaseStudySections` builds the five standard parts and
  requires all of them, so skipping one fails the type check. Blocks are typed
  and rendered by one exhaustive switch.
- `defineProjects` rejects duplicate slugs, and duplicate section keys within a
  case study, when the content loads.
- Contact links (LinkedIn, email, resume) open in a new tab.
- Images are statically imported next to their content, so Next.js knows their
  size and generates blur placeholders.
- Single sources: contact details and identity in `content/profile`, section
  ids and labels in `src/lib/navigation.ts`, design tokens in `@theme`, one
  `useActiveSection` hook for both the header and the table of contents.

## Content and privacy rules

- No phone number on the site; it appears only in the resume PDF.
- Avida screenshots come from test accounts. Emails, phone numbers, invoice
  numbers and real coaches' photos are blurred.
- DiegoPreviene: no prices, quotes or private conversations; his old site and
  other advisors' sites are not shown. The design's made-up booking notice is
  blurred in the screenshots, since booking was never built.
- SUPROM: teammates and advisors are not named.
- Photos are stripped of EXIF and GPS data before they are committed.

## Open items

- The statement-of-work excerpt for DiegoPreviene is not shown until Erick
  approves a crop.
- The case-study copy, especially the Avida and SUPROM lessons, needs Erick's
  review.
