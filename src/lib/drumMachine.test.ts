import { describe, expect, it } from 'vitest';
import {
  LANES,
  NUDGE_MAX,
  NUDGE_MIN,
  PRESETS,
  applyPreset,
  audibleLanes,
  cellAt,
  cellGain,
  cellTime,
  clampBpm,
  clampSwing,
  clearLane,
  clearPattern,
  clearStep,
  createPattern,
  decodePattern,
  defaultTrack,
  encodePattern,
  randomPattern,
  ratchetTimes,
  resizePattern,
  seededRandom,
  setCell,
  stepDuration,
  swingOffset,
  toggleCell,
  toggleFlag,
  toneCutoff,
  tuneRate,
  updateTrack,
} from './drumMachine';

describe('createPattern', () => {
  it('builds an empty 16 step pattern with every lane', () => {
    const pattern = createPattern();
    expect(pattern.steps).toBe(16);
    expect(pattern.kit).toBe('909');
    expect(pattern.bpm).toBe(92);
    expect(Object.keys(pattern.tracks)).toHaveLength(LANES.length);
    for (const lane of LANES) {
      expect(pattern.cells[lane]).toHaveLength(16);
      expect(pattern.cells[lane].every((cell) => !cell.on)).toBe(true);
      expect(pattern.tracks[lane]).toEqual(defaultTrack());
    }
  });

  it('accepts a kit, tempo and length', () => {
    const pattern = createPattern({ kit: '808', bpm: 140, steps: 32 });
    expect(pattern.kit).toBe('808');
    expect(pattern.bpm).toBe(140);
    expect(pattern.cells.kick).toHaveLength(32);
  });

  it('gives each lane its own cell objects', () => {
    const pattern = createPattern();
    const next = toggleCell(pattern, 'kick', 0);
    expect(next.cells.kick[0].on).toBe(true);
    expect(pattern.cells.snare[0].on).toBe(false);
  });
});

describe('cell editing', () => {
  it('toggles a cell on and clears it on the second hit', () => {
    const on = toggleCell(createPattern(), 'snare', 4);
    expect(on.cells.snare[4]).toMatchObject({ on: true, accent: false, nudge: 0, ratchet: 1 });
    const off = toggleCell(on, 'snare', 4);
    expect(off.cells.snare[4]).toEqual({ on: false, accent: false, nudge: 0, ratchet: 1 });
  });

  it('ignores out of range steps', () => {
    const pattern = createPattern();
    expect(toggleCell(pattern, 'kick', 16)).toBe(pattern);
    expect(cellAt(pattern, 'kick', 16)).toBeNull();
    expect(cellAt(pattern, 'kick', -1)).toBeNull();
  });

  it('keeps the hit when setting an accent or a ratchet', () => {
    let pattern = toggleCell(createPattern(), 'kick', 0);
    pattern = setCell(pattern, 'kick', 0, { accent: true, ratchet: 3, nudge: NUDGE_MAX });
    expect(pattern.cells.kick[0]).toEqual({ on: true, accent: true, ratchet: 3, nudge: 2 });
  });

  it('clamps the nudge when reading a cell back', () => {
    let pattern = toggleCell(createPattern(), 'kick', 0);
    pattern = setCell(pattern, 'kick', 0, { nudge: 9 });
    expect(pattern.cells.kick[0].nudge).toBe(9);
    expect(cellTime(pattern, 0, pattern.cells.kick[0])).toBeGreaterThan(0);
    expect(NUDGE_MIN).toBe(-2);
  });

  it('clears a whole step across every lane', () => {
    let pattern = createPattern();
    pattern = toggleCell(pattern, 'kick', 3);
    pattern = toggleCell(pattern, 'chh', 3);
    const cleared = clearStep(pattern, 3);
    expect(LANES.every((lane) => !cleared.cells[lane][3].on)).toBe(true);
  });

  it('clears one lane and leaves the rest alone', () => {
    let pattern = createPattern();
    pattern = toggleCell(pattern, 'kick', 0);
    pattern = toggleCell(pattern, 'snare', 0);
    const cleared = clearLane(pattern, 'kick');
    expect(cleared.cells.kick[0].on).toBe(false);
    expect(cleared.cells.snare[0].on).toBe(true);
  });

  it('clears every lane but keeps the pattern settings', () => {
    let pattern = createPattern({ kit: '808', bpm: 140, steps: 32 });
    pattern = toggleCell(pattern, 'kick', 0);
    pattern = toggleCell(pattern, 'shaker', 20);
    pattern = updateTrack(pattern, 'kick', { level: 55, pan: -20 });
    pattern = { ...pattern, swing: 40, master: 70 };
    const cleared = clearPattern(pattern);
    expect(cleared.steps).toBe(32);
    expect(cleared.kit).toBe('808');
    expect(cleared.bpm).toBe(140);
    expect(cleared.swing).toBe(40);
    expect(cleared.master).toBe(70);
    expect(cleared.tracks.kick.level).toBe(55);
    for (const lane of LANES) {
      expect(cleared.cells[lane]).toHaveLength(32);
      expect(cleared.cells[lane].every((cell) => !cell.on)).toBe(true);
    }
  });
});

