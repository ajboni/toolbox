export type DelimiterMode =
  | 'auto'
  | 'none'
  | 'tab'
  | 'comma'
  | 'semicolon'
  | 'pipe'
  | 'spaces'
  | 'custom';

export type ResolvedDelimiter = Exclude<DelimiterMode, 'auto'>;

export type SortMode = 'none' | 'asc' | 'desc';

export type FilterMode = 'none' | 'contains' | 'regex';

export interface TemplateOptions {
  delimiter?: DelimiterMode;
  customDelimiter?: string;
  header?: boolean;
  trim?: boolean;
  skipBlank?: boolean;
  filterMode?: FilterMode;
  filter?: string;
  dedupe?: boolean;
  sort?: SortMode;
  limit?: number;
  suffix?: string;
}

export interface TemplateIssue {
  message: string;
  line?: number;
}

export interface RenderedRow {
  line: number;
  cells: string[];
  output: string;
}

export interface TemplateResult {
  output: string;
  rows: RenderedRow[];
  columns: number;
  parsedRows: number;
  emittedRows: number;
  delimiter: ResolvedDelimiter;
  header: string[];
  issues: TemplateIssue[];
}

export interface TemplatePreset {
  id: string;
  label: string;
  pattern: string;
  options: TemplateOptions;
  sample: string;
}

const MAX_ROWS = 10000;
const MAX_ISSUES = 20;
const MAX_PAD = 1000;

const DELIMITER_CANDIDATES: { mode: ResolvedDelimiter; char?: string; spaces?: boolean }[] = [
  { mode: 'tab', char: '\t' },
  { mode: 'comma', char: ',' },
  { mode: 'semicolon', char: ';' },
  { mode: 'pipe', char: '|' },
  { mode: 'spaces', spaces: true },
];

const DELIMITER_CHARS: Partial<Record<ResolvedDelimiter, string>> = {
  tab: '\t',
  comma: ',',
  semicolon: ';',
  pipe: '|',
};

interface ParsedRow {
  line: number;
  raw: string;
  cells: string[];
}

interface RowContext {
  cells: string[];
  raw: string;
  number: number;
  headers: Map<string, number>;
  issues: TemplateIssue[];
}

interface Call {
  name: string;
  args: Arg[];
}

type Arg =
  | { kind: 'text'; value: string }
  | { kind: 'ref'; value: string }
  | { kind: 'header'; value: string }
  | { kind: 'call'; call: Call };

interface ParsedCall {
  call: Call | null;
  end: number;
  error?: string;
}

