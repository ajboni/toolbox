import type { Locale } from '../../lib/i18n';
import type { TierColor } from '../../lib/tierList';
import type { LocalizedToolPageCopy } from './types';

export interface TierListWidgetCopy {
  board: string;
  unranked: string;
  undo: string;
  redo: string;
  addEntries: string;
  tiers: string;
  exportMenu: string;
  reset: string;
  exportPngLight: string;
  exportPngLightHint: string;
  exportPngDark: string;
  exportPngDarkHint: string;
  copyText: string;
  exportBackup: string;
  importBackup: string;
  generating: string;
  resetConfirm: string;
  addPanelTitle: string;
  entriesPlaceholder: string;
  dedupe: string;
  entriesCount: (count: number) => string;
  entriesLimit: (max: number) => string;
  createBoard: string;
  addToBoard: string;
  loadExample: string;
  emptyInput: string;
  emptyBoard: string;
  emptyBoardHint: string;
  addToPool: string;
  placeInTier: (tier: string) => string;
  dragItem: (text: string) => string;
  editItem: (text: string) => string;
  deleteItem: (text: string) => string;
  selectItem: (text: string) => string;
  itemInput: string;
  save: string;
  cancel: string;
  selected: (text: string) => string;
  deselected: string;
  moved: (text: string, target: string) => string;
  movedToPool: (text: string) => string;
  added: (count: number) => string;
  deleted: (text: string) => string;
  keyboardHint: string;
  tierSettings: string;
  tierName: string;
  tierColor: string;
  addTier: string;
  removeTier: string;
  moveTierUp: string;
  moveTierDown: string;
  lastTier: string;
  done: string;
  close: string;
  importInvalid: string;
  importConfirm: string;
  imported: string;
  exportFailed: string;
  colorNames: Record<TierColor, string>;
  exampleEntries: string[];
}

export const TIER_LIST_COPY = {
  en: {
    metaTitle: 'Text Tier List Maker · Drag, Rank and Export a PNG',
    metaDescription:
      'Paste a list, one entry per line, and drag each item into S, A, B, C and D tiers. Rename tiers, export a PNG and copy the ranking as text. Everything stays in your browser.',
    crumb: 'Tier List Maker',
    heading: 'Tier list maker for text',
    intro:
      'Paste your entries, one per line, and drag them into tiers. Rank characters, movies, food, albums or teammates. No images, no account, and nothing leaves this browser.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'Paste one entry per line and press Create board. Every entry starts in the Unranked row. Drag the grip next to an item into S, A, B, C or D, or select the item and press 1-9.',
          'Tiers can be renamed, recolored, reordered, added and removed. Removing a tier sends its items back to Unranked, so nothing is lost. Undo and redo cover every move, and the whole board works without a mouse.',
        ],
      },
      {
        title: 'Your board stays in this browser',
        paragraphs: [
          'Entries are free text, so they never go in the URL. The board is saved in local storage: it survives a reload and closing the tab, and it is only cleared when you reset it or clear the browser data. Nothing is sent to a server.',
          'To move a board to another device, download a JSON backup and import it there. The backup keeps the tier names, colors and the position of every item.',
        ],
      },
      {
        title: 'Export and share',
        paragraphs: [
          'Download PNG draws the board on a canvas in your browser, with no watermark and no upload. Pick the light version for printing or the dark one for screens. Copy ranking gives you plain text for a chat, one line per tier.',
        ],
      },
    ],
    link: {
      lead: 'Need to compare two lists instead?',
      label: 'List Compare',
      href: '/text/list-compare/',
    },
    faq: {
      title: 'Common questions',
      items: [
        {
          question: 'What does S tier mean?',
          answer:
            'S is the top tier. It comes from Japanese games and is followed by A, B, C and D. The labels are editable, so you can use your own names.',
        },
        {
          question: 'Can I add more tiers?',
          answer:
            'Yes, up to 14 tiers, each with a name and a color. You can also remove or reorder them.',
        },
        {
          question: 'Can I use it on a phone?',
          answer:
            'Yes. Drag from the grip next to an item, or tap an item and then the colored tier label. The board is saved between sessions.',
        },
        {
          question: 'Does it work with images?',
          answer:
            'No, this tool is text only. Use words, names, phrases or emojis.',
        },
        {
          question: 'Are my entries uploaded?',
          answer:
            'No. Everything runs in your browser, and the list never leaves the page.',
        },
      ],
    },
  },
  es: {
    metaTitle: 'Creador de tier list · Arrastrá, ordená y exportá un PNG',
    metaDescription:
      'Pegá una lista, una entrada por línea, y arrastrá cada elemento a los tiers S, A, B, C y D. Renombrá los tiers, exportá un PNG y copiá el ranking como texto. Todo queda en tu navegador.',
    crumb: 'Creador de tier list',
    heading: 'Creador de tier list de texto',
    intro:
      'Pegá tus entradas, una por línea, y arrastralas a los tiers. Ordená personajes, películas, comidas, discos o compañeros de equipo. Sin imágenes, sin cuenta y sin subir nada: el tablero queda en este navegador.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Pegá una entrada por línea y tocá Crear tablero. Todo empieza en la fila Sin clasificar. Arrastrá el agarre de cada elemento a S, A, B, C o D, o seleccionalo y presioná 1-9.',
          'Los tiers se pueden renombrar, cambiar de color, reordenar, agregar y borrar. Si borrás un tier, sus elementos vuelven a Sin clasificar, así no se pierde nada. Deshacer y rehacer cubren cada movimiento, y el tablero funciona sin mouse.',
        ],
      },
      {
        title: 'Tu tablero queda en este navegador',
        paragraphs: [
          'Las entradas son texto libre, así que nunca van en la URL. El tablero se guarda en el almacenamiento local: sobrevive a una recarga y al cierre de la pestaña, y solo se borra cuando lo reiniciás o limpiás los datos del navegador. Nada se envía a un servidor.',
          'Para pasar el tablero a otro dispositivo, descargá un backup JSON e importalo ahí. El backup conserva los nombres de los tiers, los colores y la posición de cada elemento.',
        ],
      },
      {
        title: 'Exportar y compartir',
        paragraphs: [
          'Descargar PNG dibuja el tablero en un canvas en tu navegador, sin marca de agua y sin subir nada. Elegí la versión clara para imprimir o la oscura para pantallas. Copiar ranking te da texto plano para pegar en un chat, una línea por tier.',
        ],
      },
    ],
    link: {
      lead: '¿Necesitás comparar listas?',
      label: 'Comparar listas',
      href: '/es/text/list-compare/',
    },
    faq: {
      title: 'Preguntas frecuentes',
      items: [
        {
          question: '¿Qué significa el tier S?',
          answer:
            'S es el nivel más alto. Viene de los juegos japoneses y le siguen A, B, C y D. Las etiquetas son editables, así que podés usar tus propios nombres.',
        },
        {
          question: '¿Puedo agregar más tiers?',
          answer:
            'Sí, hasta 14 tiers, cada uno con nombre y color. También podés borrarlos o reordenarlos.',
        },
        {
          question: '¿Funciona en el celular?',
          answer:
            'Sí. Arrastrá desde el agarre de cada elemento, o tocá un elemento y después la etiqueta de color del tier. El tablero se guarda entre sesiones.',
        },
        {
          question: '¿Admite imágenes?',
          answer: 'No, esta herramienta es solo texto. Podés usar palabras, nombres o emojis.',
        },
        {
          question: '¿Se suben mis entradas?',
          answer: 'No. Todo corre en tu navegador y la lista nunca sale de la página.',
        },
      ],
    },
  },
} satisfies LocalizedToolPageCopy;

