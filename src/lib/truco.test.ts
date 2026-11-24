import { describe, expect, it } from 'vitest';
import {
  DEFAULT_TRUCO_TARGET,
  addPoints,
  boxCount,
  boxStrokes,
  createTruco,
  halfOf,
  isBuena,
  isFinished,
  isTrucoTarget,
  remainingPoints,
  removePoints,
  resetTruco,
  sanitizeTruco,
  setTarget,
  undoPoints,
  winnerOf,
} from './truco';

describe('createTruco', () => {
  it('starts empty at 30 by default', () => {
    const state = createTruco();

    expect(state.target).toBe(DEFAULT_TRUCO_TARGET);
    expect(state.scores).toEqual([0, 0]);
    expect(state.history).toEqual([]);
    expect(winnerOf(state)).toBeNull();
  });

  it('accepts the 24 variant', () => {
    expect(createTruco(24).target).toBe(24);
  });
});

describe('isTrucoTarget', () => {
  it('accepts only 24 and 30', () => {
    expect(isTrucoTarget(30)).toBe(true);
    expect(isTrucoTarget(24)).toBe(true);
    expect(isTrucoTarget(15)).toBe(false);
    expect(isTrucoTarget('30')).toBe(false);
  });
});

describe('addPoints', () => {
  it('adds the points to the right team', () => {
    const state = addPoints(createTruco(), 1, 2);

    expect(state.scores).toEqual([0, 2]);
    expect(state.history).toEqual([{ team: 1, points: 2 }]);
  });

  it('accepts every hand value from 1 to 5', () => {
    let state = createTruco();

    for (const points of [1, 2, 3, 4, 5]) state = addPoints(state, 0, points);

    expect(state.scores[0]).toBe(15);
  });

  it('ignores invalid amounts', () => {
    const state = createTruco();

    expect(addPoints(state, 0, 0)).toBe(state);
    expect(addPoints(state, 0, 31)).toBe(state);
    expect(addPoints(state, 0, 1.5)).toBe(state);
  });

  it('accepts the points a falta envido is worth', () => {
    const state = addPoints(createTruco(30), 1, 18);

    expect(state.scores[1]).toBe(18);
  });

  it('does not mutate the previous state', () => {
    const state = createTruco();
    addPoints(state, 0, 3);

    expect(state.scores).toEqual([0, 0]);
    expect(state.history).toEqual([]);
  });

  it('stops accepting points once somebody won', () => {
    const won = addPoints(createTruco(24), 0, 5);
    const state = addPoints(addPoints(addPoints(won, 0, 5), 0, 5), 0, 5);
    const finished = addPoints(addPoints(state, 0, 5), 1, 5);

    expect(winnerOf(finished)).toBe(0);
    expect(addPoints(finished, 1, 1).scores).toEqual(finished.scores);
  });
});

describe('undoPoints', () => {
  it('removes the last entry', () => {
    const state = undoPoints(addPoints(addPoints(createTruco(), 0, 3), 1, 2));

    expect(state.scores).toEqual([3, 0]);
    expect(state.history).toHaveLength(1);
  });

  it('does nothing on an empty history', () => {
    const state = createTruco();

    expect(undoPoints(state)).toBe(state);
  });

  it('brings back a finished game', () => {
    const won = addPoints(createTruco(24), 0, 24);
    const state = undoPoints(won);

    expect(winnerOf(won)).toBe(0);
    expect(winnerOf(state)).toBeNull();
  });
});

describe('winner and progress', () => {
  it('needs the target, not more', () => {
    const state = addPoints(createTruco(24), 1, 5);

    expect(winnerOf(addPoints(addPoints(addPoints(addPoints(state, 1, 5), 1, 5), 1, 5), 1, 4))).toBe(1);
  });

  it('counts remaining points', () => {
    const state = addPoints(createTruco(30), 0, 3);

    expect(remainingPoints(state, 0)).toBe(27);
    expect(remainingPoints(state, 1)).toBe(30);
  });

  it('splits malas and buenas at half the target', () => {
    expect(halfOf(30)).toBe(15);
    expect(halfOf(24)).toBe(12);

    const state = addPoints(addPoints(addPoints(createTruco(24), 0, 5), 0, 5), 0, 2);

    expect(isBuena(state, 0)).toBe(true);
    expect(isBuena(state, 1)).toBe(false);
  });

  it('reports the game as finished', () => {
    expect(isFinished(addPoints(createTruco(24), 0, 5))).toBe(false);
    expect(isFinished(createTruco())).toBe(false);
  });
});

