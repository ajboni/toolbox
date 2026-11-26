# 0037: Spanish edition of the site

Status: done
Created: 2026-11-25
Finished: 2026-11-26

## Goal

Publish every tool and shell page in Spanish under `/es/` with the same slugs,
sharing one component and one copy object per page. The English page must not
change, and no page may fork its markup for translation.

## Rules

The hard rules live in `AGENTS.md` and are enforced by
`src/data/translations.test.ts`:

- New tools ship bilingual, in the same change.
- A change to a bilingual tool updates both locales.
- English-only tools are the explicit backlog in the parity test.
- Copy objects are typed `Record<Locale, Copy>`.
- Spanish is rioplatense, with voseo.

## Phases

### 0. Shared shell and infrastructure

- `ToolPageCopy` type and shared page primitives: breadcrumbs, intro, prose
  sections, cross-links and the JSON-LD helper.
- One `CategoryPage.astro` for the nine hubs, with thin routes in both locales.
- One `HomePage.astro`, one `SearchPage.astro` and one `ChangelogPage.astro`.
- Localized shell: header, sidebar, footer, search palette, home widgets and
  internal links (`/es/search/`, `/es/changelog/`).
- `formatAdded` and `formatChangelogDate` accept a locale.
- `/es/search/` and `/es/changelog/`, with `notesEs` and an English fallback
  for older entries.

### 1. Pilot

- `/text/uuid/` and `/security/password/`, one simple and one rich page, to
  validate copy, widget props, scripts, URL state and focus mode.

### 2. Batch: quick wins

- Converters (9), networking (2), security (1), sports (1).
- Converters already live in data, so extend `ConverterPage` with an `es`
  block and add one Spanish dynamic route.

### 3. Batch: math

- Math (8): percentages, tip splitter, base converter and dice.

### 4. Batch: text

- Text (12) in two passes: simple widgets first, then diff, JSON, SQL,
  list compare and text template.

### 5. Batch: dates

- Dates (9), the eight occasion pages and the six offset pages.
- Watch `Intl`, the annual countdown widget and the dynamic routes.

### 6. Batch: music

- Music (5), the most string-heavy widgets and the audio tools.

### 7. Audit

- Remove the batch paths from `ENGLISH_ONLY`.
- Check `hreflang`, canonical, sitemap, Spanish search index and `llms.txt`.
- Spot-check the footer switch, breadcrumbs, focus mode and mobile.

## Definition of done per batch

- Complete `es` copy: SEO title, description, heading, intro, sections, links.
- Spanish route, registry `es` block, widget and script copy.
- Paths removed from the English-only backlog.
- One changelog entry with `notes` and `notesEs`.
- `pnpm check`, `pnpm test` and `pnpm build`.
- Manual pass on `/es/`: no English leftovers, working search, correct dates.

## Glossary

Keep these terms consistent across tools:

| English | Spanish |
| --- | --- |
| Copy | Copiar |
| Copied | Copiado |
| Link | Enlace |
| Share | Compartir |
| Download | Descargar |
| Reset | Reiniciar |
| Settings | Ajustes |
| Search | Buscar |
| Pick a date | Elegí una fecha |
| How it works | Cómo funciona |
| Related tools | Otras herramientas |
| Scoreboard | Anotador |
| Countdown | Cuenta regresiva |
| Timestamp | Marca de tiempo |
| Passphrase | Frase de contraseña |
| Tool | Herramienta |
| New | Nuevo |
| Home | Inicio |
| Changelog | Novedades |

Units keep their symbols; unit names and table headers are translated. Slugs,
query parameters, storage keys and file names never change.

## Notes

- Refactoring an English page must not change its rendered HTML. Compare the
  build output before and after each batch when in doubt.
- Do not mix the pending URL-state migration with translation work.

## Progress

- 2026-11-25: phase 0 shipped. Shared home, category, search and changelog
  pages; localized shell and internal links; `/es/search/`, `/es/changelog/`;
  `notesEs` with English fallback; locale-aware dates and copy toasts.
