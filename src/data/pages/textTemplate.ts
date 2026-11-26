import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface TextTemplateWidgetCopy {
  preset: string;
  customTemplate: string;
  loadExample: string;
  separator: string;
  autoDetect: string;
  singleColumn: string;
  tab: string;
  comma: string;
  semicolon: string;
  pipe: string;
  spaces: string;
  customRegex: string;
  header: string;
  trim: string;
  skipBlank: string;
  dedupe: string;
  sort: string;
  asPasted: string;
  asc: string;
  desc: string;
  filter: string;
  off: string;
  contains: string;
  regex: string;
  filterText: string;
  maxRows: string;
  all: string;
  rowSuffix: string;
  rows: string;
  template: string;
  output: string;
  downloadTxt: string;
  copyOutput: string;
  copyLink: string;
  emptyPattern: string;
  presets: Record<string, string>;
}

export const TEXT_TEMPLATE_COPY = {
  en: {
    metaTitle: 'Text Template · Build Output from Rows and Columns',
    metaDescription:
      'Turn CSV or tabular text into SQL inserts, Markdown lists, JSON or file names with one template. Column tokens, header names and transforms, all in your browser.',
    crumb: 'Text Template',
    heading: 'Fill a template from rows and columns',
    intro:
      'Paste a CSV or any tabular text, write a template with column tokens, and get one line of output per row. The same idea as awk, without learning a scripting language: turn a spreadsheet into SQL inserts, a Markdown list, JSON lines or a batch of file names. Everything runs in your browser.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'Each line of the input is a row. The separator is detected automatically from the first non-empty lines, preferring tabs, commas, semicolons, pipes and runs of two or more spaces. A short row does not change the choice, and double quotes keep a separator inside a cell, as in "Smith, John",42. Pick another separator when the detection guesses wrong, set it to Single column to keep every line whole, or use a custom regular expression for odd formats.',
          'The template is plain text with tokens. A missing column renders as an empty string instead of dropping the row. With First row is a header on, the header row is not emitted and its names work as {name} tokens. Unknown brace names stay exactly as typed, so a JSON template such as {"user": "{email}"} is safe. Tokens and functions are listed below.',
          'Rows can be trimmed, filtered by text or regular expression, deduplicated, sorted and limited. $NR always refers to the line in the original input, so a filtered or sorted result still points back to the source. A row suffix adds the same text to every line, such as a semicolon or a comma. Copy the output or download it as a plain text file, ready for a database console, a script or a Markdown document.',
        ],
      },
      {
        title: 'Presets and privacy',
        paragraphs: [
          'The preset menu has working starting points: CSV to INSERT, Markdown links, JSON lines, file renaming, swapping two columns and extracting a column by header name. A preset changes the template and the options, and loads its example rows only while the input is still untouched. Once you paste your own rows, switching presets leaves them alone. Load example rows brings the matching sample back when you want to see how a preset works.',
          'Your rows, template, custom separator regex, filter text and row suffix stay in this tab. They survive a reload and are cleared when you close it. Only the options travel in the shared link: separator, header, trimming, sorting, filter mode and row limit. The custom regex, filter text and row suffix are never added to the URL. Nothing is uploaded.',
        ],
      },
    ],
    tables: [
      {
        title: 'Tokens',
        headers: ['Token', 'Meaning'],
        rows: [
          ['$1 ... $99', 'Column by position. Missing columns render as empty.'],
          ['$0', 'The whole source line.'],
          ['$NF', 'The last column of the row.'],
          ['$NR', 'The source line number, 1-based, even after filtering or sorting.'],
          ['{name}', 'Column by header name, when the first row is a header.'],
          ['$$', 'A literal dollar sign.'],
        ],
      },
      {
        title: 'Functions',
        headers: ['Function', 'Result'],
        rows: [
          ['upper(x)', 'Uppercase text.'],
          ['lower(x)', 'Lowercase text.'],
          ['trim(x)', 'Remove spaces at both ends.'],
          ['title(x)', 'Capitalise each word.'],
          ['pad(x, width[, fill])', 'Pad on the right to a fixed width. Spaces by default.'],
          ['substr(x, start[, length])', 'Slice text. The start position counts from 1.'],
          ['replace(x, find, replacement)', 'Replace every plain-text occurrence, not a regular expression.'],
        ],
      },
    ],
    moreLinks: [
      {
        label: 'Need a line-based comparison? Try the diff checker →',
        href: '/text/diff/',
      },
    ],
  },
  es: {
    metaTitle: 'Plantilla de texto · Generá salida desde filas y columnas',
    metaDescription:
      'Convertí CSV o texto tabular en INSERT de SQL, listas Markdown, JSON o nombres de archivo con una plantilla. Tokens de columna, encabezados y transformaciones, todo en tu navegador.',
    crumb: 'Plantilla de texto',
    heading: 'Completá una plantilla con filas y columnas',
    intro:
      'Pegá un CSV o cualquier texto tabular, escribí una plantilla con tokens de columna y obtené una línea de salida por fila. La misma idea que awk, sin aprender un lenguaje de scripting: convertí una planilla en INSERT de SQL, una lista Markdown, líneas JSON o un lote de nombres de archivo. Todo corre en tu navegador.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Cada línea de la entrada es una fila. El separador se detecta automáticamente en las primeras líneas no vacías, priorizando tabulaciones, comas, punto y coma, barras verticales y secuencias de dos o más espacios. Una fila corta no cambia la elección, y las comillas dobles conservan un separador dentro de una celda, como en "Smith, John",42. Elegí otro separador si la detección falla, poné Una sola columna para mantener cada línea entera, o usá una expresión regular propia para formatos raros.',
          'La plantilla es texto plano con tokens. Una columna faltante se muestra vacía en lugar de descartar la fila. Con La primera fila es encabezado activado, la fila de encabezado no se emite y sus nombres funcionan como tokens {name}. Los nombres entre llaves que no existen quedan tal cual, así que una plantilla JSON como {"user": "{email}"} es segura. Los tokens y las funciones están abajo.',
          'Las filas se pueden recortar, filtrar por texto o expresión regular, deduplicar, ordenar y limitar. $NR siempre se refiere a la línea de la entrada original, así que un resultado filtrado u ordenado sigue apuntando a la fuente. Un sufijo de fila agrega el mismo texto a cada línea, como un punto y coma o una coma. Copiá la salida o descargala como archivo de texto, lista para una consola de base de datos, un script o un documento Markdown.',
        ],
      },
      {
        title: 'Presets y privacidad',
        paragraphs: [
          'El menú de presets tiene puntos de partida que funcionan: CSV a INSERT, Enlaces Markdown, Líneas JSON, Renombrar archivos, Intercambiar dos columnas y Extraer una columna por encabezado. Un preset cambia la plantilla y las opciones, y carga sus filas de ejemplo solo mientras la entrada sigue intacta. Una vez que pegás tus propias filas, cambiar de preset no las toca. Cargar filas de ejemplo trae la muestra correspondiente cuando querés ver cómo funciona un preset.',
          'Tus filas, plantilla, regex de separador, texto de filtro y sufijo de fila quedan en esta pestaña. Sobreviven a una recarga y se borran al cerrarla. Solo los ajustes viajan en el enlace compartido: separador, encabezado, recorte, orden, modo de filtro y límite de filas. La regex propia, el texto de filtro y el sufijo de fila nunca se agregan a la URL. Nada se sube.',
        ],
      },
    ],
    tables: [
      {
        title: 'Tokens',
        headers: ['Token', 'Significado'],
        rows: [
          ['$1 ... $99', 'Columna por posición. Las columnas faltantes se muestran vacías.'],
          ['$0', 'La línea de origen completa.'],
          ['$NF', 'La última columna de la fila.'],
          ['$NR', 'El número de línea de origen, desde 1, incluso después de filtrar u ordenar.'],
          ['{name}', 'Columna por nombre de encabezado, cuando la primera fila es encabezado.'],
          ['$$', 'Un signo de dólar literal.'],
        ],
      },
      {
        title: 'Funciones',
        headers: ['Función', 'Resultado'],
        rows: [
          ['upper(x)', 'Texto en mayúsculas.'],
          ['lower(x)', 'Texto en minúsculas.'],
          ['trim(x)', 'Quita los espacios de ambos extremos.'],
          ['title(x)', 'Capitaliza cada palabra.'],
          ['pad(x, width[, fill])', 'Rellena a la derecha hasta un ancho fijo. Espacios por defecto.'],
          ['substr(x, start[, length])', 'Corta el texto. La posición inicial cuenta desde 1.'],
          ['replace(x, find, replacement)', 'Reemplaza todas las apariciones de texto plano, no una expresión regular.'],
        ],
      },
    ],
    moreLinks: [
      {
        label: '¿Necesitás una comparación línea por línea? Probá el comparador de texto →',
        href: '/es/text/diff/',
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const TEXT_TEMPLATE_WIDGET: Record<Locale, TextTemplateWidgetCopy> = {
  en: {
    preset: 'Preset',
    customTemplate: 'Custom template',
    loadExample: 'Load example rows',
    separator: 'Separator',
    autoDetect: 'Auto-detect',
    singleColumn: 'Single column',
    tab: 'Tab',
    comma: 'Comma',
    semicolon: 'Semicolon',
    pipe: 'Pipe',
    spaces: '2+ spaces',
    customRegex: 'Custom regex',
    header: 'First row is a header',
    trim: 'Trim cells',
    skipBlank: 'Skip blank lines',
    dedupe: 'Remove duplicates',
    sort: 'Sort',
    asPasted: 'As pasted',
    asc: 'A to Z',
    desc: 'Z to A',
    filter: 'Filter',
    off: 'Off',
    contains: 'Contains',
    regex: 'Regex',
    filterText: 'Filter text',
    maxRows: 'Max rows',
    all: 'All',
    rowSuffix: 'Row suffix',
    rows: 'Rows',
    template: 'Template',
    output: 'Output',
    downloadTxt: 'Download .txt',
    copyOutput: 'Copy output',
    copyLink: 'Copy link',
    emptyPattern: 'Write a template to see the output.',
    presets: {
      'sql-insert': 'CSV to INSERT',
      'markdown-links': 'Markdown links',
      'json-lines': 'JSON lines',
      'rename-files': 'Rename files',
      'swap-columns': 'Swap two columns',
      'header-column': 'Extract a column',
    },
  },
  es: {
    preset: 'Preset',
    customTemplate: 'Plantilla personalizada',
    loadExample: 'Cargar filas de ejemplo',
    separator: 'Separador',
    autoDetect: 'Detectar automáticamente',
    singleColumn: 'Una sola columna',
    tab: 'Tabulación',
    comma: 'Coma',
    semicolon: 'Punto y coma',
    pipe: 'Barra vertical',
    spaces: '2+ espacios',
    customRegex: 'Regex propia',
    header: 'La primera fila es encabezado',
    trim: 'Recortar celdas',
    skipBlank: 'Saltar líneas vacías',
    dedupe: 'Quitar duplicados',
    sort: 'Ordenar',
    asPasted: 'Como se pegó',
    asc: 'De A a Z',
    desc: 'De Z a A',
    filter: 'Filtrar',
    off: 'Apagado',
    contains: 'Contiene',
    regex: 'Regex',
    filterText: 'Texto de filtro',
    maxRows: 'Máximo de filas',
    all: 'Todas',
    rowSuffix: 'Sufijo de fila',
    rows: 'Filas',
    template: 'Plantilla',
    output: 'Salida',
    downloadTxt: 'Descargar .txt',
    copyOutput: 'Copiar salida',
    copyLink: 'Copiar enlace',
    emptyPattern: 'Escribí una plantilla para ver la salida.',
    presets: {
      'sql-insert': 'CSV a INSERT',
      'markdown-links': 'Enlaces Markdown',
      'json-lines': 'Líneas JSON',
      'rename-files': 'Renombrar archivos',
      'swap-columns': 'Intercambiar dos columnas',
      'header-column': 'Extraer una columna',
    },
  },
};
