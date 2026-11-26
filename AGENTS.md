# AGENTS.md

Guidance for agents and contributors working in this repository.

## What this is

**bajtools** is a static website that hosts a growing collection of small,
single-purpose web tools. Each tool lives on its own URL, grouped by category.
It is **not** a SPA: every page is pre-rendered HTML for speed and SEO.

- Production: https://toolbox.aboni.dev
- Deploy target: GitHub Pages (repo `ajboni/toolbox`)

## Stack

- **Astro 7** with `output: 'static'`.
- **Tailwind CSS v4** via the `@tailwindcss/vite` plugin.
- **TypeScript** in strict mode (`astro/tsconfigs/strict`).
- **Vitest** for unit tests of pure logic.
- **pnpm** as the package manager. Build-script allowlist lives in
  `pnpm-workspace.yaml` (`allowBuilds`).

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Start the dev server |
| `pnpm build` | Build the static site into `dist/` |
| `pnpm preview` | Preview the production build locally |
| `pnpm check` | `astro check`: type/diagnostic check |
| `pnpm test` | Run Vitest once |

Run `pnpm check` and `pnpm build` (and `pnpm test` when logic changed) before
considering a change done.

## Structure

```
astro.config.mjs        # site URL, i18n, sitemap, tailwind vite plugin
public/                 # static assets, CNAME, robots.txt, favicon, OG cards
src/
  data/                 # site config, tools registry, games, changelog
  lib/                  # pure logic + helpers (tests live next to them)
  layouts/BaseLayout    # <html>, head/SEO, sidebar, footer
  components/           # Sidebar, Header, Footer, SeoHead, ToolCard, widgets
  scripts/              # client-side entrypoints imported by components
  pages/                # file-based routes (one file = one URL)
  pages/es/             # Spanish routes, same slugs, shared page components
  styles/global.css     # Tailwind entrypoint
tasks/                  # todo / done / ideas notes
```

## Conventions

- English is the default locale. Every new tool ships with its Spanish copy in
  the same change; never add a user-facing string without an `es` counterpart.
- Never use em dashes (U+2014) anywhere: content, UI copy or documentation. Use commas, colons, periods or parentheses instead. Use a middot (·) as a separator in titles and labels; use an en dash (–) for empty-value placeholders.
- Base color palette is **zinc** (neutral, no blue tint); dark mode is the
  automatic `prefers-color-scheme` variant with a `zinc-950` background.
- Each category has an `accent` (Tailwind color name) in `src/data/site.ts`.
  Accent classes are literal strings in `ACCENT_CLASSES` so Tailwind detects
  them. Use `accentClasses(category.accent)` instead of hardcoding colors.
- Navigation is data-driven: `Sidebar.astro` renders `CATEGORIES` and
  `toolsInCategory()`. New tools appear automatically once registered in
  `src/data/tools.ts`.
- URLs are organized by category: `/<category>/<tool>/` (e.g.
  `/dates/days-until/`). Always use trailing slashes in links.
- Keep JavaScript on the client to a minimum; use a plain `<script>` module,
  no UI framework.
- Pure logic goes in `src/lib/*.ts` with unit tests in `src/lib/*.test.ts`.
- Metadata is driven by `SeoHead.astro`. Every page passes a unique `title`,
  `description` and `canonicalPath`.
- Do not add comments unless they explain non-obvious intent.

### Focus mode

Focus mode hides the site shell and leaves only the tool. Tools that grow with
the viewport (textareas, code views, diff results) can fill the remaining
height:

- Pass `focusFill` to `BaseLayout`.
- Mark the widget's main content area with a `data-*` hook.
- Under `@media (min-width: 1024px)` and `:root[data-focus]`, make the widget
  root and its content area `flex: 1; min-height: 0`, and let the scrollable
  boxes use `height: auto; flex: 1; min-height: 0`.
- Keep controls, status and action buttons at their natural height.
- Only opt in for tools that grow. Calculators, dials, boards and games stay
  content-sized.
- On smaller screens, focus mode keeps the normal layout and page scroll.

The fullscreen entry is rendered by `BaseLayout` for every focusable page as a
small icon at the top right of the breadcrumb row on desktop. Do not add it per
tool. The mobile header keeps its own icon.

The exit button lives in a 36px focus bar rendered by `BaseLayout` above the
tool, sticky at the top, with the category and tool name on the left. Every
tool shares it: never render or position the exit button inside a tool. The
tool content starts 12px below the bar, with 16px on the sides and bottom.
`Escape` also leaves focus mode, except while a dialog or the mobile drawer is
open.