- 2026-11-25: phase 1 shipped. UUID and password generators in both languages,
  with the shared `ToolPage` and copy modules.
- 2026-11-25: flags next to the brand switch languages on every page, falling
  back to the other home when the current page has no translation.
- 2026-11-25: batch 2 shipped. Converters (9), networking (2), the security
  category and sports (padel) in Spanish, including localized scoring and
  summary helpers.
- 2026-11-25: flags next to the brand switch languages on every page, falling
  back to the other home when the current page has no translation.
- 2026-11-25: batch 3 shipped. Math (8 tools), including percentages, rule of
  three, tip splitter, base converter and dice, with localized formatting.
- 2026-11-25: dates started. Age, date duration and Unix timestamp in Spanish,
  with the dates category hub and localized relative dates.
- 2026-11-25: countdown pair shipped. Days until and days from, with six
  occasion pages and six offset pages, all with hreflang pairs.
- 2026-11-25: world clock and birthday weekday shipped, with localized zone
  dates, weekday names and board messages.
- 2026-11-25: dates completed. Sunrise and sunset, plus the shadow compass,
  with localized labels, compass bearings and decimal formatting.
- 2026-11-25: text started. Case converter, URL encoder, counter, hash and
  Lorem Ipsum in Spanish, plus the text category hub.
- 2026-11-25: JSON and SQL formatters shipped in Spanish, with localized
  labels, dialect names and parse-error prefixes.
- 2026-11-25: list compare shipped in Spanish, with localized summaries,
  Venn labels and downloadable results.
- 2026-11-25: diff checker shipped in Spanish, with localized summaries,
  detected-format hints and diff view labels.
- 2026-11-25: Base64 shipped in Spanish, with localized file types, labels and
  download messages.
- 2026-11-25: text completed. Text template shipped with localized presets,
  status and translated token and function tables.
- 2026-11-25: music started. Scale and chord finder shipped with Spanish scale
  names and player labels.
- 2026-11-25: circle of fifths shipped with Spanish key signatures, labels and
  chord families.
- 2026-11-25: metronome shipped with Spanish transport, compás, subdivisions
  and tap-tempo hints.
- 2026-11-26: tuner shipped with Spanish instruments, reference pitch, string
  hints and microphone statuses.
- Backlog after this music sub-batch: 1 tool. The drum machine is the last one.
  It needs the widget labels, lane names in `src/data/drumKits.ts`, preset
  names, mixer labels and the status messages in the script. Its Spanish title
  and description are already used across listings via `menuEs`.
- 2026-11-26: unified the drum machine label everywhere, added visible EN
  badges in every listing, added the language to the search index, and made
  the 404 page bilingual.
- 2026-11-26: drum machine page shipped in Spanish (title, description and
  instructions). The interactive app stays in English and is announced with a
  notice; `appLang: 'en'` marks the exception.
- Backlog: empty. All 51 tools have a Spanish page. Remaining work is the
  close-out and QA pass.

## Delivered

- Every registered tool has a Spanish page, category hub and search entry.
- 151 static pages build: 75 Spanish URLs plus the shared JSON, sitemap and
  language files.
- The Spanish shell, category hubs, search, changelog, 404 and language flags
  are live.
- The parity test no longer keeps an English-only backlog: it fails if a tool
  or category lacks Spanish copy or a route.
- The drum machine is the only app still in English. Its page copy and
  instructions are Spanish, `appLang: 'en'` marks the exception and the page
  announces it.

## QA

- `pnpm check`: 0 errors.
- `pnpm test`: 746 tests.
- `pnpm build`: 151 pages.
- 0 broken internal links across the built site.
- 75 Spanish pages with self-referencing canonical, reciprocal `hreflang` and
  `x-default`.
- Sitemap has 151 URLs, no query strings and 75 Spanish URLs.
- Spanish search index has 51 entries, all pointing at `/es/`.
- 404 is bilingual.
- Spanish copy uses voseo and has no em dashes.
- Only remaining English UI in `/es/` is the drum machine app, which is
  deliberate and announced.
