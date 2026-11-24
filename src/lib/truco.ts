export const TRUCO_TARGETS = [30, 24] as const;

export type TrucoTarget = (typeof TRUCO_TARGETS)[number];

export type TrucoTeam = 0 | 1;

export interface TrucoEntry {
  team: TrucoTeam;
  points: number;
  subtract?: boolean;
}

export interface TrucoState {
  version: 1;
  target: TrucoTarget;
  scores: [number, number];
  history: TrucoEntry[];
}

export const TRUCO_STORAGE_KEY = 'truco:game';
export const DEFAULT_TRUCO_TARGET: TrucoTarget = 30;
export const TRUCO_MIN_POINTS = 1;
export const TRUCO_MAX_POINTS = 30;
export const TRUCO_BOX_POINTS = 5;
const HISTORY_LIMIT = 300;

export function boxCount(target: TrucoTarget): number {
  return Math.ceil(target / TRUCO_BOX_POINTS);
}

export function boxStrokes(score: number, target: TrucoTarget): number[] {
  const capped = Math.min(Math.max(score, 0), target);

  return Array.from({ length: boxCount(target) }, (_, index) => {
    const filled = capped - index * TRUCO_BOX_POINTS;
    return Math.min(Math.max(filled, 0), TRUCO_BOX_POINTS);
  });
}

export function isTrucoTarget(value: unknown): value is TrucoTarget {
  return value === 30 || value === 24;
}

export function createTruco(target: TrucoTarget = DEFAULT_TRUCO_TARGET): TrucoState {
  return {
    version: 1,
    target,
    scores: [0, 0],
    history: [],
  };
}

export function halfOf(target: TrucoTarget): number {
  return target / 2;
}

export function winnerOf(state: TrucoState): TrucoTeam | null {
  if (state.scores[0] >= state.target) return 0;
  if (state.scores[1] >= state.target) return 1;
  return null;
}

export function isFinished(state: TrucoState): boolean {
  return winnerOf(state) !== null;
}

export function remainingPoints(state: TrucoState, team: TrucoTeam): number {
  return Math.max(0, state.target - state.scores[team]);
}

export function isBuena(state: TrucoState, team: TrucoTeam): boolean {
  return state.scores[team] >= halfOf(state.target);
}

export function addPoints(state: TrucoState, team: TrucoTeam, points: number): TrucoState {
  if (team !== 0 && team !== 1) return state;
  if (!Number.isInteger(points) || points < TRUCO_MIN_POINTS || points > TRUCO_MAX_POINTS) {
    return state;
  }
  if (isFinished(state)) return state;

  const scores: [number, number] = [state.scores[0], state.scores[1]];
  scores[team] += points;

  const history = [...state.history, { team, points }];
  if (history.length > HISTORY_LIMIT) history.splice(0, history.length - HISTORY_LIMIT);

  return { ...state, scores, history };
}

export function undoPoints(state: TrucoState): TrucoState {
  const last = state.history[state.history.length - 1];
  if (!last) return state;

  const scores: [number, number] = [state.scores[0], state.scores[1]];
  scores[last.team] = last.subtract
    ? scores[last.team] + last.points
    : Math.max(0, scores[last.team] - last.points);

  return { ...state, scores, history: state.history.slice(0, -1) };
}

export function removePoints(state: TrucoState, team: TrucoTeam, points = 1): TrucoState {
  if (team !== 0 && team !== 1) return state;
  if (!Number.isInteger(points) || points < TRUCO_MIN_POINTS || points > TRUCO_MAX_POINTS) {
    return state;
  }
  if (state.scores[team] <= 0) return state;

  const scores: [number, number] = [state.scores[0], state.scores[1]];
  scores[team] = Math.max(0, scores[team] - points);

  const history = [...state.history, { team, points, subtract: true }];
  if (history.length > HISTORY_LIMIT) history.splice(0, history.length - HISTORY_LIMIT);

  return { ...state, scores, history };
}

export function setTarget(state: TrucoState, target: TrucoTarget): TrucoState {
  if (state.target === target) return state;
  return { ...state, target };
}

export function resetTruco(state: TrucoState, target: TrucoTarget = state.target): TrucoState {
  return createTruco(target);
}

export function sanitizeTruco(value: unknown): TrucoState | null {
  if (typeof value !== 'object' || value === null) return null;

  const candidate = value as Partial<TrucoState>;
  const target = isTrucoTarget(candidate.target) ? candidate.target : DEFAULT_TRUCO_TARGET;
  const rawScores = Array.isArray(candidate.scores) ? candidate.scores : [];

  const cleanScore = (input: unknown): number => {
    const number = Number(input);
    if (!Number.isFinite(number) || number < 0) return 0;
    return Math.min(Math.floor(number), 999);
  };

  const scores: [number, number] = [cleanScore(rawScores[0]), cleanScore(rawScores[1])];

  const history: TrucoEntry[] = Array.isArray(candidate.history)
    ? candidate.history
        .filter((entry): entry is TrucoEntry => {
          if (typeof entry !== 'object' || entry === null) return false;
          const item = entry as Partial<TrucoEntry>;
          return (
            (item.team === 0 || item.team === 1) &&
            typeof item.points === 'number' &&
            Number.isFinite(item.points) &&
            item.points >= TRUCO_MIN_POINTS &&
            item.points <= TRUCO_MAX_POINTS
          );
        })
        .map((entry) =>
          entry.subtract === true
            ? { team: entry.team, points: entry.points, subtract: true }
            : { team: entry.team, points: entry.points },
        )
        .slice(-HISTORY_LIMIT)
    : [];

  return { version: 1, target, scores, history };
}
