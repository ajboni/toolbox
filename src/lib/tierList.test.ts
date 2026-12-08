import { describe, expect, it } from 'vitest';
import {
  BACKUP_VERSION,
  MAX_ITEMS,
  addEntries,
  addTier,
  boardToText,
  createBoard,
  deserializeBoard,
  emptyBoard,
  moveItem,
  moveTier,
  parseBackup,
  parseEntries,
  removeItem,
  removeTier,
  renameTier,
  serializeBoard,
  setTierColor,
  textColorFor,
  totalItems,
  updateItemText,
} from './tierList';

function itemIds(board: ReturnType<typeof createBoard>): string[] {
  return Object.keys(board.items);
}

function textFor(board: ReturnType<typeof createBoard>, ids: string[]): string[] {
  return ids.map((id) => board.items[id]);
}

describe('parseEntries', () => {
  it('splits one entry per line and trims blanks', () => {
    expect(parseEntries('  Pizza \n\nSushi\r\n  Tacos  ')).toEqual([
      'Pizza',
      'Sushi',
      'Tacos',
    ]);
  });

  it('keeps duplicates by default', () => {
    expect(parseEntries('Pizza\npizza')).toEqual(['Pizza', 'pizza']);
  });

  it('removes duplicates ignoring case when asked', () => {
    expect(parseEntries('Pizza\npizza\nSushi', { dedupe: true })).toEqual([
      'Pizza',
      'Sushi',
    ]);
  });

  it('stops at the limit', () => {
    expect(parseEntries('a\nb\nc', { limit: 2 })).toEqual(['a', 'b']);
  });

  it('handles empty input', () => {
    expect(parseEntries('')).toEqual([]);
  });
});

describe('createBoard', () => {
  it('starts with S to D tiers and everything in the pool', () => {
    const board = createBoard(['Pizza', 'Sushi']);

    expect(board.tiers.map((tier) => tier.label)).toEqual(['S', 'A', 'B', 'C', 'D']);
    expect(board.tiers.every((tier) => tier.items.length === 0)).toBe(true);
    expect(textFor(board, board.pool)).toEqual(['Pizza', 'Sushi']);
    expect(totalItems(board)).toBe(2);
  });

  it('skips blank entries', () => {
    const board = createBoard(['Pizza', '', '  ']);
    expect(totalItems(board)).toBe(1);
  });
});

describe('addEntries', () => {
  it('appends new items to the pool with fresh ids', () => {
    const board = addEntries(createBoard(['Pizza']), ['Sushi', 'Tacos']);
    expect(itemIds(board)).toEqual(['i1', 'i2', 'i3']);
    expect(textFor(board, board.pool)).toEqual(['Pizza', 'Sushi', 'Tacos']);
  });

  it('returns the same board when there is nothing to add', () => {
    const board = createBoard(['Pizza']);
    expect(addEntries(board, ['', '  '])).toBe(board);
  });

  it('caps the board at the maximum', () => {
    const board = createBoard(Array.from({ length: MAX_ITEMS }, (_, i) => `Item ${i}`));
    expect(addEntries(board, ['Extra'])).toBe(board);
  });
});

