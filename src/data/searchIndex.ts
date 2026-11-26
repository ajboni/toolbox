import { findCategory } from './site';
import { TOOLS, toolPath, toolText } from './tools';
import { DEFAULT_LOCALE, type Locale } from '../lib/i18n';
import type { SearchItem } from '../lib/search';

export function buildSearchIndex(locale: Locale = DEFAULT_LOCALE): SearchItem[] {
  return TOOLS.map((tool) => {
    const category = findCategory(tool.category);
    const text = toolText(tool, locale);
    const categoryName =
      category && locale === 'es' && category.es ? category.es.name : (category?.name ?? tool.category);

    return {
      path: toolPath(tool, locale),
      title: text.title,
      description: text.description,
      category: tool.category,
      categoryName,
      accent: category?.accent ?? 'violet',
      lang: locale === 'es' && !tool.es ? 'en' : undefined,
    };
  });
}

export const SEARCH_INDEX = buildSearchIndex();
