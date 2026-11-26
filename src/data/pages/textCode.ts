import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface JsonWidgetCopy {
  mode: string;
  pretty: string;
  minify: string;
  indent: string;
  twoSpaces: string;
  fourSpaces: string;
  input: string;
  output: string;
  copyOutput: string;
  invalidPrefix: string;
}

export interface SqlWidgetCopy {
  mode: string;
  format: string;
  minify: string;
  dialect: string;
  keywords: string;
  preserve: string;
  indent: string;
  tab: string;
  twoSpaces: string;
  fourSpaces: string;
  input: string;
  output: string;
  copyOutput: string;
  parseError: string;
}

export const JSON_COPY = {
  en: {
    metaTitle: 'JSON Formatter and Minifier',
    metaDescription:
      'Pretty-print or minify JSON in your browser. Spot syntax errors with line and column numbers, with your input kept in the tab.',
    crumb: 'JSON',
    heading: 'JSON formatter',
    intro:
      'Paste JSON to pretty-print it with your chosen indentation or squeeze it onto a single line. Invalid input reports the line and column of the problem. The text never leaves your browser: it stays in this tab and is never added to the URL.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          "Parsing uses the browser's native JSON.parse, so the tool accepts exactly the same input as your code does. Pretty mode re-serialises it with the indentation you pick; minify mode drops every optional space. Nothing is uploaded: the parsing and formatting happen locally. The input is kept in this tab so a reload does not lose it, and it is cleared when you close the tab.",
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Formateador y minificador de JSON',
    metaDescription:
      'Imprimí o minificá JSON en tu navegador. Detectá errores de sintaxis con línea y columna, y mantené la entrada en la pestaña.',
    crumb: 'JSON',
    heading: 'Formateador de JSON',
    intro:
      'Pegá JSON para imprimirlo con la indentación elegida o comprimirlo en una sola línea. La entrada inválida informa la línea y columna del problema. El texto nunca sale de tu navegador: queda en esta pestaña y no se agrega a la URL.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'El análisis usa el JSON.parse nativo del navegador, así que la herramienta acepta exactamente la misma entrada que tu código. El modo pretty lo vuelve a serializar con la indentación que elijas; el modo minify quita todos los espacios opcionales. Nada se sube: el análisis y el formateo ocurren localmente. La entrada se guarda en esta pestaña para que una recarga no la pierda, y se borra al cerrar la pestaña.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const SQL_COPY = {
  en: {
    metaTitle: 'SQL Formatter · Format and Minify Queries',
    metaDescription:
      'Format or minify SQL with your dialect, keyword case and indentation, without your query leaving the browser.',
    crumb: 'SQL',
    heading: 'SQL formatter',
    intro:
      'Format or minify SQL with the dialect you use. Choose upper or lower case for keywords and the indentation style. The query is parsed and formatted in your browser, and the input is stored in this tab.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'The formatter parses the query and rewrites it with line breaks and indentation. Minify mode removes optional spaces. The dialect changes how keywords and literals are recognised. Nothing is sent to a server: the query stays in this tab and only the settings travel in the URL.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Formateador SQL · Formatear y minificar consultas',
    metaDescription:
      'Formateá o minificá SQL con tu dialecto, mayúsculas de palabras clave e indentación, sin que tu consulta salga del navegador.',
    crumb: 'SQL',
    heading: 'Formateador SQL',
    intro:
      'Formateá o minificá SQL con el dialecto que uses. Elegí mayúsculas o minúsculas para las palabras clave y el tipo de indentación. La consulta se analiza y formatea en tu navegador, y la entrada se guarda en esta pestaña.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'El formateador analiza la consulta y la reescribe con saltos de línea e indentación. El modo minificar quita los espacios opcionales. El dialecto cambia cómo se reconocen las palabras clave y los literales. Nada se envía a un servidor: la consulta queda en esta pestaña y solo los ajustes viajan en la URL.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const JSON_WIDGET: Record<Locale, JsonWidgetCopy> = {
  en: {
    mode: 'Mode',
    pretty: 'Pretty',
    minify: 'Minify',
    indent: 'Indent',
    twoSpaces: '2 spaces',
    fourSpaces: '4 spaces',
    input: 'Input',
    output: 'Output',
    copyOutput: 'Copy output',
    invalidPrefix: 'Invalid JSON: ',
  },
  es: {
    mode: 'Modo',
    pretty: 'Imprimir',
    minify: 'Minificar',
    indent: 'Indentación',
    twoSpaces: '2 espacios',
    fourSpaces: '4 espacios',
    input: 'Entrada',
    output: 'Salida',
    copyOutput: 'Copiar salida',
    invalidPrefix: 'JSON inválido: ',
  },
};

export const SQL_WIDGET: Record<Locale, SqlWidgetCopy> = {
  en: {
    mode: 'Mode',
    format: 'Format',
    minify: 'Minify',
    dialect: 'Dialect',
    keywords: 'Keywords',
    preserve: 'Preserve',
    indent: 'Indent',
    tab: 'Tab',
    twoSpaces: '2 spaces',
    fourSpaces: '4 spaces',
    input: 'Input',
    output: 'Output',
    copyOutput: 'Copy output',
    parseError: 'Could not parse SQL: ',
  },
  es: {
    mode: 'Modo',
    format: 'Formatear',
    minify: 'Minificar',
    dialect: 'Dialecto',
    keywords: 'Palabras clave',
    preserve: 'Preservar',
    indent: 'Indentación',
    tab: 'Tabulación',
    twoSpaces: '2 espacios',
    fourSpaces: '4 espacios',
    input: 'Entrada',
    output: 'Salida',
    copyOutput: 'Copiar salida',
    parseError: 'No se pudo analizar el SQL: ',
  },
};