describe('moveItem', () => {
  it('moves an item from the pool into a tier at the requested index', () => {
    let board = createBoard(['Pizza', 'Sushi', 'Tacos']);
    const [pizza, sushi, tacos] = board.pool;

    board = moveItem(board, sushi, board.tiers[0].id);
    board = moveItem(board, tacos, board.tiers[0].id, 0);

    expect(textFor(board, board.tiers[0].items)).toEqual(['Tacos', 'Sushi']);
    expect(textFor(board, board.pool)).toEqual(['Pizza']);
    expect(pizza).toBeDefined();
  });

  it('reorders inside the same tier', () => {
    let board = createBoard(['Pizza', 'Sushi', 'Tacos']);
    const [pizza, sushi, tacos] = board.pool;
    const tier = board.tiers[0].id;
    board = moveItem(board, pizza, tier);
    board = moveItem(board, sushi, tier);
    board = moveItem(board, tacos, tier);

    board = moveItem(board, tacos, tier, 0);

    expect(textFor(board, board.tiers[0].items)).toEqual(['Tacos', 'Pizza', 'Sushi']);
  });

  it('returns the same board when the position does not change', () => {
    let board = createBoard(['Pizza', 'Sushi']);
    const tier = board.tiers[0].id;
    board = moveItem(board, board.pool[0], tier);
    expect(moveItem(board, board.tiers[0].items[0], tier, 0)).toBe(board);
  });

  it('sends an item back to the pool', () => {
    let board = createBoard(['Pizza']);
    const tier = board.tiers[0].id;
    board = moveItem(board, board.pool[0], tier);
    board = moveItem(board, board.tiers[0].items[0], null);

    expect(board.tiers[0].items).toEqual([]);
    expect(textFor(board, board.pool)).toEqual(['Pizza']);
  });

  it('ignores unknown items and tiers', () => {
    const board = createBoard(['Pizza']);
    expect(moveItem(board, 'missing', board.tiers[0].id)).toBe(board);
    expect(moveItem(board, board.pool[0], 'missing')).toBe(board);
  });
});

describe('items', () => {
  it('updates the text of an item', () => {
    let board = createBoard(['Pizza']);
    board = updateItemText(board, board.pool[0], '  Milanesa ');
    expect(board.items[board.pool[0]]).toBe('Milanesa');
  });

  it('ignores empty text and unknown items', () => {
    const board = createBoard(['Pizza']);
    expect(updateItemText(board, board.pool[0], '   ')).toBe(board);
    expect(updateItemText(board, 'missing', 'Milanesa')).toBe(board);
  });

  it('removes an item from the pool and its tier', () => {
    let board = createBoard(['Pizza', 'Sushi']);
    const tier = board.tiers[0].id;
    const pizza = board.pool[0];
    board = moveItem(board, pizza, tier);
    board = removeItem(board, pizza);

    expect(pizza in board.items).toBe(false);
    expect(board.tiers[0].items).toEqual([]);
    expect(totalItems(board)).toBe(1);
  });
});

describe('tiers', () => {
  it('adds a tier with the next free letter', () => {
    const board = addTier(createBoard([]));
    expect(board.tiers.map((tier) => tier.label)).toEqual(['S', 'A', 'B', 'C', 'D', 'E']);
  });

  it('keeps the sequence when a previous tier was renamed', () => {
    let board = createBoard([]);
    board = renameTier(board, board.tiers[0].id, 'God');
    expect(addTier(board).tiers.at(-1)?.label).toBe('E');
  });

  it('accepts a custom label and color', () => {
    const board = addTier(createBoard([]), 'Meh', 'zinc');
    expect(board.tiers.at(-1)).toMatchObject({ label: 'Meh', color: 'zinc' });
  });

  it('sends the items of a removed tier back to the pool', () => {
    let board = createBoard(['Pizza', 'Sushi']);
    const tier = board.tiers[0].id;
    board = moveItem(board, board.pool[0], tier);
    board = moveItem(board, board.pool[0], tier);
    board = removeTier(board, tier);

    expect(board.tiers).toHaveLength(4);
    expect(textFor(board, board.pool)).toEqual(['Pizza', 'Sushi']);
  });

  it('keeps at least one tier', () => {
    let board = createBoard([]);
    while (board.tiers.length > 1) board = removeTier(board, board.tiers[0].id);
    expect(removeTier(board, board.tiers[0].id)).toBe(board);
  });

  it('renames a tier and ignores empty names', () => {
    const board = createBoard([]);
    const id = board.tiers[0].id;
    expect(renameTier(board, id, ' God ').tiers[0].label).toBe('God');
    expect(renameTier(board, id, '   ')).toBe(board);
  });

  it('changes the color of a tier', () => {
    const board = createBoard([]);
    const id = board.tiers[0].id;
    const violet = setTierColor(board, id, 'violet');
    expect(violet.tiers[0].color).toBe('violet');
    expect(setTierColor(violet, id, 'violet')).toBe(violet);
  });

  it('moves a tier up and down within bounds', () => {
    const board = createBoard([]);
    const id = board.tiers[1].id;
    const moved = moveTier(board, id, -1);
    expect(moved.tiers[0].id).toBe(id);
    expect(moveTier(moved, id, -1)).toBe(moved);
    expect(moveTier(board, board.tiers.at(-1)!.id, 1)).toBe(board);
  });
});

