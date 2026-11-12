# Text template

Status: done
Created: 2026-11-04
Completed: 2026-11-12

A visual take on `awk`: paste rows, write a template, get one line of output per
row. Shipped at `/text/text-template/`.

## What shipped

- Auto-detected separator (tab, comma, semicolon, pipe, runs of 2+ spaces) with
  a manual override, a single-column mode and a custom regex.
- CSV-style double quotes keep separators inside a cell; short rows render
  missing columns as empty.
- Tokens `$1`..`$99`, `$0`, `$NR`, `$NF`, `$$` and `{name}` header names.
- Transforms `upper()`, `lower()`, `trim()`, `title()`, `pad()`, `substr()` and
  `replace()`, with nesting and quoted arguments.
- Trim, skip blank lines, contains or regex filter, dedupe, sort, limit and a
  per-row suffix.
- Six presets that load their sample while the input is untouched, plus live
  output, copy and download.
- Rows, template, custom separator, filter and suffix in session storage; only
  the options travel in the URL.
- Focus fill on desktop.

## Follow-ups

- Sort by a specific column or header name.
- `$IDX` for the output position after filtering and sorting.
- Syntax highlighting for the output.
- More transforms: slug, numbers, dates.
- Import and export presets.

## Notes

- Unknown `{name}` braces stay literal so JSON and CSS templates survive.
- `$NR` is the source line number, not the output position.
- Repeated template errors are reported once, with the first line that hit them.
