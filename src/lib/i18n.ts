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

export function homePath(locale: Locale): string {
  return localizePath('/', locale);
}

export function searchPath(locale: Locale): string {
  return localizePath('/search/', locale);
}

export function changelogPath(locale: Locale): string {
  return localizePath('/changelog/', locale);
}

export function categoryPath(slug: string, locale: Locale): string {
  return localizePath(`/${slug}/`, locale);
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
  breadcrumb: string;
  howItWorks: string;
  language: string;
  linkCopied: string;
  copied: string;
  copyFailed: string;
  home: string;
  changelog: string;
  categories: string;
  latestAdditions: string;
  whatsNew: string;
  allTools: string;
  searchAndFilter: string;
  all: string;
  filterByCategory: string;
  freeInstant: string;
  englishOnlyNote: string;
  searchIntro: string;
  enableJs: string;
  searchUnavailableBody: string;
  searchNoToolsBody: string;
  searchNoToolsCategoryBody: string;
  changelogIntro: string;
  changelogLegacyNote: string;
  homeTitle: string;
  homeIntro: (count: number) => string;
  toolCount: (count: number) => string;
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
  breadcrumb: 'Breadcrumb',
  language: 'Language',
  howItWorks: 'How it works',
  linkCopied: 'Link copied',
  copied: 'Copied',
  copyFailed: 'Copy failed',
  home: 'Home',
  changelog: 'Changelog',
  categories: 'Categories',
  latestAdditions: 'Latest additions',
  whatsNew: "What's new",
  allTools: 'All tools',
  searchAndFilter: 'Search and filter',
  all: 'All',
  filterByCategory: 'Filter by category',
  freeInstant: 'Free, instant and no sign-up required.',
  englishOnlyNote: 'Tools without a Spanish version open in English.',
  searchIntro:
    'Find a tool by name, category or keyword. Filters are shareable, and the full directory is always one click away.',
  enableJs:
    'Enable JavaScript to search live. You can still browse every tool in the directory below.',
  searchUnavailableBody: 'Reload the page, or browse every tool from the home page.',
  searchNoToolsBody: 'Try another word, or press All to browse everything.',
  searchNoToolsCategoryBody: 'Try another word, or switch back to All.',
  changelogIntro:
    'Every new tool and improvement, newest first. Follow what changed and jump straight to the tool.',
  changelogLegacyNote: 'Entries published before the Spanish edition are shown in English.',
  homeTitle: 'A pile of small, useful web tools',
  homeIntro: (count) =>
    `A pile of ${count} small, useful web tools. Every tool lives on its own page: open it, get your answer, close it.`,
  toolCount: (count) => `${count} tool${count === 1 ? '' : 's'}`,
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
  searchPlaceholder: 'Buscá una herramienta, categoría o palabra clave…',
  searchResults: 'Resultados de búsqueda',
  searchHintTitle: 'Buscá en la caja de herramientas',
  searchHintBody:
    'Escribí el nombre de una herramienta, una categoría o una palabra clave. Apretá Enter para ver todo.',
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
  unavailableBody: 'Abrí la página de búsqueda completa mientras tanto.',
  noToolsTitle: 'No encontramos herramientas',
  noToolsBody: 'Probá con una palabra más corta o apretá Enter para ver el directorio completo.',
  noResults: 'Sin resultados',
  breadcrumb: 'Migas de pan',
  language: 'Idioma',
  howItWorks: 'Cómo funciona',
  linkCopied: 'Enlace copiado',
  copied: 'Copiado',
  copyFailed: 'No se pudo copiar',
  home: 'Inicio',
  changelog: 'Novedades',
  categories: 'Categorías',
  latestAdditions: 'Últimas herramientas',
  whatsNew: 'Novedades',
  allTools: 'Todas las herramientas',
  searchAndFilter: 'Buscar y filtrar',
  all: 'Todas',
  filterByCategory: 'Filtrar por categoría',
  freeInstant: 'Gratis, al instante y sin registro.',
  englishOnlyNote: 'Las herramientas sin versión en español se abren en inglés.',
  searchIntro:
    'Encontrá una herramienta por nombre, categoría o palabra clave. Los filtros se comparten y el directorio completo está siempre a un clic.',
  enableJs:
    'Activá JavaScript para buscar en vivo. Igual podés recorrer todas las herramientas en el directorio de abajo.',
  searchUnavailableBody: 'Recargá la página o recorré todas las herramientas desde el inicio.',
  searchNoToolsBody: 'Probá con otra palabra o tocá Todas para ver todo.',
  searchNoToolsCategoryBody: 'Probá con otra palabra o volvé a Todas.',
  changelogIntro:
    'Cada herramienta nueva y cada mejora, de la más reciente a la más vieja. Mirá qué cambió y saltá directo a la herramienta.',
  changelogLegacyNote:
    'Las entradas publicadas antes de la edición en español se muestran en inglés.',
  homeTitle: 'Herramientas chicas y útiles',
  homeIntro: (count) =>
    `Un montón de ${count} herramientas web chicas y útiles. Cada una tiene su propia página: la abrís, te da la respuesta y la cerrás.`,
  toolCount: (count) => `${count} herramienta${count === 1 ? '' : 's'}`,
  toolsIndexed: (count) => `${count} herramientas indexadas`,
  resultCount: (count) => `${count} resultado${count === 1 ? '' : 's'}`,
};

export const UI: Record<Locale, UiCopy> = { en: ENGLISH, es: SPANISH };

export function ui(locale: Locale): UiCopy {
  return UI[locale] ?? UI[DEFAULT_LOCALE];
}