describe('boardToText', () => {
  it('lists every non-empty tier and the pool', () => {
    let board = createBoard(['Pizza', 'Sushi', 'Tacos']);
    const [pizza, sushi, tacos] = board.pool;
    board = moveItem(board, pizza, board.tiers[0].id);
    board = moveItem(board, sushi, board.tiers[0].id);
    board = moveItem(board, tacos, board.tiers[1].id);

    expect(boardToText(board, 'Unranked')).toBe('S: Pizza, Sushi\nA: Tacos');
  });

  it('includes unranked items only when the pool has entries', () => {
    const board = createBoard(['Pizza']);
    expect(boardToText(board, 'Unranked')).toBe('Unranked: Pizza');
    expect(boardToText(emptyBoard(), 'Unranked')).toBe('');
  });
});

describe('backup', () => {
  it('round-trips tiers, colors, order and the pool', () => {
    let board = createBoard(['Pizza', 'Sushi', 'Tacos']);
    const [pizza, sushi, tacos] = board.pool;
    board = moveItem(board, pizza, board.tiers[0].id);
    board = moveItem(board, sushi, board.tiers[0].id);
    board = moveItem(board, tacos, board.tiers[1].id, 0);
    board = setTierColor(board, board.tiers[0].id, 'violet');
    board = renameTier(board, board.tiers[0].id, 'God');

    const restored = deserializeBoard(serializeBoard(board));

    expect(restored).not.toBeNull();
    expect(restored!.tiers.map((tier) => [tier.label, tier.color])).toEqual([
      ['God', 'violet'],
      ['A', 'orange'],
      ['B', 'amber'],
      ['C', 'emerald'],
      ['D', 'blue'],
    ]);
    expect(textFor(restored!, restored!.tiers[0].items)).toEqual(['Pizza', 'Sushi']);
    expect(textFor(restored!, restored!.tiers[1].items)).toEqual(['Tacos']);
  });

  it('serializes with a version and readable fields', () => {
    const backup = serializeBoard(createBoard(['Pizza']));
    expect(backup.version).toBe(BACKUP_VERSION);
    expect(backup.unranked).toEqual(['Pizza']);
  });

  it('parses a backup from a string', () => {
    const board = createBoard(['Pizza']);
    const restored = parseBackup(JSON.stringify(serializeBoard(board)));
    expect(restored).not.toBeNull();
    expect(textFor(restored!, restored!.pool)).toEqual(['Pizza']);
  });

  it('rejects invalid backups', () => {
    expect(parseBackup('not json')).toBeNull();
    expect(deserializeBoard(null)).toBeNull();
    expect(deserializeBoard({ version: 99, tiers: [] })).toBeNull();
    expect(deserializeBoard({ version: 1, tiers: [] })).toBeNull();
  });

  it('falls back to safe labels and colors', () => {
    const board = deserializeBoard({
      version: 1,
      tiers: [{ label: '   ', color: 'nope', items: ['Pizza'] }],
      unranked: [],
    });

    expect(board?.tiers[0].label).toBe('S');
    expect(board?.tiers[0].color).toBe('red');
  });

  it('caps imported items', () => {
    const items = Array.from({ length: MAX_ITEMS + 5 }, (_, i) => `Item ${i}`);
    const board = deserializeBoard({
      version: 1,
      tiers: [{ label: 'S', color: 'red', items }],
    });

    expect(totalItems(board!)).toBe(MAX_ITEMS);
  });
});

describe('textColorFor', () => {
  it('uses dark text on light background colors', () => {
    expect(textColorFor('amber')).toBe('#18181b');
    expect(textColorFor('lime')).toBe('#18181b');
  });

  it('uses white text on dark background colors', () => {
    expect(textColorFor('red')).toBe('#ffffff');
    expect(textColorFor('blue')).toBe('#ffffff');
    expect(textColorFor('zinc')).toBe('#ffffff');
  });
});
