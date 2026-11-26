import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LOCALE,
  LOCALES,
  UI,
  categoryPath,
  changelogPath,
  homePath,
  isLocale,
  localizePath,
  localeFromPath,
  localized,
  ogImagePath,
  searchIndexPath,
  searchPath,
  ui,
} from './i18n';

describe('localized', () => {
  it('returns the requested language when present', () => {
    expect(localized({ en: 'Hello', es: 'Hola' }, 'es')).toBe('Hola');
  });

  it('falls back to English when the translation is missing', () => {
    expect(localized({ en: 'Hello' }, 'es')).toBe('Hello');
  });

  it('returns an empty string for missing text', () => {
    expect(localized(undefined, 'es')).toBe('');
  });
});

describe('localizePath', () => {
  it('keeps English paths untouched', () => {
    expect(localizePath('/games/drawing-words/', 'en')).toBe('/games/drawing-words/');
  });

  it('prefixes Spanish paths', () => {
    expect(localizePath('/games/drawing-words/', 'es')).toBe('/es/games/drawing-words/');
  });

  it('does not double the prefix', () => {
    expect(localizePath('/es/games/drawing-words/', 'es')).toBe('/es/games/drawing-words/');
    expect(localizePath('/es/games/drawing-words/', 'en')).toBe('/games/drawing-words/');
  });

  it('handles the home page', () => {
    expect(localizePath('/', 'es')).toBe('/es/');
    expect(localizePath('/es/', 'en')).toBe('/');
  });
});

describe('localeFromPath', () => {
  it('detects Spanish paths', () => {
    expect(localeFromPath('/es/')).toBe('es');
    expect(localeFromPath('/es/games/')).toBe('es');
  });

  it('defaults to English', () => {
    expect(localeFromPath('/')).toBe('en');
    expect(localeFromPath('/games/')).toBe('en');
    expect(localeFromPath('/estado/')).toBe('en');
  });
});

describe('isLocale', () => {
  it('accepts only configured locales', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('es')).toBe(true);
    expect(isLocale('pt')).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
});

describe('index and image paths', () => {
  it('points Spanish pages at the Spanish index and image', () => {
    expect(searchIndexPath('en')).toBe('/search.json');
    expect(searchIndexPath('es')).toBe('/es/search.json');
    expect(ogImagePath('en')).toBe('/og-default.png');
    expect(ogImagePath('es')).toBe('/og-default.es.png');
  });
});

describe('shell paths', () => {
  it('keeps the English routes unprefixed', () => {
    expect(homePath('en')).toBe('/');
    expect(searchPath('en')).toBe('/search/');
    expect(changelogPath('en')).toBe('/changelog/');
    expect(categoryPath('text', 'en')).toBe('/text/');
  });

  it('prefixes every Spanish route', () => {
    expect(homePath('es')).toBe('/es/');
    expect(searchPath('es')).toBe('/es/search/');
    expect(changelogPath('es')).toBe('/es/changelog/');
    expect(categoryPath('text', 'es')).toBe('/es/text/');
  });
});

describe('UI dictionary', () => {
  const english = Object.entries(UI.en) as [keyof typeof UI.en, unknown][];
  const spanish = Object.entries(UI.es) as [keyof typeof UI.es, unknown][];

  it('has the same keys in both languages', () => {
    expect(spanish.map(([key]) => key).sort()).toEqual(english.map(([key]) => key).sort());
  });

  it('never leaves a string empty', () => {
    for (const locale of LOCALES) {
      const copy = ui(locale);

      for (const [key, value] of Object.entries(copy)) {
        if (typeof value !== 'string') continue;
        expect(value.trim(), `${locale}.${key}`).not.toBe('');
        expect(value, `${locale}.${key}`).not.toContain('—');
      }
    }
  });

  it('renders counts for both languages', () => {
    expect(ui(DEFAULT_LOCALE).resultCount(1)).toContain('1');
    expect(ui('es').toolsIndexed(12)).toContain('12');
    expect(ui('en').toolCount(1)).toBe('1 tool');
    expect(ui('en').toolCount(4)).toBe('4 tools');
    expect(ui('es').toolCount(1)).toBe('1 herramienta');
    expect(ui('es').toolCount(4)).toBe('4 herramientas');
  });
});
