export const LANES = [
  'kick',
  'snare',
  'rim',
  'clap',
  'cowbell',
  'chh',
  'ohh',
  'crash',
  'ride',
  'ltom',
  'mtom',
  'htom',
  'shaker',
] as const;

export type Lane = (typeof LANES)[number];

export const LANE_LABELS: Record<Lane, string> = {
  kick: 'Kick',
  snare: 'Snare',
  rim: 'Rim',
  clap: 'Clap',
  cowbell: 'Cowbell',
  chh: 'Closed hat',
  ohh: 'Open hat',
  crash: 'Crash',
  ride: 'Ride',
  ltom: 'Low tom',
  mtom: 'Mid tom',
  htom: 'High tom',
  shaker: 'Shaker',
};

export const KITS = ['808', '909'] as const;
export type KitId = (typeof KITS)[number];

export const STEPS_PER_PAGE = 16;
export const PATTERN_LENGTHS = [16, 32] as const;
export type PatternLength = (typeof PATTERN_LENGTHS)[number];

export const MIN_BPM = 40;
export const MAX_BPM = 220;
export const DEFAULT_BPM = 92;
export const DEFAULT_MASTER = 85;
export const MIN_PAN = -50;
export const MAX_PAN = 50;
export const MAX_SWING = 66;
export const STEPS_PER_BEAT = 4;
export const BEATS_PER_BAR = 4;

export const RATCHETS = [1, 2, 3, 4] as const;
export type Ratchet = (typeof RATCHETS)[number];

export const NUDGE_MIN = -2;
export const NUDGE_MAX = 2;
export const NUDGE_PERCENT = 12.5;

export interface Cell {
  on: boolean;
  accent: boolean;
  nudge: number;
  ratchet: Ratchet;
}

export interface TrackState {
  sample: number;
  level: number;
  pan: number;
  tune: number;
  decay: number;
  tone: number;
  delay: number;
  reverb: number;
  mute: boolean;
  solo: boolean;
}

export interface Pattern {
  kit: KitId;
  steps: PatternLength;
  bpm: number;
  swing: number;
  master: number;
  tracks: Record<Lane, TrackState>;
  cells: Record<Lane, Cell[]>;
}

export interface KitLane {
  file: string;
  label: string;
}

export interface Kit {
  id: KitId;
  name: string;
  lanes: Record<Lane, KitLane[]>;
}

export const HAT_CHOKE: Partial<Record<Lane, Lane>> = { chh: 'chh', ohh: 'chh' };

export function emptyCell(): Cell {
  return { on: false, accent: false, nudge: 0, ratchet: 1 };
}

export function defaultTrack(): TrackState {
  return {
    sample: 0,
    level: 80,
    pan: 0,
    tune: 0,
    decay: 100,
    tone: 100,
    delay: 0,
    reverb: 0,
    mute: false,
    solo: false,
  };
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Math.round(value)));
}

export function clampBpm(value: number): number {
  return Number.isFinite(value) ? clamp(value, MIN_BPM, MAX_BPM) : DEFAULT_BPM;
}

export function clampSwing(value: number): number {
  return Number.isFinite(value) ? clamp(value, 0, MAX_SWING) : 0;
}

export function isLane(value: string): value is Lane {
  return (LANES as readonly string[]).includes(value);
}

export function isKit(value: string): value is KitId {
  return (KITS as readonly string[]).includes(value);
}

export function isRatchet(value: number): value is Ratchet {
  return (RATCHETS as readonly number[]).includes(value);
}

export function createPattern(options: { kit?: KitId; bpm?: number; steps?: PatternLength } = {}): Pattern {
  const steps = options.steps ?? STEPS_PER_PAGE;
  const tracks = {} as Record<Lane, TrackState>;
  const cells = {} as Record<Lane, Cell[]>;
  for (const lane of LANES) {
    tracks[lane] = defaultTrack();
    cells[lane] = Array.from({ length: steps }, emptyCell);
  }
  return {
    kit: options.kit ?? '909',
    steps,
    bpm: clampBpm(options.bpm ?? DEFAULT_BPM),
    swing: 0,
    master: DEFAULT_MASTER,
    tracks,
    cells,
  };
}