## Adding a new tool

1. Define the tool once in `src/data/tools.ts`: `title`, `description`, `path`
   and the `es` block in the same edit. A tool without `es` is not mergeable.
2. Put the page copy in the tool's data module as
   `Record<Locale, ToolPageCopy>`, with both `en` and `es` and the same keys:
   SEO title, description, breadcrumb, heading, intro, sections and links.
   Games keep `src/data/games/<slug>.ts`; new tools use
   `src/data/pages/<slug>.ts`.
3. Build one shared page component. The English and Spanish routes are thin
   wrappers that pass `locale` and the matching copy. Never fork the markup,
   the widget or the logic.
4. Put reusable logic in `src/lib/` and add a `*.test.ts`.
5. Localize the widget: take `locale` as a prop and read every label, option,
   placeholder, validation message, empty state and `aria-label` from the copy
   object or `ui(locale)`. Client scripts read `<html data-locale>`.
6. Pass a unique `title`, `description` and `canonicalPath` per locale to
   `BaseLayout`, plus `JSON-LD` via `src/lib/jsonld.ts` with translated names.
7. Keep non-sensitive settings in the URL; keep free-text or private input in
   `sessionStorage` (see below).
8. Create the Spanish route under `src/pages/es/<category>/<tool>.astro`, keep
   the same slug, pass `locale="es"` and cross-link related tools in both
   locales.
9. Set `added` to the release date in `src/data/tools.ts` (`converters.ts` for
   converter pages) and add one changelog entry with `notes` and `notesEs`.
10. Run `pnpm check`, `pnpm test` and `pnpm build`, then open both
    `/<category>/<tool>/` and `/es/<category>/<tool>/`.

The Spanish page is part of the definition of done, not a follow-up.

## Languages

English is the default locale (`SITE.locale`). Spanish is published at `/es/`
with the same slugs. New tools are born bilingual and translated tools stay
bilingual.

### Parity rules

- Every new tool ships, in the same change, with: the `es` block in
  `src/data/tools.ts`, its route under `src/pages/es/...`, a complete `es` copy
  object, localized widget and script strings, and a `notesEs` changelog note.
- Every user-visible change to a bilingual tool updates both locales in the
  same change. That includes labels, options, validation and empty states,
  `aria-label`, placeholders, SEO title and description, JSON-LD, search copy
  and changelog notes.
- A tool is either fully bilingual or explicitly English-only. No half
  translations and no `TODO: Spanish`, except for a deliberate app-language
  exception: page copy in Spanish with the interactive app still in English,
  marked with `appLang` and announced on the page. The registry is the source
  of truth.
- Every registered tool has a Spanish page and a Spanish category hub. The
  parity test fails if an `es` block, copy module or route is missing.
