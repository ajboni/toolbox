# 0038 · Text tier list maker

Status: done (2026-12-08)
Created: 2026-12-08

New tool at `/text/tier-list/` (ES at `/es/text/tier-list/`): a text-only tier
list maker.

## Scope

- Paste entries one per line, with optional duplicate removal, and create a
  board with S to D tiers.
- Drag items between the unranked pool and tiers with pointer events (mouse and
  touch), or select an item and press 1-9 / 0 to move it. Undo and redo cover
  every change.
- Rename, recolor, add, remove and reorder tiers in a settings dialog. Removing
  a tier sends its items back to the pool.
- Edit and delete individual items.
- Persist the board in `localStorage` (`tier-list:board`). Entries are free
  text, so nothing goes in the URL.
- Export the board as a light or dark PNG drawn on a canvas, copy the ranking
  as plain text, download a JSON backup and import it back.
- Bilingual page and widget copy, with SEO sections and a short FAQ.

## Files

- `src/lib/tierList.ts` and `src/lib/tierList.test.ts`
- `src/data/pages/tierList.ts`
- `src/components/TierListWidget.astro`
- `src/scripts/tier-list.ts`
- `src/pages/text/tier-list.astro`
- `src/pages/es/text/tier-list.astro`
- Registry and changelog entries for 2026-12-08

## Verification

- `pnpm check`, `pnpm test` and `pnpm build`.
- Browser pass on both locales: paste, keyboard move, pointer drag, undo/redo,
  rename and reorder tiers, persistence after reload, PNG, copy text, backup
  import and reset.
- PNG inspected at 2000 px wide in light and dark; both exports keep tier colors
  and the unranked row, and the light one is readable on paper.