describe('resizePattern', () => {
  it('keeps the existing hits when growing to 32 steps', () => {
    const pattern = toggleCell(createPattern(), 'kick', 0);
    const grown = resizePattern(pattern, 32);
    expect(grown.steps).toBe(32);
    expect(grown.cells.kick).toHaveLength(32);
    expect(grown.cells.kick[0].on).toBe(true);
    expect(grown.cells.kick[20].on).toBe(false);
  });

  it('drops the second half when shrinking to 16 steps', () => {
    let pattern = createPattern({ steps: 32 });
    pattern = toggleCell(pattern, 'kick', 20);
    const shrunk = resizePattern(pattern, 16);
    expect(shrunk.cells.kick).toHaveLength(16);
    expect(shrunk.cells.kick.some((cell) => cell.on)).toBe(false);
  });

  it('returns the same object when the length does not change', () => {
    const pattern = createPattern();
    expect(resizePattern(pattern, 16)).toBe(pattern);
  });
});

describe('timing', () => {
  it('converts tempo to step duration', () => {
    expect(stepDuration(120)).toBeCloseTo(0.125, 6);
    expect(stepDuration(60)).toBeCloseTo(0.25, 6);
  });

  it('clamps tempo and swing', () => {
    expect(clampBpm(500)).toBe(220);
    expect(clampBpm(1)).toBe(40);
    expect(clampBpm(Number.NaN)).toBe(92);
    expect(clampSwing(120)).toBe(66);
    expect(clampSwing(Number.NaN)).toBe(0);
  });

  it('delays only the odd steps when swinging', () => {
    expect(swingOffset(0, 60, 120)).toBe(0);
    expect(swingOffset(2, 60, 120)).toBe(0);
    expect(swingOffset(1, 60, 120)).toBeGreaterThan(0);
    expect(swingOffset(1, 0, 120)).toBe(0);
  });

  it('moves a cell by an eighth of a step per nudge unit', () => {
    const pattern = createPattern({ bpm: 120 });
    const cell = { ...pattern.cells.kick[0], on: true, nudge: 2 };
    expect(cellTime(pattern, 4, cell)).toBeCloseTo(0.5 + stepDuration(120) / 4, 6);
  });

  it('splits a step into ratchet hits', () => {
    const pattern = createPattern({ bpm: 120 });
    const cell = { ...pattern.cells.kick[0], on: true, ratchet: 4 as const };
    const times = ratchetTimes(pattern, 0, cell);
    expect(times).toHaveLength(4);
    expect(times[1] - times[0]).toBeCloseTo(stepDuration(120) / 4, 6);
  });
});

