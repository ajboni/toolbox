import { DEFAULT_LOCALE, localizePath, type Locale } from '../lib/i18n';
import { CATEGORIES } from './site';
import { TOOLS } from './tools';

const TRANSLATED_PATHS: Set<string> = new Set([
  '/',
  ...CATEGORIES.filter((category) => category.es).map((category) => `/${category.slug}/`),
  ...TOOLS.filter((tool) => tool.es).map((tool) => tool.path),
]);

export function alternatePaths(path: string): Partial<Record<Locale, string>> {
  const base = localizePath(path, DEFAULT_LOCALE);

  if (!TRANSLATED_PATHS.has(base)) return {};

  return {
    en: localizePath(base, 'en'),
    es: localizePath(base, 'es'),
  };
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'es' : 'en';
}