export function resizePattern(pattern: Pattern, steps: PatternLength): Pattern {
  if (pattern.steps === steps) return pattern;
  const cells = {} as Record<Lane, Cell[]>;
  for (const lane of LANES) {
    const source = pattern.cells[lane];
    cells[lane] = Array.from({ length: steps }, (_, index) => ({
      ...(source[index] ?? emptyCell()),
    }));
  }
  return { ...pattern, steps, cells };
}

export function cellAt(pattern: Pattern, lane: Lane, step: number): Cell | null {
  if (step < 0 || step >= pattern.steps) return null;
  return pattern.cells[lane][step] ?? null;
}

function withCell(pattern: Pattern, lane: Lane, step: number, cell: Cell): Pattern {
  const cells = { ...pattern.cells, [lane]: pattern.cells[lane].slice() };
  cells[lane][step] = cell;
  return { ...pattern, cells };
}

export function setCell(pattern: Pattern, lane: Lane, step: number, patch: Partial<Cell>): Pattern {
  const current = cellAt(pattern, lane, step);
  if (!current) return pattern;
  return withCell(pattern, lane, step, { ...current, ...patch });
}

export function toggleCell(pattern: Pattern, lane: Lane, step: number): Pattern {
  const current = cellAt(pattern, lane, step);
  if (!current) return pattern;
  if (current.on) return withCell(pattern, lane, step, emptyCell());
  return withCell(pattern, lane, step, { ...emptyCell(), on: true });
}

export function paintCell(pattern: Pattern, lane: Lane, step: number, on: boolean): Pattern {
  const current = cellAt(pattern, lane, step);
  if (!current || current.on === on) return pattern;
  if (!on) return withCell(pattern, lane, step, emptyCell());
  return withCell(pattern, lane, step, { ...current, on: true });
}

export function clearStep(pattern: Pattern, step: number): Pattern {
  let next = pattern;
  for (const lane of LANES) next = withCell(next, lane, step, emptyCell());
  return next;
}

export function clearLane(pattern: Pattern, lane: Lane): Pattern {
  const cells = { ...pattern.cells, [lane]: pattern.cells[lane].map(() => emptyCell()) };
  return { ...pattern, cells };
}

export function clearPattern(pattern: Pattern): Pattern {
  const cells = {} as Record<Lane, Cell[]>;
  for (const lane of LANES) {
    cells[lane] = Array.from({ length: pattern.steps }, emptyCell);
  }
  return { ...pattern, cells };
}

export function toggleFlag(pattern: Pattern, lane: Lane, field: 'mute' | 'solo'): Pattern {
  const track = pattern.tracks[lane];
  return { ...pattern, tracks: { ...pattern.tracks, [lane]: { ...track, [field]: !track[field] } } };
}

export function updateTrack(pattern: Pattern, lane: Lane, patch: Partial<TrackState>): Pattern {
  const track = pattern.tracks[lane];
  return { ...pattern, tracks: { ...pattern.tracks, [lane]: { ...track, ...patch } } };
}

export function audibleLanes(pattern: Pattern): Set<Lane> {
  const soloed = LANES.filter((lane) => pattern.tracks[lane].solo);
  const lanes = soloed.length > 0 ? soloed : LANES.filter((lane) => !pattern.tracks[lane].mute);
  return new Set(lanes);
}

export function stepDuration(bpm: number): number {
  return 60 / clampBpm(bpm) / STEPS_PER_BEAT;
}

export function swingOffset(step: number, swing: number, bpm: number): number {
  if (step % 2 === 0) return 0;
  return (clampSwing(swing) / 100) * stepDuration(bpm) * 0.5;
}

export function nudgeOffset(nudge: number, bpm: number): number {
  const safe = clamp(nudge, NUDGE_MIN, NUDGE_MAX);
  return (safe / 8) * stepDuration(bpm);
}

