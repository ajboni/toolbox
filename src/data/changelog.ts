import type { ChangelogEntry } from '../lib/changelog';

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: '2026-11-23',
    tools: [
      '/music/drum-machine/',
      '/games/drawing-words/',
      '/games/truco/',
      '/games/generala/',
      '/games/diezmil/',
    ],
    notes: [
      'Program beats with two drum kits, 16 or 32 steps, swing, accents, nudges and ratchets.',
      'Balance the kit in the Mixer view, with level, pan and sends to a shared delay and reverb.',
      'Record from the keyboard pads while the transport runs, or start from a genre preset.',
      'Share the whole pattern in the link and download it as a WAV.',
      'A new Games & Party section, starting with a word generator for drawing nights.',
      'Pick easy, medium or hard words, leave the phone face up as a big round clock and keep two team scores without touching the mouse.',
      'Hear an alarm and feel a vibration when the round ends; the clock flashes red and the next round switches teams.',
      'The site now has a Spanish edition: the games are published in both languages, with their own preview cards.',
      'Score a truco game to 30 or 24 on a paper-style board: tap a team to add a point, hold to take one back, and the boxes fill in five points at a time.',
      'Fill a Generala sheet for six players with every category, the armada or servida value, running totals and the leader highlighted.',
      'Keep a 10,000 dice game with turn totals, banks and busts, plus the open-with-1,000 rule.',
    ],
  },
  {
    date: '2026-11-12',
    tools: ['/text/text-template/'],
    notes: [
      'Turn rows of CSV or tabular text into SQL inserts, Markdown lists, JSON or file names with a single template.',
      'Use column tokens, header names and simple transforms such as upper() and replace(), with live output as you type.',
      'Keep pasted rows and the template in the tab; only the options travel in the link.',
    ],
  },
  {
    date: '2026-11-05',
    notes: [
      'Move the full screen exit into a bar above the tool, with its name, and leave full screen with Escape.',
    ],
  },
  {
    date: '2026-11-05',
    notes: [
      'Show a proper link preview when a tool is shared: the tool name, its description and a preview image.',
    ],
  },
  {
    date: '2026-11-05',
    notes: [
      'Let the SQL formatter, JSON formatter and diff checker fill the window in full screen mode on desktop.',
      'Tighten the full screen padding for every tool and align the exit button with the tool content.',
      'Move the full screen entry from the sidebar to a small icon in the tool header on desktop.',
    ],
  },
  {
    date: '2026-11-05',
    tools: ['/sports/padel-score/'],
    notes: [
      'Add a padel scoreboard with sets, tie-breaks, golden point, serve tracking, team names and a match timer.',
      'Share a match as a link, with team names included only when you opt in.',
      'Start padel scoreboards with a blue team and a red team by default.',
    ],
  },
  {
    date: '2026-11-04',
    notes: [
      'Add a full screen mode to every tool, so the tool fills the window with the navigation and the page intro out of the way.',
      'Tab from the original text to the changed text in the diff checker, without stopping at the format toggles first.',
    ],
  },
  {
    date: '2026-11-04',
    notes: [
      'Add a side-by-side view to the diff checker, with a switch back to the unified layout.',
      'Detect minified JSON and XML and pretty-print either side before comparing, with a toggle per input.',
      'Ignore trailing spaces when comparing and normalise Windows line endings.',
      'Add two-space, four-space and tab indentation for formatted JSON and XML in the diff checker.',
      'Copy the diff as plain - and + lines from the diff checker.',
      'Keep pasted text out of links: the diff checker, list compare and JSON formatter store it in the tab and only settings travel in the URL.',
    ],
  },
  {
    date: '2026-11-04',
    tools: ['/dates/shadow/', '/music/tuner/', '/text/list-compare/', '/text/sql/'],
    notes: [
      'Decode Base64 into real files and download them, or encode a local file to Base64.',
      'Add a command palette with recent tools, plus a search page with category filters.',
      'Add a SQL formatter with dialect, keyword case and indentation options, plus a minify mode that drops comments.',
      'Highlight the formatted SQL output with colors for keywords, strings, comments and numbers.',
      'Show the SQL input and output side by side on wide screens.',
    ],
  },
  {
    date: '2026-10-21',
    tools: ['/math/dice/', '/music/metronome/'],
    notes: [
      'Add a dice roller with modifiers and roll history.',
      'Add a metronome with tap tempo, accents and subdivisions.',
    ],
  },
  {
    date: '2026-10-15',
    tools: ['/networking/download-time/', '/converters/bandwidth/'],
    notes: [
      'Split converters into one page per dimension, each with its own URL.',
      'Add a decimal and binary prefix table to the data and bandwidth converters.',
    ],
  },
  {
    date: '2026-10-09',
    tools: ['/security/password/'],
    notes: ['Add a password and passphrase generator that never leaves the browser.'],
  },
  {
    date: '2026-10-08',
    notes: [
      'Remember the world clock board between visits.',
      'Add a reset button for the saved board.',
    ],
  },
  {
    date: '2026-10-07',
    tools: [
      '/text/json/',
      '/text/diff/',
      '/networking/subnet/',
      '/dates/sunrise-sunset/',
      '/dates/world-clock/',
      '/dates/birthday-weekday/',
      '/converters/length/',
      '/converters/mass/',
      '/converters/temperature/',
      '/converters/area/',
      '/converters/volume/',
      '/converters/speed/',
      '/converters/time/',
      '/converters/data/',
    ],
    notes: [
      'Add a JSON formatter and a line diff checker.',
      'Add a subnet calculator with CIDR and netmask input.',
      'Add sunrise, sunset and twilight times for any place and date.',
      'Add a world clock board with multiple time zones and watchfaces.',
      'Show the weekday of every birthday, past and future.',
    ],
  },
  {
    date: '2026-10-01',
    tools: [
      '/dates/age/',
      '/dates/duration/',
      '/dates/unix/',
      '/math/tip-splitter/',
      '/math/base-converter/',
      '/text/case-converter/',
      '/text/base64/',
      '/text/url-encode/',
      '/text/counter/',
      '/text/uuid/',
      '/text/hash/',
      '/text/lorem-ipsum/',
    ],
    notes: [
      'Add the Text & Code category with seven tools that run entirely in the browser.',
      'Add age, duration and Unix timestamp calculators.',
      'Add a tip splitter and a number base converter.',
    ],
  },
  {
    date: '2026-09-30',
    tools: ['/music/chord-finder/', '/music/circle-of-fifths/'],
    notes: [
      'Add the Music category with scales, diatonic chords and the circle of fifths.',
      'Play scales and chords with the Web Audio API.',
    ],
  },
  {
    date: '2026-09-29',
    tools: [
      '/math/percent-of/',
      '/math/what-percent/',
      '/math/percent-change/',
      '/math/add-percent/',
      '/math/rule-of-three/',
    ],
    notes: ['Add the Math & Numbers category with five percentage and proportion tools.'],
  },
  {
    date: '2026-09-28',
    tools: ['/dates/days-until/', '/dates/days-from/'],
    notes: [
      'Launch bajtools with the Days Until countdown and the Days From Today calculator.',
      'Add ready-made countdown pages for common dates.',
    ],
  },
];
