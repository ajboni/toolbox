# 0034 · Drum machine

Status: done
Created: 2026-11-23

## Goal

A step sequencer in the `music` category for laying down a quick beat: three
drum kits, a 16 or 32 step grid, swing, accents and a fast keyboard workflow.

## Delivered

- `src/lib/drumMachine.ts` (+ `drumMachine.test.ts`): lanes, pattern model,
  toggle and paint, accents, nudge and ratchet, swing, hat choke groups, mute
  and solo resolution, gain and tone helpers, URL encoding and decoding, five
  presets, seeded randomisation.
- `src/lib/wav.ts` (+ `wav.test.ts`): PCM16 WAV encoder used by the export.
- `src/data/drumKits.ts`: the 808 and 909 kits, one sample file per lane.
- `src/scripts/drumMachine.ts`: kit loading and decoding, lookahead scheduler,
  per-lane gain, lowpass and pan, a tempo-synced delay and a generated-impulse
  reverb with per-lane sends, hat choke, ratchets, grid, mixer and inspector
  rendering, keyboard pads with live recording, URL state with a debounced
  write, autosave in localStorage and offline WAV export.
- `src/components/DrumMachineWidget.astro` and
  `src/pages/music/drum-machine.astro`: transport, grid, mixer, inspector,
  presets, export, plus the SEO copy, JSON-LD and related tools.
- `src/styles/global.css`: grid template, sticky lane and mute/solo columns,
  the mute, solo and view switches, the mixer table, and the `focusFill` hooks
  for the desktop full screen mode.
- `public/samples/`: 808 recorded from a TR-08 by Karman_Lyne and a partial 909
  set sampled from a JD-Xi, all CC0. `CREDITS.md` lists every file. The 909
  toms and ride, and the 808 ride, stay synthesised by
  `scripts/make-placeholder-kit.mjs`, which now skips existing files.

## Decisions

- Fixed instrument per lane, not a sampler. The kit defines the sample and the
  inspector can swap it per lane.
- Thirteen lanes, including the 808 cowbell, which the pack made available.
- Two kits, 808 and 909. The 707 was dropped: no CC0 one-shots could be found
  that were worth shipping, and a mixed bag would have sounded like neither.
- One cell cursor that drives both the inspector and the write position. Pads
  always write on the cursor column.
- Inspector shows the track and the step of the cursor together, no tabs. The
  mixer owns the balance (level, pan, sends) and the inspector owns the sound
  (sample, tune, decay, tone) plus the step.
- Sends tap the lane after the fader and before the pan, so the reverb return is
  stereo even when the dry signal is hard panned, and muting a lane mutes its
  sends.
- Delay and reverb buses are built from nodes only: the delay is a tempo-synced
  feedback line and the reverb uses an impulse generated at load time.
- 16 columns per page, with an A/B toggle for 32 step patterns.
- On phones the grid scrolls horizontally with the labels and mute/solo pinned.
- The pattern travels in the URL as a compact string (`?p=`), which the current
  rules allow because it is a setting and not free text.
- English only for now: the widget has no Spanish page, so the labels do not
  need to move to `ui(locale)` yet.

## Pending

- The 909 has no stock snare, three of its toms and its ride are synthesised,
  and the cowbell and shaker are borrowed from the 808. Replace them if better
  CC0 sources appear.

