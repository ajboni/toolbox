import { describe, expect, it } from 'vitest';
import {
  GENERALA_ROWS,
  addPlayer,
  clearSheet,
  createGenerala,
  isGeneralaRow,
  leaderIndex,
  maxFor,
  removePlayer,
  sanitizeGenerala,
  scoreRange,
  setScore,
  totalFor,
} from './generala';

describe('scoreRange', () => {
  it('gives each number five dice', () => {
    expect(scoreRange('1')).toEqual([5, 5]);
    expect(scoreRange('6')).toEqual([30, 30]);
  });

  it('knows the armada and servida values', () => {
    expect(scoreRange('escalera')).toEqual([20, 25]);
    expect(scoreRange('full')).toEqual([30, 35]);
    expect(scoreRange('poker')).toEqual([40, 45]);
    expect(scoreRange('generala')).toEqual([50, 55]);
    expect(scoreRange('doble')).toEqual([100, 100]);
  });
});

describe('maxFor', () => {
  it('returns the highest allowed value', () => {
    expect(maxFor('1')).toBe(5);
    expect(maxFor('escalera')).toBe(25);
    expect(maxFor('full')).toBe(35);
    expect(maxFor('poker')).toBe(45);
    expect(maxFor('generala')).toBe(55);
    expect(maxFor('doble')).toBe(100);
  });
});

describe('setScore', () => {
  it('fills a cell', () => {
    const state = setScore(createGenerala(), 0, '6', 18);

    expect(state.players[0].scores['6']).toBe(18);
  });

  it('clamps to the category maximum', () => {
    const state = setScore(createGenerala(), 0, '1', 30);

    expect(state.players[0].scores['1']).toBe(5);
  });

  it('accepts the servida value', () => {
    expect(setScore(createGenerala(), 0, 'escalera', 25).players[0].scores.escalera).toBe(25);
    expect(setScore(createGenerala(), 0, 'full', 35).players[0].scores.full).toBe(35);
    expect(setScore(createGenerala(), 0, 'poker', 45).players[0].scores.poker).toBe(45);
    expect(setScore(createGenerala(), 0, 'generala', 55).players[0].scores.generala).toBe(55);
  });

  it('clamps past the servida value', () => {
    expect(setScore(createGenerala(), 0, 'escalera', 30).players[0].scores.escalera).toBe(25);
    expect(setScore(createGenerala(), 0, 'full', 40).players[0].scores.full).toBe(35);
    expect(setScore(createGenerala(), 0, 'poker', 50).players[0].scores.poker).toBe(45);
    expect(setScore(createGenerala(), 0, 'generala', 60).players[0].scores.generala).toBe(55);
  });

  it('clears a cell with null', () => {
    const filled = setScore(createGenerala(), 0, 'full', 30);
    const state = setScore(filled, 0, 'full', null);

    expect(state.players[0].scores.full).toBeUndefined();
  });

  it('ignores unknown players and negative values', () => {
    const state = createGenerala();

    expect(setScore(state, 9, 'full', 30)).toBe(state);
    expect(setScore(state, 0, 'full', -5)).toBe(state);
  });

  it('does not mutate the previous state', () => {
    const state = createGenerala();
    setScore(state, 0, 'full', 30);

    expect(state.players[0].scores).toEqual({});
  });
});

describe('totals and leader', () => {
  it('sums the played categories', () => {
    let state = createGenerala();
    state = setScore(state, 0, '1', 3);
    state = setScore(state, 0, 'full', 30);
    state = setScore(state, 0, 'poker', 40);

    expect(totalFor(state.players[0])).toBe(73);
  });

  it('returns no leader while everybody is at zero', () => {
    expect(leaderIndex(createGenerala())).toBeNull();
  });

  it('returns the single leader', () => {
    let state = setScore(createGenerala(), 0, 'generala', 50);
    state = setScore(state, 1, '1', 5);

    expect(leaderIndex(state)).toBe(0);
  });

  it('returns null on a tie', () => {
    let state = setScore(createGenerala(), 0, '1', 5);
    state = setScore(state, 1, '2', 5);

    expect(leaderIndex(state)).toBeNull();
  });
});

describe('players', () => {
  it('starts with two players', () => {
    expect(createGenerala().players).toHaveLength(2);
  });

  it('adds and removes players within the limits', () => {
    let state = createGenerala();
    for (let index = 0; index < 10; index += 1) state = addPlayer(state);

    expect(state.players).toHaveLength(6);
    expect(state.players[5].id).toBe(6);

    for (let index = 0; index < 10; index += 1) state = removePlayer(state);

    expect(state.players).toHaveLength(2);
  });

  it('keeps scores of the remaining players', () => {
    let state = setScore(createGenerala(), 1, 'full', 30);
    state = addPlayer(state);
    state = removePlayer(state);

    expect(state.players[1].scores.full).toBe(30);
  });
});

describe('clearSheet', () => {
  it('empties every cell and keeps the players', () => {
    const state = clearSheet(setScore(setScore(createGenerala(), 0, 'full', 30), 1, '1', 5));

    expect(state.players).toHaveLength(2);
    expect(state.players[0].scores).toEqual({});
    expect(state.players[1].scores).toEqual({});
  });
});

describe('sanitizeGenerala', () => {
  it('rejects garbage', () => {
    expect(sanitizeGenerala(null)).toBeNull();
    expect(sanitizeGenerala('x')).toBeNull();
  });

  it('rebuilds a sheet and clamps scores', () => {
    const state = sanitizeGenerala({
      escalera: 25,
      players: [
        { id: 1, scores: { escalera: 99, full: 10, nope: 5 } },
        { id: 2, scores: {} },
      ],
    });

    expect(state).not.toBeNull();
    expect(state!.players[0].scores).toEqual({ escalera: 25, full: 10 });
  });

  it('drops the old escalera setting', () => {
    const state = sanitizeGenerala({
      version: 1,
      escalera: 20,
      players: [{ id: 1, scores: { escalera: 25 } }, { id: 2, scores: {} }],
    });

    expect(state).toEqual({
      version: 1,
      players: [
        { id: 1, scores: { escalera: 25 } },
        { id: 2, scores: {} },
      ],
    });
  });

  it('always returns at least two players', () => {
    const state = sanitizeGenerala({ players: [] });

    expect(state!.players).toHaveLength(2);
  });

  it('drops extra players beyond the limit', () => {
    const players = Array.from({ length: 9 }, (_, index) => ({ id: index + 1, scores: {} }));
    const state = sanitizeGenerala({ players });

    expect(state!.players).toHaveLength(6);
  });
});

describe('rows', () => {
  it('lists every category once', () => {
    expect(new Set(GENERALA_ROWS).size).toBe(GENERALA_ROWS.length);
    expect(GENERALA_ROWS).toHaveLength(11);
  });

  it('validates a row', () => {
    expect(isGeneralaRow('generala')).toBe(true);
    expect(isGeneralaRow('nope')).toBe(false);
  });
});
