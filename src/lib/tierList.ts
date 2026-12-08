export const TIER_COLORS = [
  'red',
  'orange',
  'amber',
  'lime',
  'emerald',
  'cyan',
  'blue',
  'violet',
  'fuchsia',
  'rose',
  'zinc',
] as const;

export type TierColor = (typeof TIER_COLORS)[number];

export const TIER_COLOR_HEX: Record<TierColor, string> = {
  red: '#ef4444',
  orange: '#f97316',
  amber: '#f59e0b',
  lime: '#84cc16',
  emerald: '#10b981',
  cyan: '#06b6d4',
  blue: '#3b82f6',
  violet: '#8b5cf6',
  fuchsia: '#d946ef',
  rose: '#f43f5e',
  zinc: '#71717a',
};

const DEFAULT_TIER_LABELS = ['S', 'A', 'B', 'C', 'D'];
const TIER_LABEL_POOL = ['S', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'];
const TIER_COLOR_CYCLE: TierColor[] = [
  'red',
  'orange',
  'amber',
  'emerald',
  'blue',
  'violet',
  'fuchsia',
  'rose',
  'cyan',
  'lime',
  'zinc',
];

export const MAX_ITEMS = 1000;
export const MAX_TIERS = 14;
export const MAX_ITEM_LENGTH = 300;
export const MAX_LABEL_LENGTH = 40;
export const BACKUP_VERSION = 1;

export interface Tier {
  id: string;
  label: string;
  color: TierColor;
  items: string[];
}

export interface Board {
  items: Record<string, string>;
  tiers: Tier[];
  pool: string[];
  nextItem: number;
  nextTier: number;
}

export interface TierListBackup {
  version: typeof BACKUP_VERSION;
  tiers: { label: string; color: TierColor; items: string[] }[];
  unranked: string[];
}

export interface ParseOptions {
  dedupe?: boolean;
  limit?: number;
}

function clampText(value: string): string {
  return value.trim().slice(0, MAX_ITEM_LENGTH);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeColor(value: unknown, fallback: TierColor): TierColor {
  return typeof value === 'string' && (TIER_COLORS as readonly string[]).includes(value)
    ? (value as TierColor)
    : fallback;
}

function normalizeLabel(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback;
  const label = value.trim().slice(0, MAX_LABEL_LENGTH);
  return label || fallback;
}

export function parseEntries(text: string, options: ParseOptions = {}): string[] {
  const limit = Math.max(0, options.limit ?? MAX_ITEMS);
  const seen = new Set<string>();
  const entries: string[] = [];

  for (const raw of text.split(/\r?\n/)) {
    const value = clampText(raw);
    if (!value) continue;
    if (options.dedupe) {
      const key = value.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
    }
    entries.push(value);
    if (entries.length >= limit) break;
  }

  return entries;
}

function defaultTiers(): { tiers: Tier[]; nextTier: number } {
  const tiers = DEFAULT_TIER_LABELS.map((label, index) => ({
    id: `t${index + 1}`,
    label,
    color: TIER_COLOR_CYCLE[index],
    items: [] as string[],
  }));
  return { tiers, nextTier: tiers.length + 1 };
}

export function emptyBoard(): Board {
  const { tiers, nextTier } = defaultTiers();
  return { items: {}, tiers, pool: [], nextItem: 1, nextTier };
}

export function createBoard(entries: string[]): Board {
  const board = emptyBoard();

  for (const raw of entries) {
    const text = clampText(raw);
    if (!text || board.pool.length >= MAX_ITEMS) continue;
    const id = `i${board.nextItem}`;
    board.nextItem += 1;
    board.items[id] = text;
    board.pool.push(id);
  }

  return board;
}

export function totalItems(board: Board): number {
  return Object.keys(board.items).length;
}

export function addEntries(board: Board, entries: string[]): Board {
  const free = MAX_ITEMS - totalItems(board);
  if (free <= 0) return board;

  const additions: string[] = [];
  for (const raw of entries) {
    if (additions.length >= free) break;
    const text = clampText(raw);
    if (text) additions.push(text);
  }
  if (additions.length === 0) return board;

  const items = { ...board.items };
  const pool = [...board.pool];
  let nextItem = board.nextItem;

  for (const text of additions) {
    const id = `i${nextItem}`;
    nextItem += 1;
    items[id] = text;
    pool.push(id);
  }

  return { ...board, items, pool, nextItem };
}

interface ItemLocation {
  list: 'pool' | string;
  index: number;
}

function locate(board: Board, itemId: string): ItemLocation | null {
  const poolIndex = board.pool.indexOf(itemId);
  if (poolIndex >= 0) return { list: 'pool', index: poolIndex };

  for (const tier of board.tiers) {
    const index = tier.items.indexOf(itemId);
    if (index >= 0) return { list: tier.id, index };
  }

  return null;
}

export function moveItem(
  board: Board,
  itemId: string,
  targetTierId: string | null,
  index: number = Number.POSITIVE_INFINITY,
): Board {
  if (!(itemId in board.items)) return board;

  const location = locate(board, itemId);
  if (!location) return board;

  const target = targetTierId ?? 'pool';
  if (target !== 'pool' && !board.tiers.some((tier) => tier.id === target)) return board;

  const tiers = board.tiers.map((tier) => ({
    ...tier,
    items: tier.items.filter((id) => id !== itemId),
  }));
  const pool = board.pool.filter((id) => id !== itemId);

  let list: string[];
  if (target === 'pool') list = pool;
  else {
    const tier = tiers.find((entry) => entry.id === target);
    if (!tier) return board;
    list = tier.items;
  }

  const position = Number.isFinite(index)
    ? Math.max(0, Math.min(Math.trunc(index), list.length))
    : list.length;

  if (location.list === target && position === location.index) return board;

  list.splice(position, 0, itemId);

  return { ...board, tiers, pool };
}

export function removeItem(board: Board, itemId: string): Board {
  if (!(itemId in board.items)) return board;

  const items = { ...board.items };
  delete items[itemId];

  return {
    ...board,
    items,
    pool: board.pool.filter((id) => id !== itemId),
    tiers: board.tiers.map((tier) => ({
      ...tier,
      items: tier.items.filter((id) => id !== itemId),
    })),
  };
}

export function updateItemText(board: Board, itemId: string, text: string): Board {
  if (!(itemId in board.items)) return board;
  const value = clampText(text);
  if (!value || value === board.items[itemId]) return board;
  return { ...board, items: { ...board.items, [itemId]: value } };
}

function nextTierLabel(board: Board): string {
  const used = new Set(board.tiers.map((tier) => tier.label.trim().toUpperCase()));
  for (let index = board.tiers.length; index < TIER_LABEL_POOL.length; index += 1) {
    if (!used.has(TIER_LABEL_POOL[index])) return TIER_LABEL_POOL[index];
  }
  const free = TIER_LABEL_POOL.find((label) => !used.has(label));
  return free ?? `T${board.tiers.length + 1}`;
}

function nextTierColor(board: Board): TierColor {
  return TIER_COLOR_CYCLE[board.tiers.length % TIER_COLOR_CYCLE.length];
}

export function addTier(board: Board, label?: string, color?: TierColor): Board {
  if (board.tiers.length >= MAX_TIERS) return board;

  const tier: Tier = {
    id: `t${board.nextTier}`,
    label: normalizeLabel(label, nextTierLabel(board)),
    color: color ?? nextTierColor(board),
    items: [],
  };

  return {
    ...board,
    tiers: [...board.tiers, tier],
    nextTier: board.nextTier + 1,
  };
}

export function removeTier(board: Board, tierId: string): Board {
  if (board.tiers.length <= 1) return board;
  const tier = board.tiers.find((entry) => entry.id === tierId);
  if (!tier) return board;

  return {
    ...board,
    tiers: board.tiers.filter((entry) => entry.id !== tierId),
    pool: [...tier.items, ...board.pool],
  };
}

export function renameTier(board: Board, tierId: string, label: string): Board {
  const tier = board.tiers.find((entry) => entry.id === tierId);
  if (!tier) return board;
  const value = normalizeLabel(label, '');
  if (!value || value === tier.label) return board;

  return {
    ...board,
    tiers: board.tiers.map((entry) =>
      entry.id === tierId ? { ...entry, label: value } : entry,
    ),
  };
}

export function setTierColor(board: Board, tierId: string, color: TierColor): Board {
  const tier = board.tiers.find((entry) => entry.id === tierId);
  if (!tier || tier.color === color) return board;

  return {
    ...board,
    tiers: board.tiers.map((entry) =>
      entry.id === tierId ? { ...entry, color } : entry,
    ),
  };
}

export function moveTier(board: Board, tierId: string, delta: number): Board {
  const index = board.tiers.findIndex((entry) => entry.id === tierId);
  if (index < 0) return board;
  const target = index + Math.sign(delta);
  if (target < 0 || target >= board.tiers.length || target === index) return board;

  const tiers = [...board.tiers];
  const [tier] = tiers.splice(index, 1);
  tiers.splice(target, 0, tier);
  return { ...board, tiers };
}

export function boardToText(board: Board, unrankedLabel: string): string {
  const lines: string[] = [];

  for (const tier of board.tiers) {
    if (tier.items.length === 0) continue;
    const values = tier.items.map((id) => board.items[id]).filter(Boolean);
    if (values.length > 0) lines.push(`${tier.label}: ${values.join(', ')}`);
  }

  if (board.pool.length > 0) {
    const values = board.pool.map((id) => board.items[id]).filter(Boolean);
    if (values.length > 0) lines.push(`${unrankedLabel}: ${values.join(', ')}`);
  }

  return lines.join('\n');
}

export function textColorFor(color: TierColor): string {
  return textColorForHex(TIER_COLOR_HEX[color]);
}

export function textColorForHex(hex: string): string {
  const value = hex.replace('#', '');
  const channels = [0, 2, 4].map((offset) => {
    const channel = Number.parseInt(value.slice(offset, offset + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  return luminance > 0.3 ? '#18181b' : '#ffffff';
}

export function serializeBoard(board: Board): TierListBackup {
  return {
    version: BACKUP_VERSION,
    tiers: board.tiers.map((tier) => ({
      label: tier.label,
      color: tier.color,
      items: tier.items.map((id) => board.items[id]).filter(Boolean),
    })),
    unranked: board.pool.map((id) => board.items[id]).filter(Boolean),
  };
}

export function serializeBackup(board: Board): string {
  return JSON.stringify(serializeBoard(board), null, 2);
}

export function deserializeBoard(value: unknown): Board | null {
  if (!isRecord(value) || value.version !== BACKUP_VERSION) return null;
  if (!Array.isArray(value.tiers) || value.tiers.length === 0) return null;

  const board = emptyBoard();
  board.tiers = [];
  board.pool = [];
  board.items = {};

  let count = 0;
  const pushItem = (raw: unknown): string | null => {
    if (count >= MAX_ITEMS) return null;
    if (typeof raw !== 'string') return null;
    const text = clampText(raw);
    if (!text) return null;
    const id = `i${board.nextItem}`;
    board.nextItem += 1;
    board.items[id] = text;
    count += 1;
    return id;
  };

  value.tiers.slice(0, MAX_TIERS).forEach((rawTier, index) => {
    if (!isRecord(rawTier) || !Array.isArray(rawTier.items)) return;

    const tier: Tier = {
      id: `t${index + 1}`,
      label: normalizeLabel(
        rawTier.label,
        TIER_LABEL_POOL[index] ?? `Tier ${index + 1}`,
      ),
      color: normalizeColor(rawTier.color, TIER_COLOR_CYCLE[index % TIER_COLOR_CYCLE.length]),
      items: [],
    };

    for (const rawItem of rawTier.items) {
      const id = pushItem(rawItem);
      if (id) tier.items.push(id);
    }

    board.tiers.push(tier);
  });

  if (board.tiers.length === 0) return null;
  board.nextTier = board.tiers.length + 1;

  if (Array.isArray(value.unranked)) {
    for (const rawItem of value.unranked) {
      const id = pushItem(rawItem);
      if (id) board.pool.push(id);
    }
  }

  return board;
}

export function parseBackup(text: string): Board | null {
  try {
    return deserializeBoard(JSON.parse(text) as unknown);
  } catch {
    return null;
  }
}
