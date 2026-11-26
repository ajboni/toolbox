import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { CHANGELOG } from './changelog';
import { CATEGORIES } from './site';
import { TOOLS } from './tools';
import { buildSearchIndex } from './searchIndex';
import { alternatePaths } from './translations';

const here = dirname(fileURLToPath(import.meta.url));

function spanishRoute(path: string): string {
  const trimmed = path.replace(/\/$/, '');
  if (trimmed.startsWith('/converters/')) {
    return join(here, '../pages/es/converters/[dimension].astro');
  }
  return join(here, `../pages/es${trimmed}.astro`);
}

describe('translation parity', () => {
  it('gives every tool a Spanish page', () => {
    const missing = TOOLS.filter((tool) => !tool.es).map((tool) => tool.path);

    expect(missing).toEqual([]);
  });

  it('gives every tool a Spanish route file', () => {
    for (const tool of TOOLS) {
      expect(existsSync(spanishRoute(tool.path)), tool.path).toBe(true);
    }
  });

  it('gives every category a Spanish page and route file', () => {
    for (const category of CATEGORIES) {
      expect(category.es, category.slug).toBeDefined();
      expect(
        existsSync(new URL(`../pages/es/${category.slug}/index.astro`, import.meta.url)),
        category.slug,
      ).toBe(true);
    }
  });

  it('publishes the Spanish home page', () => {
    expect(existsSync(new URL('../pages/es/index.astro', import.meta.url))).toBe(true);
  });

  it('lists every translated tool in the Spanish search index', () => {
    const index = buildSearchIndex('es');

    for (const tool of TOOLS) {
      const es = tool.es;
      expect(es, tool.path).toBeDefined();
      if (!es) continue;

      const item = index.find((entry) => entry.path === `/es${tool.path}`);

      expect(item?.title, tool.path).toBe(es.title);
      expect(item?.description, tool.path).toBe(es.description);
    }
  });

  it('pairs locales only when the page is translated', () => {
    for (const tool of TOOLS) {
      expect(alternatePaths(tool.path), tool.path).toEqual(
        tool.es ? { en: tool.path, es: `/es${tool.path}` } : {},
      );
    }

    expect(alternatePaths('/')).toEqual({ en: '/', es: '/es/' });
    expect(alternatePaths('/es/')).toEqual({ en: '/', es: '/es/' });
    expect(alternatePaths('/search/')).toEqual({ en: '/search/', es: '/es/search/' });
    expect(alternatePaths('/changelog/')).toEqual({
      en: '/changelog/',
      es: '/es/changelog/',
    });
    expect(alternatePaths('/games/')).toEqual({ en: '/games/', es: '/es/games/' });
    expect(alternatePaths('/dates/days-until/christmas/')).toEqual({
      en: '/dates/days-until/christmas/',
      es: '/es/dates/days-until/christmas/',
    });
    expect(alternatePaths('/dates/days-from/30-days/')).toEqual({
      en: '/dates/days-from/30-days/',
      es: '/es/dates/days-from/30-days/',
    });
    expect(alternatePaths('/text/')).toEqual({ en: '/text/', es: '/es/text/' });
  });

  it('keeps Spanish changelog notes in sync', () => {
    for (const entry of CHANGELOG) {
      if (!entry.notesEs) continue;

      expect(entry.notesEs, entry.date).toHaveLength(entry.notes?.length ?? 0);
    }
  });
});
