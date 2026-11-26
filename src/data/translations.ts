import { DEFAULT_LOCALE, localizePath, type Locale } from '../lib/i18n';
import { OFFSETS } from './offsets';
import { OCCASIONS } from './occasions';
import { CATEGORIES } from './site';
import { TOOLS } from './tools';

function isTranslatedPath(path: string): boolean {
  if (path === '/' || path === '/search/' || path === '/changelog/') return true;
  if (CATEGORIES.some((category) => category.es && `/${category.slug}/` === path)) return true;
  if (OCCASIONS.some((occasion) => occasion.es && `/dates/days-until/${occasion.slug}/` === path)) {
    return true;
  }
  if (OFFSETS.some((offset) => offset.es && `/dates/days-from/${offset.slug}/` === path)) {
    return true;
  }
  return TOOLS.some((tool) => tool.es && tool.path === path);
}

export function alternatePaths(path: string): Partial<Record<Locale, string>> {
  const base = localizePath(path, DEFAULT_LOCALE);

  if (!isTranslatedPath(base)) return {};

  return {
    en: localizePath(base, 'en'),
    es: localizePath(base, 'es'),
  };
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'es' : 'en';
}
