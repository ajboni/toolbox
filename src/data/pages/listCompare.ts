import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface ListCompareWidgetCopy {
  ignoreCase: string;
  trim: string;
  showCounts: string;
  sortResults: string;
  splitOn: string;
  lines: string;
  commas: string;
  wide: string;
  listA: string;
  listB: string;
  downloadResults: string;
  copy: string;
  onlyA: string;
  both: string;
  onlyB: string;
  vennTitle: string;
  vennDesc: (onlyA: number, both: number, onlyB: number) => string;
}

export const LIST_COMPARE_COPY = {
  en: {
    metaTitle: 'List Compare · Venn Diagram for Two Lists',
    metaDescription:
      'Compare two lists and see what only A has, what only B has and what they share. A Venn diagram shows the counts at a glance. Numbers, IDs or any text, all in your browser.',
    crumb: 'List Compare',
    heading: 'Compare two lists',
    intro:
      'Paste two lists to find out what only A has, what only B has and what both share. The Venn diagram shows the three counts at a glance, and each group is listed separately with a copy button. One item per line by default, or split on commas, tabs and semicolons when you paste from a spreadsheet.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'Each side is treated as a set: repeated values collapse into one entry, and trimming plus the optional case-insensitive mode decide when two values count as the same. Values present on both sides form the overlap. The rest is split into only A and only B, in the order they appear unless you turn on sorting.',
          'Turn on occurrence counts to see how many times a value appears on each side, which is handy for invoices, stock lists or duplicated IDs. Everything runs in your browser: both lists stay in this tab and are never added to the link. They survive a reload and are cleared when you close the tab.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Comparar listas · Diagrama de Venn para dos listas',
    metaDescription:
      'Compará dos listas y mirá qué tiene solo A, qué tiene solo B y qué comparten. Un diagrama de Venn muestra los conteos de un vistazo. Números, IDs o cualquier texto, todo en tu navegador.',
    crumb: 'Comparar listas',
    heading: 'Comparar dos listas',
    intro:
      'Pegá dos listas para ver qué tiene solo A, qué tiene solo B y qué comparten. El diagrama de Venn muestra los tres conteos de un vistazo, y cada grupo se lista por separado con un botón para copiar. Por defecto va un elemento por línea, o separá por comas, tabulaciones y punto y coma cuando pegues desde una planilla.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Cada lado se trata como un conjunto: los valores repetidos se colapsan en una entrada, y el recorte de espacios más el modo sin mayúsculas opcional deciden cuándo dos valores cuentan como iguales. Los valores presentes en ambos lados forman la intersección. El resto se separa en solo A y solo B, en el orden en que aparecen salvo que actives el ordenamiento.',
          'Activá el conteo de apariciones para ver cuántas veces aparece un valor en cada lado, útil para facturas, listas de stock o IDs duplicados. Todo corre en tu navegador: ambas listas quedan en esta pestaña y nunca se agregan al enlace. Sobreviven a una recarga y se borran al cerrar la pestaña.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const LIST_COMPARE_WIDGET: Record<Locale, ListCompareWidgetCopy> = {
  en: {
    ignoreCase: 'Ignore case',
    trim: 'Trim spaces',
    showCounts: 'Show occurrence counts',
    sortResults: 'Sort results',
    splitOn: 'Split items on',
    lines: 'Lines',
    commas: 'Lines and commas',
    wide: 'Lines, commas, tabs and semicolons',
    listA: 'List A',
    listB: 'List B',
    downloadResults: 'Download results',
    copy: 'Copy',
    onlyA: 'Only in A',
    both: 'In both',
    onlyB: 'Only in B',
    vennTitle: 'List overlap',
    vennDesc: (onlyA, both, onlyB) =>
      `${onlyA} only in A, ${both} in both, ${onlyB} only in B`,
  },
  es: {
    ignoreCase: 'Ignorar mayúsculas',
    trim: 'Recortar espacios',
    showCounts: 'Mostrar conteo de apariciones',
    sortResults: 'Ordenar resultados',
    splitOn: 'Separar elementos por',
    lines: 'Líneas',
    commas: 'Líneas y comas',
    wide: 'Líneas, comas, tabulaciones y punto y coma',
    listA: 'Lista A',
    listB: 'Lista B',
    downloadResults: 'Descargar resultados',
    copy: 'Copiar',
    onlyA: 'Solo en A',
    both: 'En ambos',
    onlyB: 'Solo en B',
    vennTitle: 'Intersección de listas',
    vennDesc: (onlyA, both, onlyB) =>
      `${onlyA} solo en A, ${both} en ambos, ${onlyB} solo en B`,
  },
};
