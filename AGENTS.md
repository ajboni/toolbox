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
  pages/es/             # Spanish routes, same slugs, mirrored by hand
  styles/global.css     # Tailwind entrypoint
tasks/                  # todo / done / ideas notes
```

## Conventions

- Content and UI copy are in **English**.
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

1. Create the route under `src/pages/<category>/<tool>.astro`.
2. Register the tool in `src/data/tools.ts` so it appears on the home page and
   in its category hub.
3. Put reusable logic in `src/lib/` and add a `*.test.ts`.
4. Pass a unique `title`, `description` and `canonicalPath` to `BaseLayout`,
   plus `JSON-LD` via `src/lib/jsonld.ts` (`webApplication` + `breadcrumbs`).
5. Keep non-sensitive settings in the URL; keep free-text or private input in
   `sessionStorage` (see below).
6. Link the tool from its category page and cross-link related tools.
7. Set `added` to the release date in `src/data/tools.ts` (`converters.ts` for
   converter pages) and add the changelog entry in `src/data/changelog.ts`.
8. Optional: publish a Spanish version under `src/pages/es/<category>/<tool>.astro`,
   add an `es` block to the registry and pass `locale="es"` (see Languages).

## Languages

The default language is English (`SITE.locale`). Spanish is published page by
page, so `/es/` is a small live branch and not a mirror full of holes.

- A page exists in Spanish only when it has a counterpart: a tool with an `es`
  block in `src/data/tools.ts`, or a category with `es` in `src/data/site.ts`.
  `alternatePaths()` in `src/data/translations.ts` builds the `hreflang` pairs
  from those entries, and the footer only shows the switch when the
  counterpart exists.
- Spanish routes live in `src/pages/es/...`, keep the same slug as English and
  pass `locale="es"` to `BaseLayout`.
- UI strings come from `ui(locale)` in `src/lib/i18n.ts`. Never hardcode a
  label in a component that renders in both languages. Tool and category names
  come from `toolText()` and `category.es`.
- Keep the shell complete: inside `/es/`, the sidebar and the search palette
  still list every tool, with English titles and a link to the English page
  when there is no translation. No dead ends.
- `SeoHead` emits a self-referencing `canonical`, the reciprocal `hreflang`
  links plus `x-default`, and `og:locale` (`es_AR`). Spanish pages use
  `/og-default.es.png`.
- Client scripts read the index URL from `<html data-search-index>`:
  `/search.json` in English, `/es/search.json` in Spanish.
- No automatic redirects by `Accept-Language` and no fallback pages. An unbuilt
  `/es/` route is a 404, which beats duplicate content.
- When a translated tool formats numbers or dates, pass the page locale to
  `Intl`. The current Spanish pages only print integers.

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
- Keep pages fast: prefer static HTML and the smallest possible client script.