export const TIER_LIST_WIDGET: Record<Locale, TierListWidgetCopy> = {
  en: {
    board: 'Tier board',
    unranked: 'Unranked',
    undo: 'Undo',
    redo: 'Redo',
    addEntries: 'Add entries',
    tiers: 'Tiers',
    exportMenu: 'Export',
    reset: 'Clear',
    exportPngLight: 'Download PNG · light',
    exportPngLightHint: 'For printing',
    exportPngDark: 'Download PNG · dark',
    exportPngDarkHint: 'For screens',
    copyText: 'Copy ranking',
    exportBackup: 'Download backup (.json)',
    importBackup: 'Import backup',
    generating: 'Generating…',
    resetConfirm: 'Clear every tier and item and start over?',
    addPanelTitle: 'Entries, one per line',
    entriesPlaceholder: 'Pizza\nSushi\nTacos\nPasta\nSalad',
    dedupe: 'Dedupe pasted entries',
    entriesCount: (count) =>
      count === 1 ? '1 entry' : `${count} entries`,
    entriesLimit: (max) => `The board holds up to ${max} items.`,
    createBoard: 'Create board',
    addToBoard: 'Add to board',
    loadExample: 'Load example',
    emptyInput: 'Paste at least one entry.',
    emptyBoard: 'Nothing to rank yet',
    emptyBoardHint:
      'Every entry starts in Unranked until you move it.',
    addToPool: 'Move the selected item to Unranked',
    placeInTier: (tier) => `Move the selected item to ${tier}`,
    dragItem: (text) => `Drag ${text}`,
    editItem: (text) => `Edit ${text}`,
    deleteItem: (text) => `Delete ${text}`,
    selectItem: (text) => `Select ${text}`,
    itemInput: 'Item text',
    save: 'Save',
    cancel: 'Cancel',
    selected: (text) =>
      `${text} selected. Press 1-9 to move it to a tier, or 0 for Unranked.`,
    deselected: 'Selection cleared.',
    moved: (text, target) => `${text} moved to ${target}.`,
    movedToPool: (text) => `${text} moved to Unranked.`,
    added: (count) =>
      count === 1 ? '1 entry added.' : `${count} entries added.`,
    deleted: (text) => `${text} deleted.`,
    keyboardHint:
      'Tip: select an item and press 1-9 to move it to a tier, or 0 to send it back to Unranked.',
    tierSettings: 'Tier settings',
    tierName: 'Tier name',
    tierColor: 'Tier color',
    addTier: 'Add tier',
    removeTier: 'Remove tier',
    moveTierUp: 'Move tier up',
    moveTierDown: 'Move tier down',
    lastTier: 'Keep at least one tier.',
    done: 'Done',
    close: 'Close',
    importInvalid: 'That file is not a valid tier list backup.',
    importConfirm: 'Replace the current board with the backup?',
    imported: 'Backup imported.',
    exportFailed: 'The image could not be generated. Try again.',
    colorNames: {
      red: 'Red',
      orange: 'Orange',
      amber: 'Amber',
      lime: 'Lime',
      emerald: 'Emerald',
      cyan: 'Cyan',
      blue: 'Blue',
      violet: 'Violet',
      fuchsia: 'Fuchsia',
      rose: 'Rose',
      zinc: 'Gray',
    },
    exampleEntries: [
      'Pizza',
      'Sushi',
      'Tacos',
      'Pasta',
      'Salad',
      'Burger',
      'Ramen',
      'Ice cream',
    ],
  },
  es: {
    board: 'Tablero de tiers',
    unranked: 'Sin clasificar',
    undo: 'Deshacer',
    redo: 'Rehacer',
    addEntries: 'Agregar entradas',
    tiers: 'Tiers',
    exportMenu: 'Exportar',
    reset: 'Limpiar',
    exportPngLight: 'Descargar PNG · claro',
    exportPngLightHint: 'Para imprimir',
    exportPngDark: 'Descargar PNG · oscuro',
    exportPngDarkHint: 'Para pantallas',
    copyText: 'Copiar ranking',
    exportBackup: 'Descargar backup (.json)',
    importBackup: 'Importar backup',
    generating: 'Generando…',
    resetConfirm: '¿Borrar todos los tiers y elementos y empezar de nuevo?',
    addPanelTitle: 'Entradas, una por línea',
    entriesPlaceholder: 'Asado\nPizza\nMilanesa\nEmpanadas\nSushi',
    dedupe: 'Sin duplicados al pegar',
    entriesCount: (count) => (count === 1 ? '1 entrada' : `${count} entradas`),
    entriesLimit: (max) => `El tablero admite hasta ${max} elementos.`,
    createBoard: 'Crear tablero',
    addToBoard: 'Agregar al tablero',
    loadExample: 'Cargar ejemplo',
    emptyInput: 'Pegá al menos una entrada.',
    emptyBoard: 'Todavía no hay nada para ordenar',
    emptyBoardHint:
      'Todo empieza en Sin clasificar hasta que lo muevas.',
    addToPool: 'Mover el elemento seleccionado a Sin clasificar',
    placeInTier: (tier) => `Mover el elemento seleccionado a ${tier}`,
    dragItem: (text) => `Arrastrar ${text}`,
    editItem: (text) => `Editar ${text}`,
    deleteItem: (text) => `Eliminar ${text}`,
    selectItem: (text) => `Seleccionar ${text}`,
    itemInput: 'Texto del elemento',
    save: 'Guardar',
    cancel: 'Cancelar',
    selected: (text) =>
      `Seleccionaste ${text}. Presioná 1-9 para moverlo a un tier, o 0 para Sin clasificar.`,
    deselected: 'Selección cancelada.',
    moved: (text, target) => `${text} se movió a ${target}.`,
    movedToPool: (text) => `${text} se movió a Sin clasificar.`,
    added: (count) =>
      count === 1 ? 'Se agregó 1 entrada.' : `Se agregaron ${count} entradas.`,
    deleted: (text) => `Se eliminó ${text}.`,
    keyboardHint:
      'Tip: seleccioná un elemento y presioná 1-9 para moverlo a un tier, o 0 para devolverlo a Sin clasificar.',
    tierSettings: 'Ajustes de los tiers',
    tierName: 'Nombre del tier',
    tierColor: 'Color del tier',
    addTier: 'Agregar tier',
    removeTier: 'Borrar tier',
    moveTierUp: 'Subir tier',
    moveTierDown: 'Bajar tier',
    lastTier: 'Tiene que quedar al menos un tier.',
    done: 'Listo',
    close: 'Cerrar',
    importInvalid: 'Ese archivo no es un backup de tier list válido.',
    importConfirm: '¿Reemplazar el tablero actual con el backup?',
    imported: 'Backup importado.',
    exportFailed: 'No se pudo generar la imagen. Probá de nuevo.',
    colorNames: {
      red: 'Rojo',
      orange: 'Naranja',
      amber: 'Ámbar',
      lime: 'Lima',
      emerald: 'Esmeralda',
      cyan: 'Cian',
      blue: 'Azul',
      violet: 'Violeta',
      fuchsia: 'Fucsia',
      rose: 'Rosa',
      zinc: 'Gris',
    },
    exampleEntries: [
      'Asado',
      'Pizza',
      'Milanesa',
      'Empanadas',
      'Sushi',
      'Pastas',
      'Ensalada',
      'Helado',
    ],
  },
};
