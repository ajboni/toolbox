import { CONVERTER_PAGES } from './converters';
import { DEFAULT_LOCALE, type Locale } from '../lib/i18n';

export interface Tool {
  slug: string;
  category: string;
  title: string;
  description: string;
  path: string;
  added: string;
  es?: {
    title: string;
    description: string;
  };
  appLang?: Locale;
}

const CORE_TOOLS: Tool[] = [
  {
    slug: 'days-until',
    category: 'dates',
    title: 'Days Until…',
    description:
      'Count the days, weeks and months between today and any date you pick.',
    path: '/dates/days-until/',
    added: '2026-09-28',
    es: {
      title: 'Días hasta…',
      description:
        'Contá los días, semanas y meses entre hoy y cualquier fecha que elijas.',
    },
  },
  {
    slug: 'days-from',
    category: 'dates',
    title: 'Days From Today',
    description:
      'Find the exact date that falls a given number of days from today or from any start date.',
    path: '/dates/days-from/',
    added: '2026-09-28',
    es: {
      title: 'Días desde hoy',
      description:
        'Encontrá la fecha exacta que cae una cantidad de días desde hoy o desde cualquier fecha inicial.',
    },
  },
  {
    slug: 'age',
    category: 'dates',
    title: 'Age Calculator',
    description:
      'Get an exact age in years, months and days from any date of birth.',
    path: '/dates/age/',
    added: '2026-10-01',
    es: {
      title: 'Calculadora de edad',
      description:
        'Calculá tu edad exacta en años, meses y días desde cualquier fecha de nacimiento.',
    },
  },
  {
    slug: 'duration',
    category: 'dates',
    title: 'Date Duration',
    description: 'Measure the time between two dates in days, weeks and months.',
    path: '/dates/duration/',
    added: '2026-10-01',
    es: {
      title: 'Duración entre fechas',
      description: 'Medí el tiempo entre dos fechas en días, semanas y meses.',
    },
  },
  {
    slug: 'unix',
    category: 'dates',
    title: 'Unix Timestamp',
    description: 'Convert Unix epoch timestamps to dates and back, local and UTC.',
    path: '/dates/unix/',
    added: '2026-10-01',
    es: {
      title: 'Timestamp Unix',
      description: 'Convertí timestamps Unix a fechas y viceversa, en hora local y UTC.',
    },
  },
  {
    slug: 'sunrise-sunset',
    category: 'dates',
    title: 'Sunrise & Sunset',
    description:
      'Sunrise, sunset, solar noon, day length and twilight for any place and date.',
    path: '/dates/sunrise-sunset/',
    added: '2026-10-07',
    es: {
      title: 'Salida y puesta del sol',
      description:
        'Salida, puesta, mediodía solar, duración del día y crepúsculos para cualquier lugar y fecha.',
    },
  },
  {
    slug: 'world-clock',
    category: 'dates',
    title: 'World Clock',
    description:
      'Watch the current time in several time zones at once, with offsets and a shareable board.',
    path: '/dates/world-clock/',
    added: '2026-10-07',
    es: {
      title: 'Reloj mundial',
      description:
        'Mirá la hora actual en varias zonas horarias a la vez, con desfases y un tablero compartible.',
    },
  },
  {
    slug: 'shadow',
    category: 'dates',
    title: 'Shadow Length & Solar Compass',
    description:
      'Drag the sun across a compass dial to see how long a shadow is and which way it points.',
    path: '/dates/shadow/',
    added: '2026-11-04',
    es: {
      title: 'Largo de sombra y brújula solar',
      description:
        'Arrastrá el sol por un dial de brújula para ver cuánto mide una sombra y hacia dónde apunta.',
    },
  },
  {
    slug: 'birthday-weekday',
    category: 'dates',
    title: 'Birthday Weekday',
    description:
      'See which day of the week every one of your birthdays falls on, past and future.',
    path: '/dates/birthday-weekday/',
    added: '2026-10-07',
    es: {
      title: 'Día de la semana del cumpleaños',
      description:
        'Mirá en qué día de la semana cae cada uno de tus cumpleaños, pasado y futuro.',
    },
  },
  {
    slug: 'percent-of',
    category: 'math',
    title: 'Percent Of',
    description: 'Work out what X percent of any number is.',
    path: '/math/percent-of/',
    added: '2026-09-29',
    es: {
      title: 'Porcentaje de',
      description: 'Calculá X por ciento de cualquier número.',
    },
  },
  {
    slug: 'what-percent',
    category: 'math',
    title: 'X Is What Percent of Y?',
    description: 'Find out what percentage one number is of another.',
    path: '/math/what-percent/',
    added: '2026-09-29',
    es: {
      title: '¿X es qué porcentaje de Y?',
      description: 'Averiguá qué porcentaje es un número de otro.',
    },
  },
  {
    slug: 'percent-change',
    category: 'math',
    title: 'Percentage Change',
    description: 'Measure the percentage increase or decrease between two values.',
    path: '/math/percent-change/',
    added: '2026-09-29',
    es: {
      title: 'Cambio porcentual',
      description: 'Medí el aumento o la disminución porcentual entre dos valores.',
    },
  },
  {
    slug: 'add-percent',
    category: 'math',
    title: 'Add or Subtract a Percentage',
    description: 'Increase or decrease a value by a percentage in one step.',
    path: '/math/add-percent/',
    added: '2026-09-29',
    es: {
      title: 'Sumar o restar un porcentaje',
      description: 'Aumentá o reducí un valor en un porcentaje en un solo paso.',
    },
  },
  {
    slug: 'rule-of-three',
    category: 'math',
    title: 'Rule of Three',
    description: 'Solve any proportion a / b = c / x for the missing value.',
    path: '/math/rule-of-three/',
    added: '2026-09-29',
    es: {
      title: 'Regla de tres',
      description: 'Resolvé cualquier proporción a / b = c / x para el valor faltante.',
    },
  },
  {
    slug: 'tip-splitter',
    category: 'math',
    title: 'Tip & Bill Splitter',
    description: 'Add a tip and split the bill between any number of people.',
    path: '/math/tip-splitter/',
    added: '2026-10-01',
    es: {
      title: 'Propina y división',
      description: 'Agregá una propina y dividí la cuenta entre cualquier cantidad de personas.',
    },
  },
  {
    slug: 'base-converter',
    category: 'math',
    title: 'Number Base Converter',
    description: 'Convert numbers between binary, octal, decimal and hexadecimal.',
    path: '/math/base-converter/',
    added: '2026-10-01',
    es: {
      title: 'Conversor de bases numéricas',
      description: 'Convertí números entre binario, octal, decimal y hexadecimal.',
    },
  },
  {
    slug: 'dice',
    category: 'math',
    title: 'Dice Roller',
    description:
      'Roll d4, d6, d8, d10, d12, d20 or d100 dice with modifiers and a roll history.',
    path: '/math/dice/',
    added: '2026-10-21',
    es: {
      title: 'Lanzador de dados',
      description:
        'Tirá dados d4, d6, d8, d10, d12, d20 o d100 con modificadores e historial.',
    },
  },
  {
    slug: 'chord-finder',
    category: 'music',
    title: 'Scale & Chord Finder',
    description:
      'Pick a root and a scale to get its notes and the seven diatonic chords.',
    path: '/music/chord-finder/',
    added: '2026-09-30',
    es: {
      title: 'Escalas y acordes',
      description: 'Elegí una raíz y una escala para ver sus notas y los siete acordes diatónicos.',
    },
  },
  {
    slug: 'circle-of-fifths',
    category: 'music',
    title: 'Circle of Fifths',
    description:
      'Explore all twelve major keys, their relative minors, key signatures and chords.',
    path: '/music/circle-of-fifths/',
    added: '2026-09-30',
    es: {
      title: 'Círculo de quintas',
      description: 'Explorá las doce tonalidades mayores, sus relativas menores, armaduras y acordes.',
    },
  },
  {
    slug: 'metronome',
    category: 'music',
    title: 'Online Metronome',
    description:
      'Keep time with tap tempo, time signatures, accents, subdivisions and a shareable setup.',
    path: '/music/metronome/',
    added: '2026-10-21',
    es: {
      title: 'Metrónomo online',
      description: 'Metrónomo con tap tempo, compases, acentos, subdivisiones y volumen.',
    },
  },
  {
    slug: 'tuner',
    category: 'music',
    title: 'Instrument Tuner',
    description:
      'Tune a guitar, bass, ukulele, violin or cello with a chromatic needle and string targets.',
    path: '/music/tuner/',
    added: '2026-11-04',
    es: {
      title: 'Afinador de instrumentos',
      description: 'Afiná guitarra, bajo, ukelele, violín o chelo con una aguja cromática y objetivos de cuerda.',
    },
  },
  {
    slug: 'drum-machine',
    category: 'music',
    title: 'Drum Machine',
    description:
      'Program a beat with 808 and 909 style kits, swing, accents and WAV export.',
    path: '/music/drum-machine/',
    added: '2026-11-23',
    es: {
      title: 'Caja de ritmos',
      description:
        'Programá ritmos con kits estilo 808 y 909, swing, acentos y exportación WAV.',
    },
    appLang: 'en',
  },
  {
    slug: 'case-converter',
    category: 'text',
    title: 'Case Converter',
    description: 'Switch text between camelCase, snake_case, kebab-case and more.',
    path: '/text/case-converter/',
    added: '2026-10-01',
    es: {
      title: 'Conversor de mayúsculas',
      description: 'Cambiá texto entre camelCase, snake_case, kebab-case y más.',
    },
  },
  {
    slug: 'base64',
    category: 'text',
    title: 'Base64 Encoder',
    description: 'Encode text to Base64 or decode it back, with a URL-safe option.',
    path: '/text/base64/',
    added: '2026-10-01',
    es: {
      title: 'Codificador Base64',
      description: 'Codificá texto o archivos a Base64 y decodificalos de vuelta, con opción URL-safe.',
    },
  },
  {
    slug: 'url-encode',
    category: 'text',
    title: 'URL Encoder',
    description: 'Percent-encode text for URLs or decode encoded strings.',
    path: '/text/url-encode/',
    added: '2026-10-01',
    es: {
      title: 'Codificador de URL',
      description: 'Codificá texto para URLs o decodificá cadenas codificadas.',
    },
  },
  {
    slug: 'json',
    category: 'text',
    title: 'JSON Formatter',
    description: 'Pretty-print or minify JSON with clear, line-aware error messages.',
    path: '/text/json/',
    added: '2026-10-07',
    es: {
      title: 'Formateador de JSON',
      description: 'Imprimí o minificá JSON con mensajes de error por línea y columna.',
    },
  },
  {
    slug: 'sql',
    category: 'text',
    title: 'SQL Formatter',
    description:
      'Format or minify SQL with your dialect, keyword case and indentation, without your query leaving the browser.',
    path: '/text/sql/',
    added: '2026-11-04',
    es: {
      title: 'Formateador SQL',
      description: 'Formateá o minificá SQL con tu dialecto, mayúsculas e indentación.',
    },
  },
  {
    slug: 'diff',
    category: 'text',
    title: 'Diff Checker',
    description:
      'Compare two blocks of text side by side, with automatic JSON and XML formatting.',
    path: '/text/diff/',
    added: '2026-10-07',
    es: {
      title: 'Comparador de texto',
      description: 'Compará dos bloques de texto lado a lado, con formateo automático de JSON y XML.',
    },
  },
  {
    slug: 'list-compare',
    category: 'text',
    title: 'List Compare',
    description:
      'Compare two lists with a Venn diagram to see what only one side has and what both share.',
    path: '/text/list-compare/',
    added: '2026-11-04',
    es: {
      title: 'Comparar listas',
      description: 'Compará dos listas con un diagrama de Venn para ver qué comparten y qué no.',
    },
  },
  {
    slug: 'text-template',
    category: 'text',
    title: 'Text Template',
    description:
      'Fill a template with one line per row and turn CSV or tabular text into SQL inserts, Markdown lists or file names.',
    path: '/text/text-template/',
    added: '2026-11-12',
    es: {
      title: 'Plantilla de texto',
      description: 'Convertí CSV o texto tabular en SQL, Markdown, JSON o nombres de archivo con una plantilla.',
    },
  },
  {
    slug: 'tier-list',
    category: 'text',
    title: 'Tier List Maker',
    description:
      'Paste text, drag it into tiers, rename the tiers and export the ranking as a PNG.',
    path: '/text/tier-list/',
    added: '2026-12-08',
    es: {
      title: 'Creador de tier list',
      description:
        'Pegá texto, arrastralo a los tiers, renombrá los niveles y exportá el ranking como PNG.',
    },
  },
  {
    slug: 'counter',
    category: 'text',
    title: 'Word Counter',
    description: 'Count characters, words, sentences, lines and paragraphs.',
    path: '/text/counter/',
    added: '2026-10-01',
    es: {
      title: 'Contador de palabras',
      description: 'Contá caracteres, palabras, oraciones, líneas y párrafos.',
    },
  },
  {
    slug: 'uuid',
    category: 'text',
    title: 'UUID Generator',
    description: 'Generate random version 4 UUIDs, one or many at a time.',
    path: '/text/uuid/',
    added: '2026-10-01',
    es: {
      title: 'Generador de UUID',
      description: 'Generá UUID versión 4 aleatorios, uno o varios a la vez.',
    },
  },
  {
    slug: 'hash',
    category: 'text',
    title: 'Hash Generator',
    description: 'Compute SHA-1, SHA-256, SHA-384 and SHA-512 digests of text.',
    path: '/text/hash/',
    added: '2026-10-01',
    es: {
      title: 'Generador de hash',
      description: 'Calculá resúmenes SHA-1, SHA-256, SHA-384 y SHA-512 de un texto.',
    },
  },
  {
    slug: 'lorem-ipsum',
    category: 'text',
    title: 'Lorem Ipsum',
    description: 'Generate placeholder paragraphs, sentences or words.',
    path: '/text/lorem-ipsum/',
    added: '2026-10-01',
    es: {
      title: 'Lorem Ipsum',
      description: 'Generá párrafos, oraciones o palabras de relleno.',
    },
  },
  {
    slug: 'subnet',
    category: 'networking',
    title: 'Subnet Calculator',
    description:
      'Turn a CIDR block into its network, broadcast, host range and netmask.',
    path: '/networking/subnet/',
    added: '2026-10-07',
    es: {
      title: 'Calculadora de subredes',
      description:
        'Convertí un bloque CIDR IPv4 en su red, broadcast, rango de hosts, máscara y comodín.',
    },
  },
  {
    slug: 'download-time',
    category: 'networking',
    title: 'Download Time Calculator',
    description:
      'Work out how long a file takes to download from its size and your connection speed.',
    path: '/networking/download-time/',
    added: '2026-10-15',
    es: {
      title: 'Calculadora de tiempo de descarga',
      description:
        'Calculá cuánto tarda una descarga según el tamaño del archivo y la velocidad de tu conexión.',
    },
  },
  {
    slug: 'password',
    category: 'security',
    title: 'Password & Passphrase Generator',
    description:
      'Create strong random passwords or word-based passphrases, with an entropy estimate.',
    path: '/security/password/',
    added: '2026-10-09',
    es: {
      title: 'Generador de contraseñas y frases',
      description:
        'Creá contraseñas fuertes al azar o frases con palabras, con una estimación de entropía.',
    },
  },
  {
    slug: 'padel-score',
    category: 'sports',
    title: 'Padel Scoreboard',
    description:
      'Keep a padel match score with sets, tie-breaks, serve, team names and a match timer.',
    path: '/sports/padel-score/',
    added: '2026-11-05',
    es: {
      title: 'Anotador de padel',
      description:
        'Llevá un partido de padel con sets, tie-breaks, saque, nombres de equipos y reloj del partido.',
    },
  },
  {
    slug: 'drawing-words',
    category: 'games',
    title: 'Drawing Word Generator',
    description:
      'Get a word for a drawing game, leave the phone face up as a big round clock and hear an alarm at zero.',
    path: '/games/drawing-words/',
    added: '2026-11-23',
    es: {
      title: 'Generador de Palabras para Dibujar',
      description:
        'Sacá una palabra para un juego de dibujar, dejá el teléfono boca arriba como reloj gigante y escuchá la alarma en el cero.',
    },
  },
  {
    slug: 'truco',
    category: 'games',
    title: 'Truco Scoreboard',
    description:
      'Keep a truco score for two teams, with quick points for mano, envido, truco, retruco and vale cuatro, and a game to 30 or 24.',
    path: '/games/truco/',
    added: '2026-11-23',
    es: {
      title: 'Anotador de truco',
      description:
        'Anotá un partido de truco entre dos equipos, con puntos rápidos para mano, envido, truco, retruco y vale cuatro, a 30 o a 24.',
    },
  },
  {
    slug: 'generala',
    category: 'games',
    title: 'Generala Score Sheet',
    description:
      'Fill a Generala sheet for up to six players, with every category, the armada or servida value, totals and the leader.',
    path: '/games/generala/',
    added: '2026-11-23',
    es: {
      title: 'Planilla de Generala',
      description:
        'Completá una planilla de Generala para hasta seis jugadores, con todas las categorías, valores armados o servidos, totales y quién va primero.',
    },
  },
  {
    slug: 'diezmil',
    category: 'games',
    title: '10,000 Dice Game Scoreboard',
    description:
      'Keep a 10,000 dice game score turn by turn: add each roll, bank it or mark a bust, with totals and the open-with-1,000 rule.',
    path: '/games/diezmil/',
    added: '2026-11-23',
    es: {
      title: 'Anotador de diezmil',
      description:
        'Llevá el puntaje del diezmil turno por turno: sumá cada tirada, plantate o marcá el zonzo, con totales y la regla de abrir con 1.000.',
    },
  },
];

const CONVERTER_TOOLS: Tool[] = CONVERTER_PAGES.map((page) => ({
  slug: page.slug,
  category: 'converters',
  title: page.title,
  description: page.description,
  path: `/converters/${page.slug}/`,
  added: page.added,
  ...(page.es
    ? {
        es: {
          title: page.es.title,
          description: page.es.description,
        },
      }
    : {}),
}));

export const TOOLS: Tool[] = [...CORE_TOOLS, ...CONVERTER_TOOLS];

export function toolsInCategory(category: string): Tool[] {
  return TOOLS.filter((tool) => tool.category === category);
}

export interface ToolText {
  title: string;
  description: string;
}

export function toolText(tool: Tool, locale: Locale): ToolText {
  const english = { title: tool.title, description: tool.description };
  if (locale === DEFAULT_LOCALE) return english;
  if (tool.es) return tool.es;
  return english;
}

export function toolPath(tool: Tool, locale: Locale): string {
  return locale === DEFAULT_LOCALE || !tool.es ? tool.path : `/es${tool.path}`;
}