function clampInt(raw: string, min: number, max: number): number {
  const value = Number.parseInt(raw.trim(), 10);
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

function titleCase(value: string): string {
  return value.replace(/[\p{L}\p{N}]+/gu, (word) => {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });
}

const TRANSFORMS: Record<string, (args: string[]) => string> = {
  upper: ([value = '']) => value.toUpperCase(),
  lower: ([value = '']) => value.toLowerCase(),
  trim: ([value = '']) => value.trim(),
  title: ([value = '']) => titleCase(value),
  pad: ([value = '', width = '0', fill = ' ']) => {
    const size = clampInt(width, 0, MAX_PAD);
    return value.padEnd(size, fill === '' ? ' ' : fill);
  },
  substr: ([value = '', start = '1', length]) => {
    const from = clampInt(start, 1, Number.MAX_SAFE_INTEGER) - 1;
    if (length === undefined || length.trim() === '') return value.slice(from);
    const size = clampInt(length, 0, Number.MAX_SAFE_INTEGER);
    return value.slice(from, from + size);
  },
  replace: ([value = '', find = '', replacement = '']) => {
    if (find === '') return value;
    return value.split(find).join(replacement);
  },
};

function normalizeName(name: string): string {
  return name.trim().replace(/\s+/g, ' ').toLowerCase();
}

function addIssue(issues: TemplateIssue[], message: string, line?: number): void {
  if (issues.length >= MAX_ISSUES) return;
  if (issues.some((issue) => issue.message === message)) return;
  issues.push(line === undefined ? { message } : { message, line });
}

function countOutsideQuotes(line: string, char: string): number {
  let count = 0;
  let inQuotes = false;
  let atFieldStart = true;

  for (let index = 0; index < line.length; index++) {
    const current = line[index];
    if (inQuotes) {
      if (current === '"') {
        if (line[index + 1] === '"') {
          index++;
          continue;
        }
        inQuotes = false;
      }
      continue;
    }
    if (current === char) {
      count++;
      atFieldStart = true;
      continue;
    }
    if (current === '"' && atFieldStart) {
      inQuotes = true;
      continue;
    }
    atFieldStart = false;
  }

  return count;
}

function countSpaceRuns(line: string): number {
  return line.trim().match(/ {2,}/g)?.length ?? 0;
}

export function detectDelimiter(lines: string[]): ResolvedDelimiter {
  const sample = lines.filter((line) => line.trim() !== '').slice(0, 5);
  if (sample.length === 0) return 'none';
  const minimum = Math.ceil(sample.length / 2);

  let best: { mode: ResolvedDelimiter; score: number } | null = null;
  for (const candidate of DELIMITER_CANDIDATES) {
    const counts = sample.map((line) =>
      candidate.spaces ? countSpaceRuns(line) : countOutsideQuotes(line, candidate.char ?? ''),
    );
    if (counts.filter((count) => count > 0).length < minimum) continue;
    const score = counts.reduce((total, count) => total + count, 0);
    if (!best || score > best.score) best = { mode: candidate.mode, score };
  }
  return best?.mode ?? 'none';
}

function splitChars(line: string, char: string): string[] {
  const cells: string[] = [];
  let index = 0;

  while (index <= line.length) {
    let cell = '';
    if (line[index] === '"') {
      index++;
      while (index < line.length) {
        if (line[index] === '"') {
          if (line[index + 1] === '"') {
            cell += '"';
            index += 2;
            continue;
          }
          index++;
          break;
        }
        cell += line[index];
        index++;
      }
      while (index < line.length && line[index] !== char) {
        cell += line[index];
        index++;
      }
    } else {
      while (index < line.length && line[index] !== char) {
        cell += line[index];
        index++;
      }
    }

    cells.push(cell);
    if (index >= line.length) break;
    index++;
  }

  return cells;
}

function splitterFor(delimiter: ResolvedDelimiter): {
  delimiter: ResolvedDelimiter;
  split: (line: string) => string[];
} {
  const char = DELIMITER_CHARS[delimiter];
  if (char) return { delimiter, split: (line) => splitChars(line, char) };
  if (delimiter === 'spaces') {
    return {
      delimiter,
      split: (line) => line.trim().split(/ {2,}/),
    };
  }
  return { delimiter: 'none', split: (line) => [line] };
}

function resolveSplitter(
  lines: string[],
  options: TemplateOptions,
  issues: TemplateIssue[],
): { delimiter: ResolvedDelimiter; split: (line: string) => string[] } {
  if (options.delimiter === 'custom') {
    const source = (options.customDelimiter ?? '').trim();
    if (source === '') {
      addIssue(issues, 'Custom separator is empty, using auto detection.');
    } else {
      try {
        const regex = new RegExp(source);
        if (regex.test('')) {
          addIssue(issues, 'Custom separator matches an empty string, using auto detection.');
        } else {
          return { delimiter: 'custom', split: (line) => line.split(regex) };
        }
      } catch {
        addIssue(issues, 'Invalid custom separator, using auto detection.');
      }
    }
  }

  const delimiter =
    options.delimiter === undefined || options.delimiter === 'auto' || options.delimiter === 'custom'
      ? detectDelimiter(lines)
      : options.delimiter;
  return splitterFor(delimiter);
}

function resolveRef(ref: string, context: RowContext): string {
  if (ref === 'NR') return String(context.number);
  if (ref === 'NF') return context.cells.at(-1) ?? '';
  const index = Number(ref);
  if (!Number.isFinite(index) || index < 0) return '';
  if (index === 0) return context.raw;
  return context.cells[index - 1] ?? '';
}

function headerValue(name: string, context: RowContext): string {
  const index = context.headers.get(normalizeName(name));
  return index === undefined ? '' : context.cells[index] ?? '';
}

function argValue(arg: Arg, context: RowContext): string {
  switch (arg.kind) {
    case 'text':
      return arg.value;
    case 'ref':
      return resolveRef(arg.value, context);
    case 'header':
      return headerValue(arg.value, context);
    case 'call':
      return evaluateCall(arg.call, context);
  }
}

function evaluateCall(call: Call, context: RowContext): string {
  const transform = TRANSFORMS[call.name];
  if (!transform) return '';
  return transform(call.args.map((arg) => argValue(arg, context)));
}

function parseArg(text: string, start: number): { arg: Arg; end: number } | null {
  const char = text[start] ?? '';

  if (char === '"' || char === "'") {
    let value = '';
    let index = start + 1;
    while (index < text.length) {
      const current = text[index] ?? '';
      if (current === '\\' && index + 1 < text.length) {
        const next = text[index + 1] ?? '';
        if (next === char || next === '\\') {
          value += next;
          index += 2;
          continue;
        }
      }
      if (current === char) return { arg: { kind: 'text', value }, end: index + 1 };
      value += current;
      index++;
    }
    return null;
  }

  if (char === '$') {
    const ref = /^(?:\d+|NR|NF)/.exec(text.slice(start + 1));
    if (ref) return { arg: { kind: 'ref', value: ref[0] }, end: start + 1 + ref[0].length };
    return null;
  }

  if (char === '{') {
    const close = text.indexOf('}', start + 1);
    if (close === -1) return null;
    return { arg: { kind: 'header', value: text.slice(start + 1, close) }, end: close + 1 };
  }

  if (/[A-Za-z]/.test(char)) {
    const nested = parseCall(text, start);
    if (nested.call) return { arg: { kind: 'call', call: nested.call }, end: nested.end };
    if (nested.error) return null;
  }

  let index = start;
  while (index < text.length && text[index] !== ',' && text[index] !== ')') index++;
  const value = text.slice(start, index).trim();
  if (value === '') return null;
  return { arg: { kind: 'text', value }, end: index };
}

function parseCall(text: string, start: number): ParsedCall {
  const nameMatch = /^[A-Za-z][A-Za-z0-9_]*/.exec(text.slice(start));
  if (!nameMatch) return { call: null, end: start + 1 };

  const name = nameMatch[0].toLowerCase();
  if (!Object.prototype.hasOwnProperty.call(TRANSFORMS, name)) {
    return { call: null, end: start + 1 };
  }

  let index = start + nameMatch[0].length;
  while (index < text.length && /\s/.test(text[index] ?? '')) index++;
  if (text[index] !== '(') return { call: null, end: start + 1 };
  index++;

  const args: Arg[] = [];
  while (true) {
    while (index < text.length && /\s/.test(text[index] ?? '')) index++;
    if (index >= text.length) {
      return { call: null, end: text.length, error: `Unclosed ${name}() call` };
    }
    if (text[index] === ')') {
      index++;
      break;
    }

    const arg = parseArg(text, index);
    if (!arg) {
      return { call: null, end: text.length, error: `Malformed ${name}() call` };
    }
    args.push(arg.arg);
    index = arg.end;

    while (index < text.length && /\s/.test(text[index] ?? '')) index++;
    if (index >= text.length) {
      return { call: null, end: text.length, error: `Unclosed ${name}() call` };
    }
    if (text[index] === ',') {
      index++;
      continue;
    }
    if (text[index] === ')') {
      index++;
      break;
    }
    return { call: null, end: Math.min(index + 1, text.length), error: `Malformed ${name}() call` };
  }

  return { call: { name, args }, end: index };
}

function renderPattern(pattern: string, context: RowContext): string {
  let output = '';
  let index = 0;

  while (index < pattern.length) {
    const char = pattern[index] ?? '';

    if (char === '$') {
      if (pattern[index + 1] === '$') {
        output += '$';
        index += 2;
        continue;
      }
      const ref = /^(?:\d+|NR|NF)/.exec(pattern.slice(index + 1));
      if (ref) {
        output += resolveRef(ref[0], context);
        index += 1 + ref[0].length;
        continue;
      }
      output += '$';
      index++;
      continue;
    }

    if (char === '{') {
      const close = pattern.indexOf('}', index + 1);
      if (close !== -1) {
        const key = normalizeName(pattern.slice(index + 1, close));
        const column = key === '' ? undefined : context.headers.get(key);
        if (column !== undefined) {
          output += context.cells[column] ?? '';
          index = close + 1;
          continue;
        }
      }
      output += '{';
      index++;
      continue;
    }

    if (/[A-Za-z]/.test(char)) {
      const parsed = parseCall(pattern, index);
      if (parsed.call) {
        output += evaluateCall(parsed.call, context);
        index = parsed.end;
        continue;
      }
      if (parsed.error) {
        addIssue(context.issues, parsed.error, context.number);
        output += pattern.slice(index, parsed.end);
        index = parsed.end;
        continue;
      }
    }

    output += char;
    index++;
  }

  return output;
}

export function renderTemplate(
  input: string,
  pattern: string,
  options: TemplateOptions = {},
): TemplateResult {
  const issues: TemplateIssue[] = [];
  const delimiterMode = options.delimiter ?? 'auto';
  const headerEnabled = options.header ?? false;
  const trim = options.trim ?? true;
  const skipBlank = options.skipBlank ?? true;
  const filterMode = options.filterMode ?? 'none';
  const filter = options.filter ?? '';
  const dedupe = options.dedupe ?? false;
  const sort = options.sort ?? 'none';
  const limit = options.limit ?? 0;
  const suffix = options.suffix ?? '';

  const lines = input.replace(/\r\n?/g, '\n').split('\n');
  const splitter = resolveSplitter(lines, { delimiter: delimiterMode, customDelimiter: options.customDelimiter }, issues);

  const parsed: ParsedRow[] = lines.map((raw, position) => ({
    line: position + 1,
    raw,
    cells: splitter.split(raw),
  }));

  let header: string[] = [];
  let start = 0;
  if (headerEnabled) {
    const first = parsed.findIndex((row) => row.raw.trim() !== '');
    if (first !== -1) {
      header = parsed[first].cells.map((cell) => cell.trim());
      start = first + 1;
    }
  }

  const headerIndex = new Map<string, number>();
  header.forEach((name, column) => {
    const key = normalizeName(name);
    if (key !== '' && !headerIndex.has(key)) headerIndex.set(key, column);
  });

  let rows = parsed.slice(start).filter((row) => !skipBlank || row.raw.trim() !== '');
  if (trim) {
    rows = rows.map((row) => ({ ...row, cells: row.cells.map((cell) => cell.trim()) }));
  }

  const columns = Math.max(header.length, 0, ...rows.map((row) => row.cells.length));
  const parsedRows = rows.length;

  if (filterMode !== 'none' && filter.trim() !== '') {
    if (filterMode === 'contains') {
      const needle = filter.toLowerCase();
      rows = rows.filter((row) => row.raw.toLowerCase().includes(needle));
    } else {
      try {
        const regex = new RegExp(filter);
        rows = rows.filter((row) => regex.test(row.raw));
      } catch {
        addIssue(issues, `Invalid filter pattern: ${filter}`);
      }
    }
  }

  if (dedupe) {
    const seen = new Set<string>();
    rows = rows.filter((row) => {
      const key = row.cells.join('\u0000');
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  if (sort !== 'none') {
    rows = [...rows].sort((a, b) => {
      const result = a.raw.localeCompare(b.raw, undefined, { numeric: true, sensitivity: 'base' });
      return sort === 'desc' ? -result : result;
    });
  }

  if (limit > 0) rows = rows.slice(0, limit);
  if (rows.length > MAX_ROWS) {
    rows = rows.slice(0, MAX_ROWS);
    addIssue(issues, `Only the first ${MAX_ROWS.toLocaleString('en')} rows are shown.`);
  }

  const rendered: RenderedRow[] = rows.map((row) => {
    const context: RowContext = {
      cells: row.cells,
      raw: row.raw,
      number: row.line,
      headers: headerIndex,
      issues,
    };
    return {
      line: row.line,
      cells: row.cells,
      output: renderPattern(pattern, context) + suffix,
    };
  });

  return {
    output: pattern === '' ? '' : rendered.map((row) => row.output).join('\n'),
    rows: rendered,
    columns,
    parsedRows,
    emittedRows: rendered.length,
    delimiter: splitter.delimiter,
    header,
    issues,
  };
}

const PEOPLE_SAMPLE = `Ada Lovelace,ada@example.com
Grace Hopper,grace@example.com
Alan Turing,alan@example.com`;

export const DEFAULT_TEMPLATE_OPTIONS: TemplateOptions = {
  delimiter: 'auto',
  customDelimiter: '',
  header: false,
  trim: true,
  skipBlank: true,
  filterMode: 'none',
  filter: '',
  dedupe: false,
  sort: 'none',
  limit: 0,
  suffix: '',
};

export const TEMPLATE_PRESETS: TemplatePreset[] = [
  {
    id: 'sql-insert',
    label: 'CSV to INSERT',
    pattern: "INSERT INTO users (name, email) VALUES ('$1', '$2');",
    options: { ...DEFAULT_TEMPLATE_OPTIONS },
    sample: PEOPLE_SAMPLE,
  },
  {
    id: 'markdown-links',
    label: 'Markdown links',
    pattern: '- [$1]($2)',
    options: { ...DEFAULT_TEMPLATE_OPTIONS },
    sample: `Ada Lovelace,https://example.com/ada
Grace Hopper,https://example.com/grace`,
  },
  {
    id: 'json-lines',
    label: 'JSON lines',
    pattern: '{"name": "$1", "email": "$2"}',
    options: { ...DEFAULT_TEMPLATE_OPTIONS },
    sample: PEOPLE_SAMPLE,
  },
  {
    id: 'rename-files',
    label: 'Rename files',
    pattern: 'mv "$1" "photo-$NR.jpg"',
    options: { ...DEFAULT_TEMPLATE_OPTIONS },
    sample: `beach.jpeg
sunset.png`,
  },
  {
    id: 'swap-columns',
    label: 'Swap two columns',
    pattern: '$2,$1',
    options: { ...DEFAULT_TEMPLATE_OPTIONS },
    sample: `Lovelace,Ada
Hopper,Grace`,
  },
  {
    id: 'header-column',
    label: 'Extract a column',
    pattern: '{email}',
    options: { ...DEFAULT_TEMPLATE_OPTIONS, header: true },
    sample: `name,email
Ada Lovelace,ada@example.com
Grace Hopper,grace@example.com`,
  },
];

export const DEFAULT_PRESET_ID = 'sql-insert';

export function findPreset(id: string): TemplatePreset {
  return TEMPLATE_PRESETS.find((preset) => preset.id === id) ?? TEMPLATE_PRESETS[0];
}

export function describeTemplate(
  result: TemplateResult,
  locale: 'en' | 'es' = 'en',
): string {
  if (result.parsedRows === 0) {
    return locale === 'es'
      ? 'No hay filas para completar. Pegá una fila por línea.'
      : 'No rows to fill. Paste one row per line.';
  }
  const words =
    locale === 'es'
      ? { row: 'fila', rows: 'filas', of: 'de', column: 'columna', columns: 'columnas' }
      : { row: 'row', rows: 'rows', of: 'of', column: 'column', columns: 'columns' };
  const rowsLabel = result.parsedRows === 1 ? words.row : words.rows;
  const rows =
    result.emittedRows === result.parsedRows
      ? `${result.parsedRows} ${rowsLabel}`
      : `${result.emittedRows} ${words.of} ${result.parsedRows} ${rowsLabel}`;
  const columns = `${result.columns} ${result.columns === 1 ? words.column : words.columns}`;
  return `${rows} · ${columns}`;
}
