import {
  applyPercent,
  formatNumber,
  formatPercent,
  percentChange,
  percentOf,
  whatPercent,
} from './percent';
import {
  solveProportion,
  type ProportionTerm,
  type ProportionValues,
} from './proportion';
import type { Locale } from './i18n';
import type { ParamSchema } from './urlState';

export type PercentMode =
  | 'percent-of'
  | 'what-percent'
  | 'change'
  | 'add-subtract'
  | 'rule-of-three';

export const PERCENT_SCHEMAS: Record<PercentMode, ParamSchema> = {
  'percent-of': { p: 'number', v: 'number' },
  'what-percent': { part: 'number', whole: 'number' },
  change: { from: 'number', to: 'number' },
  'add-subtract': { v: 'number', p: 'number', op: 'string' },
  'rule-of-three': {
    a: 'number',
    b: 'number',
    c: 'number',
    x: 'number',
    unknown: 'string',
  },
};

export const PERCENT_DEFAULTS: Record<PercentMode, Record<string, string | number>> = {
  'percent-of': { p: 20, v: 100 },
  'what-percent': { part: 25, whole: 100 },
  change: { from: 100, to: 125 },
  'add-subtract': { v: 100, p: 20, op: 'add' },
  'rule-of-three': { a: 3, b: 5, c: 8, unknown: 'x' },
};

export interface PercentResult {
  value: string;
  unit: string;
  detail: string;
}

const TERMS: ProportionTerm[] = ['a', 'b', 'c', 'x'];

interface PercentText {
  invalid: string;
  wholeZero: string;
  startZero: string;
  divideZero: string;
  increase: string;
  decrease: string;
  noChange: (from: string, to: string) => string;
  change: (direction: string, percent: string, from: string, to: string) => string;
  percentOf: (percent: string, value: string, result: string) => string;
  whatPercent: (part: string, percent: string, whole: string) => string;
  solved: (
    a: string,
    b: string,
    c: string,
    x: string,
    unknown: string,
  ) => string;
}

const TEXT: Record<Locale, PercentText> = {
  en: {
    invalid: 'Enter all values to see the result.',
    wholeZero: 'The whole cannot be zero.',
    startZero: 'The starting value cannot be zero.',
    divideZero: 'Cannot divide by zero.',
    increase: 'Increase',
    decrease: 'Decrease',
    noChange: (from, to) => `No change from ${from} to ${to}.`,
    change: (direction, percent, from, to) =>
      `${direction} of ${percent} from ${from} to ${to}.`,
    percentOf: (percent, value, result) => `${percent} of ${value} is ${result}.`,
    whatPercent: (part, percent, whole) => `${part} is ${percent} of ${whole}.`,
    solved: (a, b, c, x, unknown) =>
      `${a} / ${b} = ${c} / ${x}, solved for ${unknown}.`,
  },
  es: {
    invalid: 'Ingresá todos los valores para ver el resultado.',
    wholeZero: 'El total no puede ser cero.',
    startZero: 'El valor inicial no puede ser cero.',
    divideZero: 'No se puede dividir por cero.',
    increase: 'Aumento',
    decrease: 'Disminución',
    noChange: (from, to) => `Sin cambios de ${from} a ${to}.`,
    change: (direction, percent, from, to) =>
      `${direction} de ${percent} de ${from} a ${to}.`,
    percentOf: (percent, value, result) => `${percent} de ${value} es ${result}.`,
    whatPercent: (part, percent, whole) =>
      `${part} es ${percent} de ${whole}.`,
    solved: (a, b, c, x, unknown) =>
      `${a} / ${b} = ${c} / ${x}, despejado ${unknown}.`,
  },
};

function asNumber(value: string | number | null | undefined): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null;
}

export function renderPercent(
  mode: PercentMode,
  values: Record<string, string | number | null | undefined>,
  locale: Locale = 'en',
): PercentResult {
  const text = TEXT[locale] ?? TEXT.en;
  const number = (value: number): string => formatNumber(value, 6, locale);
  const percent = (value: number): string => formatPercent(value, 6, locale);

  switch (mode) {
    case 'percent-of': {
      const p = asNumber(values.p);
      const v = asNumber(values.v);
      if (p == null || v == null) {
        return { value: '–', unit: '', detail: text.invalid };
      }
      const result = percentOf(p, v);
      return {
        value: number(result),
        unit: '',
        detail: text.percentOf(percent(p), number(v), number(result)),
      };
    }
    case 'what-percent': {
      const part = asNumber(values.part);
      const whole = asNumber(values.whole);
      if (part == null || whole == null) {
        return { value: '–', unit: '', detail: text.invalid };
      }
      const result = whatPercent(part, whole);
      if (result == null) {
        return { value: '–', unit: '', detail: text.wholeZero };
      }
      return {
        value: number(result),
        unit: '%',
        detail: text.whatPercent(number(part), percent(result), number(whole)),
      };
    }
    case 'change': {
      const from = asNumber(values.from);
      const to = asNumber(values.to);
      if (from == null || to == null) {
        return { value: '–', unit: '', detail: text.invalid };
      }
      const result = percentChange(from, to);
      if (result == null) {
        return { value: '–', unit: '', detail: text.startZero };
      }
      if (result === 0) {
        return {
          value: '0',
          unit: '%',
          detail: text.noChange(number(from), number(to)),
        };
      }
      return {
        value: number(result),
        unit: '%',
        detail: text.change(
          result > 0 ? text.increase : text.decrease,
          percent(Math.abs(result)),
          number(from),
          number(to),
        ),
      };
    }
    case 'add-subtract': {
      const v = asNumber(values.v);
      const p = asNumber(values.p);
      if (v == null || p == null) {
        return { value: '–', unit: '', detail: text.invalid };
      }
      const op = values.op === 'subtract' ? 'subtract' : 'add';
      const result = applyPercent(v, p, op);
      return {
        value: number(result),
        unit: '',
        detail: `${number(v)} ${op === 'subtract' ? '−' : '+'} ${percent(p)} = ${number(result)}.`,
      };
    }
    case 'rule-of-three': {
      const unknown: ProportionTerm =
        typeof values.unknown === 'string' &&
        TERMS.includes(values.unknown as ProportionTerm)
          ? (values.unknown as ProportionTerm)
          : 'x';
      const known: ProportionValues = {};
      for (const term of TERMS) {
        if (term === unknown) continue;
        const value = asNumber(values[term]);
        if (value == null) return { value: '–', unit: '', detail: text.invalid };
        known[term] = value;
      }
      const result = solveProportion(known, unknown);
      if (result == null) {
        return { value: '–', unit: '', detail: text.divideZero };
      }
      const resolved = { ...known, [unknown]: result } as Record<ProportionTerm, number>;
      return {
        value: number(result),
        unit: '',
        detail: text.solved(
          number(resolved.a),
          number(resolved.b),
          number(resolved.c),
          number(resolved.x),
          unknown.toUpperCase(),
        ),
      };
    }
  }
}
