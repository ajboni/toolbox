# Ideas: Scorekeepers and party games

Status: done (2026-11-23, see `tasks/done/0035-games-scorekeepers.md`)
Created: 2026-11-23

Tabletop score sheets: the phone sits on the table, everyone can read it, no
app, no accounts, and the paper block can stay in the drawer. Four candidates:
Generala, Truco, Diezmil and a drawing word generator.

## Shared patterns

- One page per game under a new `games` category ("Games & Party"). The eight
  accents in `ACCENTS` are all taken, so the category needs a new colour or has
  to reuse `amber` from Sports.
- A live score sheet must survive the screen locking and the tab being closed
  between rounds, so keep it in `localStorage` (not just session storage) and
  offer an explicit "New game" that clears it.
- Shareable setup (number of players, target score, house rules) in the query
  string. Player names are free text: keep them out of the URL, per the
  storage rules in `AGENTS.md`.
- Big touch targets and numbers that read from across the table. One tap is one
  round, and there is always a visible undo for the last entry.
- Store deltas per round, not totals, so undoing and correcting a round is
  always possible and the history can be shown as a table.
- Copy the final sheet as plain text for the group chat instead of sharing a
  link that carries the whole game.
- Pure scoring logic in `src/lib/*.ts` with unit tests: totals, ties, bonuses,
  invalid rounds, end of game.
- Reuse what the padel scoreboard already solved: `src/scripts/ui.ts` for copy
  actions, the focus-mode shell for a full-screen sheet, and the same
  "round result" layout.

## Generala (dice)

Argentine Yahtzee: five dice, up to three rolls, and a sheet with the six
numbers plus escalera, full, poker, generala and generala doble.

- One column per player, cells filled in any order, in one of two modes: each
  category once, or "a la obligación" (a failed category scores the pips).
- Bonuses and variants worth a setting: generala servida, generala doble,
  escalera of 20 or 25, and the "full al pozo" rule.
- Show the running total per player and who is leading, plus the gap to the
  next position.
- Optional dice helper for the entry: pick the five values and the category and
  let the sheet validate them, so nobody argues about a poker.

## Anotador de truco (card game)

The paper scorer for Argentine and Uruguayan truco, the thing that always goes
missing.

- Two teams ("Nosotros" and "Ellos"), to 30 points, with malas and buenas
  half-points handled as real values (not floats in the UI).
- Quick entry buttons for the common hand values: 1 (hand), 2 (envido), 3
  (truco), 4 (retruco), 5 (vale cuatro), plus a free value for penalties.
- Show the sheet as tally marks ("palitos") as well as numbers, since that is
  how people read it on paper.
- Track who is "mano" and warn on 15 and 29 points. Optional best-of-three
  "chicos".
- Also useful for truco paulista and other variants with a configurable target.

## Diezmil (dice)

The 10.000 dice game, with six dice and a target score.

- Per-player running total, with the current turn kept separate until the
  player banks it ("anotarse"), so a busted roll costs nothing.
- Validate an entry against the scoring table: single 1 (100), single 5 (50),
  three of a kind, 1 to 6 straight, three pairs.
- Optional rules that change the sheet: must open with 1.000, on-the-board
  requirement, straight worth 1.500, target 5.000 or 10.000.
- Highlight the leader and the distance to the target.

## Drawing words (party game)

Not a scorekeeper: a word generator with a timer, for playing offline with
paper and pencil.

- One word on screen at a time, huge type, with next, skip and a round timer
  (60 or 90 seconds) that is easy to restart.
- Difficulty buckets (easy, medium, hard) and themes (objects, actions, movies,
  places), all bundled offline so there is no fetch and no API key.
- Optional team scores and a turn indicator; everything else is transient, so
  nothing needs to be stored.
- Works well in focus mode: the word should fill the screen and be readable
  from the sofa.
- Word list in `src/lib/` as a typed array, with a test that checks for
  duplicates and for a minimum count per bucket.

## Notes

- The drawing word generator is the lightest of the four and makes a good first entry in the
  new category; the scorekeepers share so much that the second one is mostly
  layout.
- Every page needs the usual unique `title`, `description`, `canonicalPath` and
  JSON-LD (`webApplication` plus `breadcrumbs`), and should cross-link the other
  games in the category.