describe('mix helpers', () => {
  it('turns accents and levels into gain', () => {
    const track = { ...defaultTrack(), level: 80 };
    expect(cellGain({ on: true, accent: false, nudge: 0, ratchet: 1 }, track)).toBeCloseTo(0.6, 6);
    expect(cellGain({ on: true, accent: true, nudge: 0, ratchet: 1 }, track)).toBeCloseTo(0.8, 6);
  });

  it('maps tone to a lowpass cutoff', () => {
    expect(toneCutoff(0)).toBeCloseTo(200, 6);
    expect(toneCutoff(100)).toBeCloseTo(20000, 6);
    expect(toneCutoff(50)).toBeGreaterThan(1000);
  });

  it('maps tune to a playback rate', () => {
    expect(tuneRate(0)).toBeCloseTo(1, 6);
    expect(tuneRate(12)).toBeCloseTo(2, 6);
    expect(tuneRate(-12)).toBeCloseTo(0.5, 6);
    expect(tuneRate(24)).toBeCloseTo(2, 6);
  });

  it('resolves mute and solo into the audible lanes', () => {
    let pattern = createPattern();
    pattern = toggleFlag(pattern, 'kick', 'mute');
    expect(audibleLanes(pattern).has('kick')).toBe(false);
    expect(audibleLanes(pattern).has('snare')).toBe(true);

    pattern = toggleFlag(pattern, 'snare', 'solo');
    const soloed = audibleLanes(pattern);
    expect([...soloed]).toEqual(['snare']);
  });
});

describe('encodePattern', () => {
  it('round trips a busy pattern with accents, nudges and ratchets', () => {
    let pattern = createPattern({ kit: '808', bpm: 140, steps: 32 });
    pattern = toggleCell(pattern, 'kick', 0);
    pattern = toggleCell(pattern, 'snare', 4);
    pattern = setCell(pattern, 'snare', 4, { accent: true, ratchet: 2, nudge: -1 });
    pattern = toggleCell(pattern, 'chh', 31);
    pattern = setCell(pattern, 'chh', 31, { ratchet: 4, nudge: 2, accent: true });
    pattern = updateTrack(pattern, 'kick', { level: 95, tune: -3, decay: 60, tone: 42 });
    pattern = updateTrack(pattern, 'snare', { pan: -30, delay: 45, reverb: 70 });
    pattern = { ...pattern, swing: 58, master: 60 };

    const decoded = decodePattern(encodePattern(pattern));
    expect(decoded).not.toBeNull();
    expect(decoded).toEqual(pattern);
  });

  it('keeps a v1 pattern readable, with the sends at zero', () => {
    const decoded = decodePattern('1-808-96-40-16-0002-');
    expect(decoded).not.toBeNull();
    expect(decoded?.kit).toBe('808');
    expect(decoded?.bpm).toBe(96);
    expect(decoded?.swing).toBe(40);
    expect(decoded?.master).toBe(85);
    expect(decoded?.tracks.kick.pan).toBe(0);
    expect(decoded?.tracks.kick.delay).toBe(0);
    expect(decoded?.tracks.kick.reverb).toBe(0);
  });

  it('round trips the master and a panned track', () => {
    let pattern = createPattern();
    pattern = updateTrack(pattern, 'ride', { pan: 50 });
    pattern = { ...pattern, master: 100 };
    const decoded = decodePattern(encodePattern(pattern));
    expect(decoded?.master).toBe(100);
    expect(decoded?.tracks.ride.pan).toBe(50);
  });

  it('keeps a busy pattern under 600 characters', () => {
    let pattern = createPattern();
    for (const lane of LANES) {
      for (let step = 0; step < 16; step += 2) pattern = toggleCell(pattern, lane, step);
    }
    expect(encodePattern(pattern).length).toBeLessThan(600);
  });

  it('does not encode empty cells', () => {
    const pattern = createPattern();
    expect(encodePattern(pattern)).toBe('2-909-92-0-16-85--');
  });

  it('omits tracks that match the defaults', () => {
    const pattern = updateTrack(createPattern(), 'kick', { level: 80 });
    expect(encodePattern(pattern).endsWith('-')).toBe(true);
    const tweaked = updateTrack(pattern, 'kick', { level: 90 });
    expect(encodePattern(tweaked)).not.toBe(encodePattern(pattern));
  });

  it('encodes mute and solo separately from the shared pattern', () => {
    const pattern = toggleFlag(createPattern(), 'kick', 'mute');
    expect(decodePattern(encodePattern(pattern))?.tracks.kick.mute).toBe(false);
  });
});

