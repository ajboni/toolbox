export const GENERALA_ROWS = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  'escalera',
  'full',
  'poker',
  'generala',
  'doble',
] as const;

export type GeneralaRow = (typeof GENERALA_ROWS)[number];

export interface GeneralaPlayer {
  id: number;
  scores: Partial<Record<GeneralaRow, number>>;
}

export interface GeneralaState {
  version: 1;
  players: GeneralaPlayer[];
}

export const GENERALA_STORAGE_KEY = 'generala:sheet';
export const GENERALA_MIN_PLAYERS = 2;
export const GENERALA_MAX_PLAYERS = 6;

const SCORE_RANGES: Record<GeneralaRow, readonly [number, number]> = {
  '1': [5, 5],
  '2': [10, 10],
  '3': [15, 15],
  '4': [20, 20],
  '5': [25, 25],
  '6': [30, 30],
  escalera: [20, 25],
  full: [30, 35],
  poker: [40, 45],
  generala: [50, 55],
  doble: [100, 100],
};

export function isGeneralaRow(value: unknown): value is GeneralaRow {
  return typeof value === 'string' && (GENERALA_ROWS as readonly string[]).includes(value);
}

export function scoreRange(row: GeneralaRow): readonly [number, number] {
  return SCORE_RANGES[row];
}

export function maxFor(row: GeneralaRow): number {
  return SCORE_RANGES[row][1];
}

export function createGenerala(): GeneralaState {
  return {
    version: 1,
    players: [
      { id: 1, scores: {} },
      { id: 2, scores: {} },
    ],
  };
}

export function totalFor(player: GeneralaPlayer): number {
  return GENERALA_ROWS.reduce(
    (total, row) => total + (player.scores[row] ?? 0),
    0,
  );
}

export function leaderIndex(state: GeneralaState): number | null {
  const totals = state.players.map(totalFor);
  const top = Math.max(...totals, 0);
  if (top === 0) return null;

  const leaders = totals
    .map((total, index) => (total === top ? index : -1))
    .filter((index) => index >= 0);

  return leaders.length === 1 ? leaders[0] : null;
}

export function setScore(
  state: GeneralaState,
  playerIndex: number,
  row: GeneralaRow,
  value: number | null,
): GeneralaState {
  const player = state.players[playerIndex];
  if (!player) return state;

  const scores = { ...player.scores };

  if (value === null || !Number.isFinite(value)) {
    delete scores[row];
  } else {
    const max = maxFor(row);
    const rounded = Math.round(value);
    if (rounded < 0) return state;
    scores[row] = Math.min(rounded, max);
  }

  const players = state.players.map((item, index) =>
    index === playerIndex ? { ...item, scores } : item,
  );

  return { ...state, players };
}

export function addPlayer(state: GeneralaState): GeneralaState {
  if (state.players.length >= GENERALA_MAX_PLAYERS) return state;

  const id = Math.max(0, ...state.players.map((player) => player.id)) + 1;
  return { ...state, players: [...state.players, { id, scores: {} }] };
}

export function removePlayer(state: GeneralaState): GeneralaState {
  if (state.players.length <= GENERALA_MIN_PLAYERS) return state;
  return { ...state, players: state.players.slice(0, -1) };
}

export function clearSheet(state: GeneralaState): GeneralaState {
  return { ...state, players: state.players.map((player) => ({ ...player, scores: {} })) };
}

export function sanitizeGenerala(value: unknown): GeneralaState | null {
  if (typeof value !== 'object' || value === null) return null;

  const candidate = value as Partial<GeneralaState>;
  const rawPlayers = Array.isArray(candidate.players) ? candidate.players : [];
  const players: GeneralaPlayer[] = rawPlayers
    .slice(0, GENERALA_MAX_PLAYERS)
    .map((raw, index) => {
      const item = raw as Partial<GeneralaPlayer>;
      const scores: Partial<Record<GeneralaRow, number>> = {};

      if (typeof item?.scores === 'object' && item.scores !== null) {
        for (const [row, score] of Object.entries(item.scores)) {
          if (!isGeneralaRow(row)) continue;
          const number = Number(score);
          if (!Number.isFinite(number) || number < 0) continue;
          scores[row] = Math.min(Math.round(number), maxFor(row));
        }
      }

      return {
        id: Number.isFinite(item?.id) ? Number(item.id) : index + 1,
        scores,
      };
    });

  if (players.length < GENERALA_MIN_PLAYERS) {
    while (players.length < GENERALA_MIN_PLAYERS) {
      players.push({ id: players.length + 1, scores: {} });
    }
  }

  return { version: 1, players };
}