export function cellTime(pattern: Pattern, step: number, cell: Cell): number {
  return step * stepDuration(pattern.bpm) + cellOffset(pattern, step, cell);
}

export function cellOffset(pattern: Pattern, step: number, cell: Cell): number {
  return swingOffset(step, pattern.swing, pattern.bpm) + nudgeOffset(cell.nudge, pattern.bpm);
}

export function ratchetOffsets(pattern: Pattern, step: number, cell: Cell): number[] {
  const start = cellOffset(pattern, step, cell);
  const count = isRatchet(cell.ratchet) ? cell.ratchet : 1;
  const slot = stepDuration(pattern.bpm) / count;
  return Array.from({ length: count }, (_, index) => start + index * slot);
}

export function ratchetTimes(pattern: Pattern, step: number, cell: Cell): number[] {
  const base = step * stepDuration(pattern.bpm);
  return ratchetOffsets(pattern, step, cell).map((offset) => base + offset);
}

export function patternSeconds(pattern: Pattern): number {
  return pattern.steps * stepDuration(pattern.bpm);
}

export function cellGain(cell: Cell, track: TrackState): number {
  const accent = cell.accent ? 1 : 0.75;
  return (track.level / 100) * accent;
}

export function toneCutoff(tone: number): number {
  const safe = clamp(tone, 0, 100) / 100;
  return 200 * (20000 / 200) ** safe;
}

export function tuneRate(tune: number): number {
  return 2 ** (clamp(tune, -12, 12) / 12);
}

const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyz';

function encodeBase(value: number, size: number): string {
  let rest = Math.max(0, Math.trunc(value));
  let out = '';
  for (let index = 0; index < size; index += 1) {
    out = ALPHABET[rest % 36] + out;
    rest = Math.floor(rest / 36);
  }
  return out;
}

function decodeBase(text: string): number {
  let value = 0;
  for (const char of text) {
    const digit = ALPHABET.indexOf(char);
    if (digit < 0) return Number.NaN;
    value = value * 36 + digit;
  }
  return value;
}

function encodeCellIndex(laneIndex: number, step: number): string {
  return encodeBase(laneIndex * 32 + step, 2);
}

function encodeFlags(cell: Cell): string {
  const accent = cell.accent ? 32 : 0;
  const ratchet = (clamp(cell.ratchet, 1, 4) - 1) * 8;
  const nudge = clamp(cell.nudge, NUDGE_MIN, NUDGE_MAX) - NUDGE_MIN;
  return encodeBase(accent + ratchet + nudge, 2);
}

function decodeFlags(value: number): Cell {
  return {
    on: true,
    accent: (value & 32) !== 0,
    ratchet: (clamp((value >> 3) & 3, 0, 3) + 1) as Ratchet,
    nudge: (value & 7) + NUDGE_MIN,
  };
}

function encodeTracks(pattern: Pattern): string {
  const parts: string[] = [];
  LANES.forEach((lane, index) => {
    const track = pattern.tracks[lane];
    const base = defaultTrack();
    if (
      track.sample === base.sample &&
      track.level === base.level &&
      track.pan === base.pan &&
      track.tune === base.tune &&
      track.decay === base.decay &&
      track.tone === base.tone &&
      track.delay === base.delay &&
      track.reverb === base.reverb
    ) {
      return;
    }
    parts.push(
      [
        encodeBase(index, 1),
        encodeBase(track.sample, 1),
        encodeBase(track.level, 2),
        encodeBase(track.tune + 12, 1),
        encodeBase(track.decay, 2),
        encodeBase(track.tone, 2),
        encodeBase(track.pan + 50, 2),
        encodeBase(track.delay, 2),
        encodeBase(track.reverb, 2),
      ].join(''),
    );
  });
  return parts.join('.');
}

