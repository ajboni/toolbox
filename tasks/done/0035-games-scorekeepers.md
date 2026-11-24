# 0035 · Games scorekeepers

Status: done
Created: 2026-11-23

## Goal

Turn the `games` category into a real section with the three tabletop
scorekeepers from `tasks/ideas/games-scorekeepers.md`, in English and Spanish.

## Delivered

- `src/lib/truco.ts` (+ test): two teams, target 24 or 30, 1 to 30 points per
  entry, history with undo, malas/buenas split, winner, sanitized storage.
- `src/lib/generala.ts` (+ test): 11 categories, per-row maximums, escalera at
  20 or 25, 2 to 6 players, totals, unique leader, clamping, sanitized storage.
- `src/lib/diezmil.ts` (+ test): turn and total per player, bank, bust, pass,
  open with 1,000, target 5,000 or 10,000, 2 to 8 players, sanitized storage.
- Widgets: `TrucoGame.astro`, `GeneralaGame.astro`, `DiezmilGame.astro`, with
  their scripts in `src/scripts/`, localStorage persistence and `popstate`
  handling for the settings that travel in the query string.
- Pages in both languages under `/games/<game>/` and `/es/games/<game>/`,
  with the page copy in `src/data/games/`.
- `RelatedTools` now takes a locale and links to the localized title and path.
- Registry entries with `es` blocks, changelog notes and the games hub listing
  every tool in both languages.

## Decisions

- Truco adds 24 as a target next to the standard 30, per the request.
- The Truco board is the paper score: two tappable columns, one point per
  tap, and boxes of five drawn stroke by stroke until the diagonal closes
  them. A long press takes one point back, and the winner banner offers a new
  game without opening the settings. The settings dialog holds the target,
  the custom value for a raised envido or a falta envido, and the new game.
- Generala is a sheet, not a dice roller: the cells are typed and clamped to
  the category maximum, with the maximums written next to each row.
- Diezmil keeps the turn apart from the total, blocks banking below 1,000 while
  the opening rule is on, and marks players as opened once they bank.
- All three keep their game in `localStorage` so a locked phone or a closed tab
  does not lose the game. Only the settings (target, escalera, opening) travel
  in the URL; no names or free text are ever added.
- Scores never go in the URL: a shared link carries the setup, not the game.
