# 0036 · Drawing words clock and alarm

Status: done
Created: 2026-11-24

## Goal

Rename the drawing word generator away from the Pictionary trademark, add a
face-up round clock and an alarm for the end of the round.

## Delivered

- The tool is now `Drawing Word Generator` / `Generador de Palabras para
  Dibujar`, at `/games/drawing-words/`.
- Every public mention of Pictionary is gone: titles, descriptions, routes,
  changelog and search metadata.
- The internal names follow the new tool: `drawingWords` in data, lib, script,
  components, pages and tests.
- Two-step rounds: Start deals a word, Start clock hides it and opens the
  overlay, Got it or Skip pauses and deals the next word.
- Full-screen modal clock with a progress bar, active team and large controls.
- Screen Wake Lock while the clock runs, released on pause, exit or zero.
- Alarm at zero with Web Audio, vibration where supported and a red flash.
  The sound can be muted and the preference is stored locally.
- The team on turn scores every word of the round and only changes on Next
  round.

## Decisions

- The clock hides the word so the phone can stay face up on the table without
  spoilers.
- No native fullscreen: the fixed dialog works on iPhone and Android without
  browser restrictions.
- The alarm uses synthesized tones, so there is no audio asset to load.
- Pictionary is a Mattel trademark and Draw & Guess is an Acureus trademark, so
  the public name is descriptive instead.
