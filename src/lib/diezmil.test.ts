import { describe, expect, it } from 'vitest';
import {
  DIEZMIL_OPENING_SCORE,
  addPlayer,
  addTurnPoints,
  bankTurn,
  bustTurn,
  canBank,
  createDiezmil,
  isDiezmilTarget,
  isFinished,
  passTurn,
  removePlayer,
  resetDiezmil,
  sanitizeDiezmil,
  setOpening,
  setTarget,
  winnerOf,
} from './diezmil';

describe('createDiezmil', () => {
  it('starts with two players at zero', () => {
    const state = createDiezmil();

    expect(state.target).toBe(10000);
    expect(state.opening).toBe(true);
    expect(state.players).toHaveLength(2);
    expect(state.active).toBe(0);
    expect(winnerOf(state)).toBeNull();
  });

  it('accepts the 5000 target', () => {
    expect(createDiezmil(5000).target).toBe(5000);
  });
});

describe('turn points', () => {
  it('adds points to the active player', () => {
    const state = addTurnPoints(createDiezmil(), 350);

    expect(state.players[0].turn).toBe(350);
    expect(state.players[1].turn).toBe(0);
  });

  it('ignores invalid amounts', () => {
    const state = createDiezmil();

    expect(addTurnPoints(state, -50)).toBe(state);
    expect(addTurnPoints(state, 1.5)).toBe(state);
  });

  it('does not mutate the previous state', () => {
    const state = createDiezmil();
    addTurnPoints(state, 100);

    expect(state.players[0].turn).toBe(0);
  });
});

describe('banking', () => {
  it('moves the turn points into the total and passes the turn', () => {
    const state = bankTurn(addTurnPoints(createDiezmil(), 1200));

    expect(state.players[0].total).toBe(1200);
    expect(state.players[0].turn).toBe(0);
    expect(state.players[0].opened).toBe(true);
    expect(state.active).toBe(1);
  });

  it('requires 1000 to open while opening is on', () => {
    const short = addTurnPoints(createDiezmil(), 600);

    expect(canBank(short)).toBe(false);
    expect(bankTurn(short)).toBe(short);

    const enough = addTurnPoints(createDiezmil(), DIEZMIL_OPENING_SCORE);

    expect(canBank(enough)).toBe(true);
  });

  it('lets a player bank anything when opening is off', () => {
    const state = addTurnPoints(setOpening(createDiezmil(), false), 50);
    const banked = bankTurn(state);

    expect(canBank(state)).toBe(true);
    expect(banked.players[0].total).toBe(50);
    expect(banked.players[0].opened).toBe(true);
  });

  it('does not bank zero points', () => {
    const state = createDiezmil();

    expect(canBank(state)).toBe(false);
    expect(bankTurn(state)).toBe(state);
  });

  it('only needs to open once', () => {
    let state = bankTurn(addTurnPoints(createDiezmil(), 1000));
    state = passTurn(state);
    state = bankTurn(addTurnPoints(state, 100));

    expect(state.players[0].opened).toBe(true);
    expect(state.players[0].total).toBe(1100);
  });
});

describe('bust and pass', () => {
  it('loses the turn points and passes', () => {
    const state = bustTurn(addTurnPoints(createDiezmil(), 500));

    expect(state.players[0].turn).toBe(0);
    expect(state.players[0].total).toBe(0);
    expect(state.active).toBe(1);
  });

  it('passes without changing points', () => {
    const state = passTurn(addTurnPoints(createDiezmil(), 300));

    expect(state.players[0].turn).toBe(300);
    expect(state.active).toBe(1);
  });

  it('wraps around the table', () => {
    const state = passTurn(passTurn(createDiezmil()));

    expect(state.active).toBe(0);
  });
});

describe('winning', () => {
  it('wins at the target', () => {
    const state = bankTurn(addTurnPoints(createDiezmil(5000), 5000));

    expect(winnerOf(state)).toBe(0);
    expect(isFinished(state)).toBe(true);
  });

  it('stops accepting points after the win', () => {
    const won = bankTurn(addTurnPoints(createDiezmil(5000), 5000));

    expect(addTurnPoints(won, 100).players[1].turn).toBe(0);
    expect(canBank(won)).toBe(false);
  });

  it('keeps the win when the target changes', () => {
    const won = bankTurn(addTurnPoints(createDiezmil(5000), 5000));
    const state = setTarget(won, 10000);

    expect(winnerOf(state)).toBeNull();
    expect(state.players[0].total).toBe(5000);
  });
});

describe('players', () => {
  it('adds and removes players within the limits', () => {
    let state = createDiezmil();
    for (let index = 0; index < 12; index += 1) state = addPlayer(state);

    expect(state.players).toHaveLength(8);

    for (let index = 0; index < 12; index += 1) state = removePlayer(state);

    expect(state.players).toHaveLength(2);
  });

  it('keeps the active player in range', () => {
    let state = createDiezmil();
    state = addPlayer(state);
    state = passTurn(state);
    state = passTurn(state);
    state = passTurn(state);

    expect(state.active).toBe(0);

    state = removePlayer(state);
    state = removePlayer(state);

    expect(state.active).toBeLessThan(state.players.length);
  });
});

describe('resetDiezmil', () => {
  it('clears totals but keeps the players and settings', () => {
    let state = bankTurn(addTurnPoints(createDiezmil(5000), 5000));
    state = resetDiezmil(state);

    expect(state.players.every((player) => player.total === 0)).toBe(true);
    expect(state.players).toHaveLength(2);
    expect(state.target).toBe(5000);
    expect(state.active).toBe(0);
  });
});

describe('sanitizeDiezmil', () => {
  it('rejects garbage', () => {
    expect(sanitizeDiezmil(null)).toBeNull();
    expect(sanitizeDiezmil('x')).toBeNull();
  });

  it('repairs a stored game', () => {
    const state = sanitizeDiezmil({
      target: 100,
      opening: false,
      active: 9,
      players: [
        { id: 1, total: 1200, turn: -3, opened: true },
        { id: 2, total: 'x', turn: 50, opened: 1 },
      ],
    });

    expect(state).toEqual({
      version: 1,
      target: 10000,
      opening: false,
      active: 1,
      players: [
        { id: 1, total: 1200, turn: 0, opened: true },
        { id: 2, total: 0, turn: 50, opened: false },
      ],
    });
  });

  it('always returns two players', () => {
    expect(sanitizeDiezmil({ players: [] })!.players).toHaveLength(2);
  });

  it('validates the targets', () => {
    expect(isDiezmilTarget(10000)).toBe(true);
    expect(isDiezmilTarget(5000)).toBe(true);
    expect(isDiezmilTarget(3000)).toBe(false);
  });
});
