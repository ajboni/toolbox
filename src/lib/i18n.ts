export const LOCALES = ['en', 'es'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export interface LocalizedText {
  en: string;
  es?: string;
}

export const HREFLANG: Record<Locale, string> = { en: 'en', es: 'es' };

export const OG_LOCALE: Record<Locale, string> = { en: 'en_US', es: 'es_AR' };

export const LANGUAGE_LABEL: Record<Locale, string> = { en: 'English', es: 'Español' };

export function isLocale(value: unknown): value is Locale {
  return value === 'en' || value === 'es';
}

export function localized(value: LocalizedText | undefined, locale: Locale): string {
  if (!value) return '';
  return value[locale] ?? value.en;
}

export function localizePath(path: string, locale: Locale): string {
  const base = path.startsWith('/es/') || path === '/es' ? path.slice(3) || '/' : path;
  return locale === DEFAULT_LOCALE ? base : `/es${base === '/' ? '/' : base}`;
}

export function localeFromPath(path: string): Locale {
  return path === '/es' || path.startsWith('/es/') ? 'es' : DEFAULT_LOCALE;
}

export function searchIndexPath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/search.json' : '/es/search.json';
}

export function ogImagePath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/og-default.png' : '/og-default.es.png';
}

export interface UiCopy {
  skipToContent: string;
  fullScreen: string;
  exit: string;
  exitFullScreen: string;
  toggleNavigation: string;
  search: string;
  searchTools: string;
  searchPlaceholder: string;
  searchResults: string;
  searchHintTitle: string;
  searchHintBody: string;
  navigateHint: string;
  allResults: string;
  overview: string;
  comingSoon: string;
  toolsNav: string;
  recent: string;
  recentTools: string;
  builtAsStatic: string;
  newBadge: string;
  loadingTitle: string;
  loadingBody: string;
  unavailableTitle: string;
  unavailableBody: string;
  noToolsTitle: string;
  noToolsBody: string;
  noResults: string;
  toolsIndexed: (count: number) => string;
  resultCount: (count: number) => string;
}

const ENGLISH: UiCopy = {
  skipToContent: 'Skip to content',
  fullScreen: 'Full screen',
  exit: 'Exit',
  exitFullScreen: 'Exit full screen',
  toggleNavigation: 'Toggle navigation',
  search: 'Search',
  searchTools: 'Search tools',
  searchPlaceholder: 'Search tools, categories or keywords…',
  searchResults: 'Search results',
  searchHintTitle: 'Search the toolbox',
  searchHintBody: 'Type a tool name, category or keyword. Press Enter to browse everything.',
  navigateHint: '↑↓ navigate · ↵ open · esc close',
  allResults: 'All results',
  overview: 'Overview',
  comingSoon: 'Coming soon',
  toolsNav: 'Tools',
  recent: 'Recent',
  recentTools: 'Recent tools',
  builtAsStatic: 'Built as a static site.',
  newBadge: 'New',
  loadingTitle: 'Loading tools…',
  loadingBody: 'The search index is on its way.',
  unavailableTitle: 'Search is unavailable',
  unavailableBody: 'Open the full search page instead.',
  noToolsTitle: 'No tools found',
  noToolsBody: 'Try a shorter word, or press Enter to see the full directory.',
  noResults: 'No results',
  toolsIndexed: (count) => `${count} tools indexed`,
  resultCount: (count) => `${count} result${count === 1 ? '' : 's'}`,
};

const SPANISH: UiCopy = {
  skipToContent: 'Saltar al contenido',
  fullScreen: 'Pantalla completa',
  exit: 'Salir',
  exitFullScreen: 'Salir de pantalla completa',
  toggleNavigation: 'Mostrar u ocultar la navegación',
  search: 'Buscar',
  searchTools: 'Buscar herramientas',
  searchPlaceholder: 'Busca una herramienta, categoría o palabra clave…',
  searchResults: 'Resultados de búsqueda',
  searchHintTitle: 'Busca en la caja de herramientas',
  searchHintBody:
    'Escribe el nombre de una herramienta, una categoría o una palabra clave. Pulsa Enter para ver todo.',
  navigateHint: '↑↓ navegar · ↵ abrir · esc cerrar',
  allResults: 'Ver todos los resultados',
  overview: 'Resumen',
  comingSoon: 'Pronto',
  toolsNav: 'Herramientas',
  recent: 'Recientes',
  recentTools: 'Herramientas recientes',
  builtAsStatic: 'Sitio estático.',
  newBadge: 'Nuevo',
  loadingTitle: 'Cargando herramientas…',
  loadingBody: 'El índice de búsqueda está en camino.',
  unavailableTitle: 'La búsqueda no está disponible',
  unavailableBody: 'Abre la página de búsqueda completa mientras tanto.',
  noToolsTitle: 'No encontramos herramientas',
  noToolsBody: 'Prueba con una palabra más corta o pulsa Enter para ver el directorio completo.',
  noResults: 'Sin resultados',
  toolsIndexed: (count) => `${count} herramientas indexadas`,
  resultCount: (count) => `${count} resultado${count === 1 ? '' : 's'}`,
};

export const UI: Record<Locale, UiCopy> = { en: ENGLISH, es: SPANISH };

export function ui(locale: Locale): UiCopy {
  return UI[locale] ?? UI[DEFAULT_LOCALE];
}