describe('target and reset', () => {
  it('changes the target without touching the score', () => {
    const state = setTarget(addPoints(createTruco(30), 0, 4), 24);

    expect(state.target).toBe(24);
    expect(state.scores[0]).toBe(4);
  });

  it('keeps the current target when resetting', () => {
    expect(resetTruco(createTruco(24)).target).toBe(24);
  });
});

describe('boxes', () => {
  it('needs six boxes for 30 and five for 24', () => {
    expect(boxCount(30)).toBe(6);
    expect(boxCount(24)).toBe(5);
  });

  it('starts empty', () => {
    expect(boxStrokes(0, 30)).toEqual([0, 0, 0, 0, 0, 0]);
  });

  it('fills a box every five points', () => {
    expect(boxStrokes(3, 30)).toEqual([3, 0, 0, 0, 0, 0]);
    expect(boxStrokes(5, 30)).toEqual([5, 0, 0, 0, 0, 0]);
    expect(boxStrokes(12, 30)).toEqual([5, 5, 2, 0, 0, 0]);
  });

  it('caps at the target', () => {
    expect(boxStrokes(30, 30)).toEqual([5, 5, 5, 5, 5, 5]);
    expect(boxStrokes(31, 30)).toEqual([5, 5, 5, 5, 5, 5]);
    expect(boxStrokes(24, 24)).toEqual([5, 5, 5, 5, 4]);
  });

  it('never goes negative', () => {
    expect(boxStrokes(-4, 24)).toEqual([0, 0, 0, 0, 0]);
  });

  it('keeps as many strokes as points', () => {
    for (let score = 0; score <= 30; score += 1) {
      const strokes = boxStrokes(score, 30).reduce((total, value) => total + value, 0);
      expect(strokes).toBe(score);
    }
  });
});

describe('removePoints', () => {
  it('takes one point back', () => {
    const state = removePoints(addPoints(createTruco(), 0, 2), 0);

    expect(state.scores[0]).toBe(1);
    expect(state.history.at(-1)).toEqual({ team: 0, points: 1, subtract: true });
  });

  it('never goes below zero', () => {
    const state = createTruco();

    expect(removePoints(state, 0)).toBe(state);
    expect(removePoints(addPoints(state, 0, 1), 0, 5).scores[0]).toBe(0);
  });

  it('ignores invalid amounts and teams', () => {
    const state = addPoints(createTruco(), 0, 3);

    expect(removePoints(state, 0, 0)).toBe(state);
    expect(removePoints(state, 3 as 0, 1)).toBe(state);
  });

  it('is undone by adding the point back', () => {
    const state = removePoints(addPoints(createTruco(), 1, 4), 1);
    const undone = undoPoints(state);

    expect(state.scores[1]).toBe(3);
    expect(undone.scores[1]).toBe(4);
    expect(undone.history).toHaveLength(1);
  });

  it('can keep subtracting after the undo', () => {
    let state = addPoints(createTruco(), 0, 1);
    state = removePoints(state, 0);
    state = undoPoints(state);
    state = removePoints(state, 0);

    expect(state.scores[0]).toBe(0);
  });
});

describe('sanitizeTruco', () => {
  it('rejects garbage', () => {
    expect(sanitizeTruco(null)).toBeNull();
    expect(sanitizeTruco('nope')).toBeNull();
    expect(sanitizeTruco(42)).toBeNull();
  });

  it('rebuilds a valid state', () => {
    const state = sanitizeTruco({
      target: 24,
      scores: [23, 12],
      history: [{ team: 0, points: 3 }],
    });

    expect(state).toEqual({
      version: 1,
      target: 24,
      scores: [23, 12],
      history: [{ team: 0, points: 3 }],
    });
  });

  it('repairs scores and drops bad entries', () => {
    const state = sanitizeTruco({
      target: 15,
      scores: [-4, '7'],
      history: [{ team: 3, points: 2 }, { team: 1, points: 99 }, { team: 0, points: 2 }],
    });

    expect(state).toEqual({
      version: 1,
      target: 30,
      scores: [0, 7],
      history: [{ team: 0, points: 2 }],
    });
  });
});
