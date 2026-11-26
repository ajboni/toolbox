import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface DiffWidgetCopy {
  original: string;
  changed: string;
  format: string;
  indent: string;
  twoSpaces: string;
  fourSpaces: string;
  tabs: string;
  ignoreTrailing: string;
  view: string;
  sideBySide: string;
  unified: string;
  swapSides: string;
  copyDiff: string;
  tooLarge: string;
}

export const DIFF_COPY = {
  en: {
    metaTitle: 'Diff Checker',
    metaDescription:
      'Compare two blocks of text side by side, with minified JSON and XML pretty-printed before the diff. Additions, removals and a summary, all in your browser.',
    crumb: 'Diff',
    heading: 'Diff checker',
    intro:
      'Paste the original text on the left and the changed text on the right to see a line-by-line comparison side by side. Minified JSON and XML are detected and pretty-printed before the diff, and each side has its own format toggle. Added lines are green, removed lines are red, and a summary tells you how much changed. Everything runs locally: your text stays in this tab and is never uploaded or added to the link.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'The tool splits both blocks into lines and finds the longest common subsequence between them. Lines outside that subsequence are reported as additions or removals, so you can see exactly what changed without any content leaving your browser. Switch to the unified view for the classic single-column diff.',
          'JSON and XML are detected per side. JSON is re-serialised with the indentation you pick (two spaces, four spaces or tabs), which also normalises number formats and escapes. XML is re-indented only when the whole document is well-formed, and whitespace between elements is collapsed, so XML that relies on significant whitespace may show extra changes. Line numbers refer to the formatted text: turn the toggle off to compare exactly what you pasted.',
          'Key order in JSON is not normalised, so two objects with the same keys in a different order still show as changes. Comparisons above a few thousand lines per side stop early to keep the tab responsive. Your text is kept in this tab, so a reload does not lose it, and it is cleared when you close the tab. Use Copy diff to paste the result somewhere else as plain - and + lines.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Comparador de texto · Diff lado a lado',
    metaDescription:
      'Compará dos bloques de texto lado a lado, con JSON y XML minificados formateados antes del diff. Altas, bajas y un resumen, todo en tu navegador.',
    crumb: 'Comparador de texto',
    heading: 'Comparar dos textos',
    intro:
      'Pegá el texto original a la izquierda y el cambiado a la derecha para ver una comparación línea por línea. El JSON y el XML minificados se detectan y se formatean antes del diff, y cada lado tiene su propio interruptor de formato. Las líneas agregadas son verdes, las quitadas rojas, y un resumen indica cuánto cambió. Todo corre localmente: tu texto queda en esta pestaña y nunca se sube ni se agrega al enlace.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'La herramienta separa ambos bloques en líneas y busca la subsecuencia común más larga entre ellos. Las líneas que quedan fuera se informan como altas o bajas, así ves exactamente qué cambió sin que el contenido salga de tu navegador. Cambiá a la vista unificada para el diff clásico de una columna.',
          'El JSON y el XML se detectan por lado. El JSON se vuelve a serializar con la indentación que elijas (dos espacios, cuatro espacios o tabulaciones), lo que también normaliza formatos de números y escapes. El XML se reindenta solo si el documento completo está bien formado, y los espacios entre elementos se colapsan, así que un XML que depende de espacios significativos puede mostrar cambios extra. Los números de línea se refieren al texto formateado: apagá el interruptor para comparar exactamente lo que pegaste.',
          'El orden de las claves de JSON no se normaliza, así que dos objetos con las mismas claves en distinto orden igual muestran cambios. Las comparaciones de más de unos miles de líneas por lado se detienen antes para mantener la pestaña ágil. Tu texto queda en esta pestaña, así que una recarga no lo pierde, y se borra al cerrar la pestaña. Usá Copiar diff para pegar el resultado en otro lado como líneas - y + simples.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const DIFF_WIDGET: Record<Locale, DiffWidgetCopy> = {
  en: {
    original: 'Original',
    changed: 'Changed',
    format: 'Format',
    indent: 'Indent',
    twoSpaces: '2 spaces',
    fourSpaces: '4 spaces',
    tabs: 'Tabs',
    ignoreTrailing: 'Ignore trailing spaces',
    view: 'Diff view',
    sideBySide: 'Side by side',
    unified: 'Unified',
    swapSides: 'Swap sides',
    copyDiff: 'Copy diff',
    tooLarge: 'Input is too large to compare line by line',
  },
  es: {
    original: 'Original',
    changed: 'Cambiado',
    format: 'Formatear',
    indent: 'Indentación',
    twoSpaces: '2 espacios',
    fourSpaces: '4 espacios',
    tabs: 'Tabulaciones',
    ignoreTrailing: 'Ignorar espacios finales',
    view: 'Vista del diff',
    sideBySide: 'Lado a lado',
    unified: 'Unificado',
    swapSides: 'Intercambiar lados',
    copyDiff: 'Copiar diff',
    tooLarge: 'La entrada es demasiado grande para comparar línea por línea',
  },
};
