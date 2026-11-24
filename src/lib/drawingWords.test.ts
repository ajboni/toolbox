import { describe, expect, it } from 'vitest';
import {
  BUCKETS,
  WORDS,
  clockProgress,
  formatTime,
  isBucket,
  shuffle,
  wordsFor,
} from './drawingWords';

describe('word list', () => {
  it('has every bucket in both languages', () => {
    for (const locale of ['en', 'es'] as const) {
      for (const bucket of BUCKETS) {
        expect(wordsFor(locale, bucket).length).toBeGreaterThanOrEqual(24);
      }
    }
  });

  it('has no duplicates inside a language', () => {
    for (const locale of ['en', 'es'] as const) {
      const seen = new Set<string>();

      for (const bucket of BUCKETS) {
        for (const word of WORDS[locale][bucket]) {
          const key = word.toLowerCase();
          expect(seen.has(key), `${locale}: ${word}`).toBe(false);
          seen.add(key);
        }
      }
    }
  });

  it('has no empty or padded words', () => {
    for (const locale of ['en', 'es'] as const) {
      for (const bucket of BUCKETS) {
        for (const word of WORDS[locale][bucket]) {
          expect(word).toBe(word.trim());
          expect(word.length).toBeGreaterThan(0);
        }
      }
    }
  });
});

describe('isBucket', () => {
  it('accepts known buckets only', () => {
    expect(isBucket('easy')).toBe(true);
    expect(isBucket('medium')).toBe(true);
    expect(isBucket('hard')).toBe(true);
    expect(isBucket('impossible')).toBe(false);
  });
});

describe('shuffle', () => {
  it('keeps every item', () => {
    const source = ['a', 'b', 'c', 'd', 'e'];
    const shuffled = shuffle(source, () => 0.5);

    expect(shuffled).toHaveLength(source.length);
    expect([...shuffled].sort()).toEqual([...source].sort());
  });

  it('does not mutate the source', () => {
    const source = ['a', 'b', 'c'];
    shuffle(source, () => 0.25);

    expect(source).toEqual(['a', 'b', 'c']);
  });
});

describe('formatTime', () => {
  it('renders minutes and seconds', () => {
    expect(formatTime(60)).toBe('1:00');
    expect(formatTime(9)).toBe('0:09');
    expect(formatTime(90)).toBe('1:30');
  });

  it('never goes negative', () => {
    expect(formatTime(-5)).toBe('0:00');
  });
});

describe('clockProgress', () => {
  it('returns the fraction of time left', () => {
    expect(clockProgress(30, 60)).toBe(0.5);
    expect(clockProgress(60, 60)).toBe(1);
    expect(clockProgress(0, 60)).toBe(0);
  });

  it('clamps out of range values', () => {
    expect(clockProgress(90, 60)).toBe(1);
    expect(clockProgress(-5, 60)).toBe(0);
  });

  it('protects against a zero or invalid total', () => {
    expect(clockProgress(10, 0)).toBe(0);
    expect(clockProgress(10, Number.NaN)).toBe(0);
  });
});