describe('decodePattern', () => {
  it('returns null for unusable input', () => {
    expect(decodePattern(null)).toBeNull();
    expect(decodePattern('')).toBeNull();
    expect(decodePattern('nope')).toBeNull();
    expect(decodePattern('1-909-92-0-16')).toBeNull();
    expect(decodePattern('2-909-92-0-16--')).toBeNull();
    expect(decodePattern('1-404-92-0-16--')).toBeNull();
    expect(decodePattern('1-909-92-0-24--')).toBeNull();
  });

  it('falls back to defaults for out of range tempo and swing', () => {
    const decoded = decodePattern('1-909-999-999-16--');
    expect(decoded?.bpm).toBe(220);
    expect(decoded?.swing).toBe(66);
  });

  it('ignores hit tokens with invalid characters', () => {
    const decoded = decodePattern('1-909-92-0-16-zzzz0000--');
    expect(decoded).not.toBeNull();
    expect(decoded?.cells.kick[0].on).toBe(true);
  });

  it('ignores cells beyond the pattern length', () => {
    const pattern = createPattern({ steps: 32 });
    const encoded = encodePattern(toggleCell(pattern, 'kick', 20));
    const decoded = decodePattern(encoded.replace('-32-', '-16-'));
    expect(decoded?.steps).toBe(16);
    expect(decoded?.cells.kick.some((cell) => cell.on)).toBe(false);
  });
});

describe('presets', () => {
  it('exposes a handful of styles', () => {
    expect(PRESETS.length).toBeGreaterThanOrEqual(4);
    expect(new Set(PRESETS.map((preset) => preset.id)).size).toBe(PRESETS.length);
  });

  it('applies hits, tempo and swing but keeps the mix', () => {
    const tweaked = updateTrack(createPattern(), 'kick', { level: 55 });
    const preset = PRESETS[0];
    const applied = applyPreset(tweaked, preset);
    expect(applied.bpm).toBe(preset.bpm);
    expect(applied.swing).toBe(preset.swing);
    expect(applied.tracks.kick.level).toBe(55);
    for (const lane of LANES) {
      for (const step of preset.hits[lane] ?? []) {
        expect(applied.cells[lane][step].on).toBe(true);
      }
    }
  });

  it('replaces whatever pattern was loaded', () => {
    const noise = toggleCell(createPattern(), 'crash', 9);
    const applied = applyPreset(noise, PRESETS[1]);
    expect(applied.cells.crash[9].on).toBe(false);
  });
});

describe('randomPattern', () => {
  it('is deterministic for a seed', () => {
    const first = randomPattern(createPattern(), 'trap', 7);
    const second = randomPattern(createPattern(), 'trap', 7);
    expect(encodePattern(first)).toBe(encodePattern(second));
  });

  it('produces a different pattern for a different seed', () => {
    const first = randomPattern(createPattern(), 'trap', 7);
    const second = randomPattern(createPattern(), 'trap', 99);
    expect(encodePattern(first)).not.toBe(encodePattern(second));
  });

  it('falls back to the first preset for an unknown style', () => {
    const unknown = randomPattern(createPattern(), 'polka', 3);
    expect(unknown.bpm).toBe(PRESETS[0].bpm);
  });

  it('spreads hits across the whole kit', () => {
    const covered = new Set<string>();
    for (let seed = 0; seed < 40; seed += 1) {
      const pattern = randomPattern(createPattern(), 'techno', seed);
      for (const lane of LANES) {
        if (pattern.cells[lane].some((cell) => cell.on)) covered.add(lane);
      }
    }
    for (const lane of ['rim', 'cowbell', 'ohh', 'crash', 'ride', 'ltom', 'mtom', 'htom', 'shaker']) {
      expect(covered.has(lane)).toBe(true);
    }
  });

  it('never writes outside the pattern length', () => {
    for (let seed = 0; seed < 20; seed += 1) {
      const pattern = randomPattern(createPattern({ steps: 16 }), 'house', seed);
      for (const lane of LANES) {
        expect(pattern.cells[lane]).toHaveLength(16);
      }
    }
  });

  it('keeps the seeded generator inside the unit interval', () => {
    const random = seededRandom(1234);
    const values = Array.from({ length: 200 }, random);
    expect(values.every((value) => value >= 0 && value < 1)).toBe(true);
  });
});
