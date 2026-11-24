export const DIEZMIL_TARGETS = [10000, 5000] as const;

export type DiezmilTarget = (typeof DIEZMIL_TARGETS)[number];

export interface DiezmilPlayer {
  id: number;
  total: number;
  turn: number;
  opened: boolean;
}

export interface DiezmilState {
  version: 1;
  target: DiezmilTarget;
  opening: boolean;
  players: DiezmilPlayer[];
  active: number;
}

export const DIEZMIL_STORAGE_KEY = 'diezmil:game';
export const DEFAULT_DIEZMIL_TARGET: DiezmilTarget = 10000;
export const DIEZMIL_MIN_PLAYERS = 2;
export const DIEZMIL_MAX_PLAYERS = 8;
export const DIEZMIL_OPENING_SCORE = 1000;

export function isDiezmilTarget(value: unknown): value is DiezmilTarget {
  return value === 10000 || value === 5000;
}

export function createDiezmil(
  target: DiezmilTarget = DEFAULT_DIEZMIL_TARGET,
  opening = true,
): DiezmilState {
  return {
    version: 1,
    target,
    opening,
    players: [
      { id: 1, total: 0, turn: 0, opened: false },
      { id: 2, total: 0, turn: 0, opened: false },
    ],
    active: 0,
  };
}

export function activePlayer(state: DiezmilState): DiezmilPlayer | undefined {
  return state.players[state.active];
}

export function winnerOf(state: DiezmilState): number | null {
  const index = state.players.findIndex((player) => player.total >= state.target);
  return index >= 0 ? index : null;
}

export function isFinished(state: DiezmilState): boolean {
  return winnerOf(state) !== null;
}

export function canBank(state: DiezmilState): boolean {
  const player = activePlayer(state);
  if (!player || isFinished(state)) return false;
  if (player.turn <= 0) return false;
  if (state.opening && !player.opened) return player.turn >= DIEZMIL_OPENING_SCORE;
  return true;
}

export function addTurnPoints(state: DiezmilState, points: number): DiezmilState {
  if (!Number.isInteger(points) || points < 0) return state;
  if (isFinished(state)) return state;

  const players = state.players.map((player, index) =>
    index === state.active ? { ...player, turn: player.turn + points } : player,
  );

  return { ...state, players };
}

function advance(state: DiezmilState, players: DiezmilPlayer[]): DiezmilState {
  const next = (state.active + 1) % players.length;
  return { ...state, players, active: next };
}

export function bankTurn(state: DiezmilState): DiezmilState {
  if (!canBank(state)) return state;

  const players = state.players.map((player, index) => {
    if (index !== state.active) return player;
    const total = player.total + player.turn;
    return {
      ...player,
      total,
      turn: 0,
      opened: player.opened || !state.opening || total >= DIEZMIL_OPENING_SCORE,
    };
  });

  return advance(state, players);
}

export function bustTurn(state: DiezmilState): DiezmilState {
  if (isFinished(state)) return state;

  const players = state.players.map((player, index) =>
    index === state.active ? { ...player, turn: 0 } : player,
  );

  return advance(state, players);
}

export function passTurn(state: DiezmilState): DiezmilState {
  if (isFinished(state)) return state;
  return advance(state, state.players);
}

export function setTarget(state: DiezmilState, target: DiezmilTarget): DiezmilState {
  if (state.target === target) return state;
  return { ...state, target };
}

export function setOpening(state: DiezmilState, opening: boolean): DiezmilState {
  if (state.opening === opening) return state;
  return { ...state, opening };
}

export function addPlayer(state: DiezmilState): DiezmilState {
  if (state.players.length >= DIEZMIL_MAX_PLAYERS) return state;

  const id = Math.max(0, ...state.players.map((player) => player.id)) + 1;
  return {
    ...state,
    players: [...state.players, { id, total: 0, turn: 0, opened: false }],
  };
}

export function removePlayer(state: DiezmilState): DiezmilState {
  if (state.players.length <= DIEZMIL_MIN_PLAYERS) return state;

  const players = state.players.slice(0, -1);
  return { ...state, players, active: Math.min(state.active, players.length - 1) };
}

export function resetDiezmil(state: DiezmilState): DiezmilState {
  return {
    ...state,
    players: state.players.map((player) => ({
      ...player,
      total: 0,
      turn: 0,
      opened: false,
    })),
    active: 0,
  };
}

export function sanitizeDiezmil(value: unknown): DiezmilState | null {
  if (typeof value !== 'object' || value === null) return null;

  const candidate = value as Partial<DiezmilState>;
  const target = isDiezmilTarget(candidate.target) ? candidate.target : DEFAULT_DIEZMIL_TARGET;
  const opening = candidate.opening !== false;

  const cleanNumber = (input: unknown): number => {
    const number = Number(input);
    if (!Number.isFinite(number) || number < 0) return 0;
    return Math.floor(number);
  };

  const rawPlayers = Array.isArray(candidate.players) ? candidate.players : [];
  const players: DiezmilPlayer[] = rawPlayers.slice(0, DIEZMIL_MAX_PLAYERS).map((raw, index) => {
    const item = raw as Partial<DiezmilPlayer>;
    return {
      id: Number.isFinite(item?.id) ? Number(item.id) : index + 1,
      total: cleanNumber(item?.total),
      turn: cleanNumber(item?.turn),
      opened: item?.opened === true,
    };
  });

  while (players.length < DIEZMIL_MIN_PLAYERS) {
    players.push({ id: players.length + 1, total: 0, turn: 0, opened: false });
  }

  const active = Number.isInteger(candidate.active) ? Number(candidate.active) : 0;

  return {
    version: 1,
    target,
    opening,
    players,
    active: Math.min(Math.max(active, 0), players.length - 1),
  };
}