function decodeTracks(text: string, pattern: Pattern): Pattern {
  let next = pattern;
  for (const entry of text.split('.')) {
    if (entry.length !== 9 && entry.length !== 15) continue;
    const lane = LANES[decodeBase(entry.slice(0, 1))];
    if (!lane) continue;
    const patch: Partial<TrackState> = {
      sample: decodeBase(entry.slice(1, 2)),
      level: clamp(decodeBase(entry.slice(2, 4)), 0, 100),
      tune: clamp(decodeBase(entry.slice(4, 5)) - 12, -12, 12),
      decay: clamp(decodeBase(entry.slice(5, 7)), 0, 100),
      tone: clamp(decodeBase(entry.slice(7, 9)), 0, 100),
    };
    if (entry.length === 15) {
      patch.pan = clamp(decodeBase(entry.slice(9, 11)) - 50, MIN_PAN, MAX_PAN);
      patch.delay = clamp(decodeBase(entry.slice(11, 13)), 0, 100);
      patch.reverb = clamp(decodeBase(entry.slice(13, 15)), 0, 100);
    }
    next = updateTrack(next, lane, patch);
  }
  return next;
}

export const PATTERN_VERSION = '2';

export function encodePattern(pattern: Pattern): string {
  let hits = '';
  LANES.forEach((lane, laneIndex) => {
    pattern.cells[lane].forEach((cell, step) => {
      if (!cell.on) return;
      hits += encodeCellIndex(laneIndex, step) + encodeFlags(cell);
    });
  });
  return [
    PATTERN_VERSION,
    pattern.kit,
    pattern.bpm,
    pattern.swing,
    pattern.steps,
    pattern.master,
    hits,
    encodeTracks(pattern),
  ].join('-');
}

export function decodePattern(text: string | null | undefined): Pattern | null {
  if (!text) return null;
  const parts = text.split('-');
  if (parts.length < 7) return null;
  const version = parts[0];
  if (version !== '1' && version !== PATTERN_VERSION) return null;
  const isCurrent = version === PATTERN_VERSION;
  if (parts.length < (isCurrent ? 8 : 7)) return null;

  const kit = parts[1];
  if (!isKit(kit)) return null;
  if (parts[4] !== '16' && parts[4] !== '32') return null;
  const length: PatternLength = parts[4] === '32' ? 32 : 16;

  const pattern = createPattern({ kit, steps: length, bpm: Number(parts[2]) });
  const masterField = isCurrent ? parts[5] : '';
  const master = masterField ? clamp(Number(masterField), 0, 100) : DEFAULT_MASTER;
  const hits = isCurrent ? parts[6] : parts[5];
  const tracks = (isCurrent ? parts[7] : parts[6]) ?? '';

  let working: Pattern = { ...pattern, swing: clampSwing(Number(parts[3])), master };
  for (let index = 0; index + 4 <= hits.length; index += 4) {
    const cellIndex = decodeBase(hits.slice(index, index + 2));
    const flags = decodeBase(hits.slice(index + 2, index + 4));
    if (!Number.isFinite(cellIndex) || !Number.isFinite(flags)) continue;
    const lane = LANES[Math.floor(cellIndex / 32)];
    const step = cellIndex % 32;
    if (!lane || step >= length) continue;
    working = withCell(working, lane, step, decodeFlags(flags));
  }
  return tracks ? decodeTracks(tracks, working) : working;
}

export interface Preset {
  id: string;
  name: string;
  bpm: number;
  swing: number;
  hits: Partial<Record<Lane, number[]>>;
  accents?: Partial<Record<Lane, number[]>>;
  ratchets?: Partial<Record<Lane, Array<[number, Ratchet]>>>;
}