- Spanish copy is written for Spanish search intent, not as a literal
  translation, in rioplatense Spanish with voseo ("Elegí una fecha", "Copiá el
  enlace"), consistent with the games.
- Type every copy object as `Record<Locale, Copy>` so `pnpm check` rejects a
  missing or extra key in either language.
- Do not fork markup or logic per locale. One component, two thin routes, one
  copy object with `en` and `es`.
- The flags next to the brand switch to the counterpart page, or to the other
  locale's home when the page has no translation. The footer keeps the textual
  switch for translated pages.
- Keep internal links inside `/es/`: sidebar, header, footer, search, category
  hubs and related tools.
- Format dates, numbers and times with `Intl` using the page locale (`es-AR`),
  never a hardcoded `'en-US'`.
- `alternatePaths()` derives the `hreflang` pairs from the registry. Never add
  paths by hand.
- `SeoHead` emits the self-referencing `canonical`, the reciprocal `hreflang`
  links plus `x-default`, and `og:locale` (`es_AR`). Spanish pages use
  `/og-default.es.png`.
- Client scripts read the search index URL from `<html data-search-index>`:
  `/search.json` in English, `/es/search.json` in Spanish.
- No automatic redirects by `Accept-Language` and no fallback pages. An unbuilt
  `/es/` route is a 404, which beats duplicate content.
- When a translated page formats dates, numbers or times, pass the page locale
  to `Intl`.

### Parity checks

`pnpm test` must fail when:

- a tool in `TOOLS` has no `es` block,
- a tool with `es` has no Spanish route file,
- a translated tool is missing from the Spanish search index,
- a changelog entry declares `notesEs` with a different number of items than
  `notes`.

These checks live in `src/data/translations.test.ts`. A page with an
interactive app in English must set `appLang` and announce the exception on the
page. Backfilled translations of old changelog entries are not allowed:
`/es/changelog/` falls back to `notes` for entries without `notesEs`.

## Shareable URLs (query strings)

Short options and non-sensitive settings can travel in the query string so a
configuration is one copy-paste away. Free-text input, and anything that might
carry private or sensitive data, must never go in the URL: the query string is
sent to the CDN on every request and can end up in logs, browser history and
chat previews.

- Use the helpers in `src/lib/urlState.ts` for settings:
  - `readUrlState(schema)`: parse + validate params on load.
  - `writeUrlState(schema, values, { defaults })`: update the URL.
- Keep input text in `sessionStorage` with `readStoredState` /
  `writeStoredState` from `src/lib/persistedState.ts`, using the `'session'`
  area and a per-tool key (`diff:content`, `json:content`). Session storage
  survives a reload but is cleared when the tab closes.
- Load priority: legacy URL content (read only, never written again), then
  stored state, then defaults.
- On change, call `writeUrlState` with `replace: true` (default) so the history
  is not polluted. Handle `popstate` to restore settings on back/forward.
- Omit values equal to the default (pass `defaults`) to keep URLs clean.
- Invalid or missing params must fall back to the tool's default; never throw.
- Offer a "Copy" action for the result instead of a link that contains the
  input. `src/scripts/ui.ts` has `wireCopy`; the diff checker copies the diff
  text directly.
- **SEO rule:** `canonical` and the sitemap must never include query strings.
  Query params are for sharing settings only; they are not meant to be indexed.
- Exception: a tool may include free-text input in a shared link only when the
  user explicitly opts in, the link uses the fragment (not the query string) so
  it is not sent to the server, and the interface warns that the data travels
  in the URL. The padel scoreboard uses this for optional team names.
- Example: `/dates/days-until/?date=2026-12-25`.

### Pending migration

These tools still put free text in the URL and should move to session storage:

- `/text/case-converter/` (`?in=`)
- `/text/counter/` (`?in=`)
- `/text/url-encode/` (`?in=`)
- `/text/hash/` (`?in=`)

## Changelog

`src/data/changelog.ts` is the source of truth for `/changelog/`. Add one entry
per release, newest first:

```ts
{
  date: '2026-11-04',
  tools: ['/text/list-compare/'],
  notes: ['Compare two lists side by side with a Venn diagram.'],
  notesEs: ['Compará dos listas con un diagrama de Venn.'],
}
```

- One entry per release, not per commit. Group everything that shipped together
  under the same `date`.
- `date` is ISO `YYYY-MM-DD` and must match the day the release goes live.
- Put new tools in `tools` by path. The page resolves their titles and links
  from `TOOLS`; never retype them in `notes`.
- Use `notes` for changes that are not a new tool: fixes, speed-ups, new
  options. One short, user-facing sentence each, in the imperative ("Add
  binary prefixes to the converter table").
- `notesEs` mirrors `notes` one to one: same number of items, same order, and
  it is required for new entries. Older entries are never backfilled or edited;
  `/es/changelog/` falls back to `notes` for them.
- Write for someone who used the site before: what changed and why it matters.
  No file names, package names or refactors.
- Keep it short. Link to the tool instead of explaining how to use it.
- Never edit or delete a past entry. Corrections get their own entry.
- Skip internal changes with no user-visible effect.
- `added` in `src/data/tools.ts` (and `src/data/converters.ts` for converter
  pages) must match the changelog date. The five most recent tools by `added`
  carry the New badge, so there is no separate flag to maintain.

## Deploy

- `.github/workflows/deploy.yml` builds on every push to `main` and publishes
  `dist/` to GitHub Pages.
- `public/CNAME` contains `toolbox.aboni.dev`.
- One-time setup in GitHub: **Settings → Pages → Source: GitHub Actions**, set
  the custom domain, and enable HTTPS. DNS needs `CNAME toolbox → ajboni.github.io`.

## Tasks

Work notes live in `tasks/`:

- `tasks/todo/`: planned work.
- `tasks/done/`: completed work.
- `tasks/ideas/`: backlog and future tools/categories.

One file per task, named `NNNN-short-slug.md`. When a task is finished, move it
from `todo/` to `done/`.

## Rules

- Do not commit changes unless explicitly asked.
- Never commit secrets or credentials.
- Never merge a new tool without its Spanish counterpart, or a user-visible
  change to a bilingual tool without updating both locales.
- Do not duplicate page markup, widget logic or client scripts for
  translations. Share one component and pass `locale`.
- Keep pages fast: prefer static HTML and the smallest possible client script.