export const PRESETS: Preset[] = [
  {
    id: 'boom-bap',
    name: 'Boom bap',
    bpm: 88,
    swing: 56,
    hits: {
      kick: [0, 7, 10],
      snare: [4, 12],
      chh: [0, 2, 4, 6, 8, 10, 12, 14],
      ohh: [15],
    },
    accents: { kick: [0], snare: [4, 12] },
  },
  {
    id: 'trap',
    name: 'Trap',
    bpm: 140,
    swing: 0,
    hits: {
      kick: [0, 6, 10],
      snare: [8],
      chh: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
      ohh: [7],
      clap: [8],
    },
    accents: { snare: [8], clap: [8] },
    ratchets: { chh: [[3, 2], [11, 3], [15, 2]] },
  },
  {
    id: 'house',
    name: 'House',
    bpm: 124,
    swing: 52,
    hits: {
      kick: [0, 4, 8, 12],
      clap: [4, 12],
      chh: [0, 2, 4, 6, 8, 10, 12, 14],
      ohh: [2, 6, 10, 14],
      ride: [0, 4, 8, 12],
    },
    accents: { kick: [0, 8] },
  },
  {
    id: 'techno',
    name: 'Techno',
    bpm: 132,
    swing: 0,
    hits: {
      kick: [0, 4, 8, 12],
      rim: [4, 12],
      chh: [2, 6, 10, 14],
      ohh: [0, 4, 8, 12],
      crash: [0],
    },
  },
  {
    id: 'drill',
    name: 'Drill',
    bpm: 142,
    swing: 0,
    hits: {
      kick: [0, 3, 8, 11],
      snare: [4, 12],
      chh: [0, 2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15],
      ohh: [6],
    },
    accents: { snare: [4, 12] },
    ratchets: { chh: [[7, 2], [15, 3]] },
  },
];

export function applyPreset(pattern: Pattern, preset: Preset): Pattern {
  let next = createPattern({ kit: pattern.kit, steps: pattern.steps, bpm: preset.bpm });
  next = {
    ...next,
    swing: preset.swing,
    master: pattern.master,
    tracks: pattern.tracks,
  };
  for (const lane of LANES) {
    const steps = preset.hits[lane] ?? [];
    for (const step of steps) {
      next = setCell(next, lane, step, { on: true });
    }
    const accents = preset.accents?.[lane] ?? [];
    for (const step of accents) {
      next = setCell(next, lane, step, { accent: true });
    }
    const ratchets = preset.ratchets?.[lane] ?? [];
    for (const [step, ratchet] of ratchets) {
      next = setCell(next, lane, step, { ratchet });
    }
  }
  return next;
}

export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

const RANDOM_HIT_CHANCE: Record<Lane, number> = {
  kick: 0.14,
  snare: 0.14,
  rim: 0.08,
  clap: 0.1,
  cowbell: 0.06,
  chh: 0.12,
  ohh: 0.08,
  crash: 0.04,
  ride: 0.06,
  ltom: 0.06,
  mtom: 0.06,
  htom: 0.06,
  shaker: 0.12,
};

export function randomPattern(pattern: Pattern, style: string, seed = Date.now()): Pattern {
  const preset = PRESETS.find((item) => item.id === style) ?? PRESETS[0];
  const random = seededRandom(seed);
  let next = applyPreset(pattern, preset);

  for (const lane of LANES) {
    const chance = RANDOM_HIT_CHANCE[lane];
    for (let step = 0; step < next.steps; step += 1) {
      if (random() < chance) next = toggleCell(next, lane, step);
    }
  }

  if (random() > 0.65) {
    next = setCell(next, 'crash', 0, { on: true, accent: true });
  }

  if (random() > 0.5) {
    const fillLanes: Lane[] = ['snare', 'ltom', 'mtom', 'htom'];
    for (let step = Math.max(0, next.steps - 4); step < next.steps; step += 1) {
      if (random() < 0.5) {
        const lane = fillLanes[Math.floor(random() * fillLanes.length)];
        next = setCell(next, lane, step, { on: true });
      }
    }
  }

  for (const lane of LANES) {
    for (let step = 0; step < next.steps; step += 1) {
      if (!next.cells[lane][step].on) continue;
      if (random() > 0.9) next = setCell(next, lane, step, { accent: true });
    }
  }

  for (const lane of ['kick', 'chh'] as Lane[]) {
    for (let step = 0; step < next.steps; step += 1) {
      if (!next.cells[lane][step].on) continue;
      if (random() > 0.92) next = setCell(next, lane, step, { ratchet: 2 });
    }
  }

  return next;
}
