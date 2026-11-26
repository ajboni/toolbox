import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface DiceWidgetCopy {
  total: string;
  pickDie: string;
  dieType: string;
  roll: string;
  count: string;
  modifier: string;
  notation: string;
  recent: string;
  copyLink: string;
  error: string;
}

export const DICE_COPY = {
  en: {
    metaTitle: 'Dice Roller · Roll d4, d6, d8, d10, d12, d20 and d100',
    metaDescription:
      'Roll standard dice online: d4, d6, d8, d10, d12, d20 and d100. Add a modifier, use notation like 2d6+3 and share the setup. Free and browser-based.',
    crumb: 'Dice Roller',
    heading: 'Dice Roller',
    intro:
      'Pick a die, choose how many to roll and add a modifier. The total, every individual roll and the recent history update below. Your setup is saved in the URL, so you can share the same dice with a friend.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'Each die is rolled independently and the results are added together. The modifier is applied once to the final total, so 2d6+3 means roll two six-sided dice, add both results and then add three. Negative modifiers such as 1d20-2 work too.',
          'The shorthand in the notation field follows the usual tabletop convention: NdS+M, where N is the number of dice, S is the number of sides and M is an optional modifier. The count can be left out, so d20 means one twenty-sided die.',
        ],
      },
      {
        title: 'Which die should I use?',
        paragraphs: [],
        bullets: [
          {
            lead: 'd6',
            text: 'is the common cube die used in board games and for damage in many role-playing games.',
          },
          {
            lead: 'd20',
            text: 'is the standard die for attacks, saves and ability checks in games such as D&D.',
          },
          {
            lead: 'd100',
            text: 'gives a percentage from 1 to 100, handy for random tables and percentile rolls.',
          },
          {
            lead: 'd4, d8, d10 and d12',
            text: 'cover the rest of the standard tabletop set, from small weapons to hit dice.',
          },
        ],
      },
      {
        title: 'Is it fair?',
        paragraphs: [
          "Rolls use the browser's cryptographic random number generator with rejection sampling, so every face has the same chance and no result is biased by rounding. Nothing is sent to a server and the roll history stays in the current tab.",
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Lanzador de dados · d4, d6, d8, d10, d12, d20 y d100',
    metaDescription:
      'Lanzá dados estándar en línea: d4, d6, d8, d10, d12, d20 y d100. Agregá un modificador, usá notación como 2d6+3 y compartí la configuración. Gratis y en tu navegador.',
    crumb: 'Lanzador de dados',
    heading: 'Lanzador de dados',
    intro:
      'Elegí un dado, cuántos tirar y un modificador. El total, cada tirada individual y el historial reciente se actualizan abajo. La configuración se guarda en la URL, así que podés compartir los mismos dados.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Cada dado se tira de forma independiente y los resultados se suman. El modificador se aplica una vez al total final, así que 2d6+3 significa tirar dos dados de seis caras, sumar ambos resultados y después sumar tres. Los modificadores negativos como 1d20-2 también funcionan.',
          'La notación abreviada sigue la convención de los juegos de mesa: NdS+M, donde N es la cantidad de dados, S la cantidad de caras y M un modificador opcional. La cantidad se puede omitir, así que d20 significa un dado de veinte caras.',
        ],
      },
      {
        title: '¿Qué dado uso?',
        paragraphs: [],
        bullets: [
          {
            lead: 'd6',
            text: 'es el dado cúbico común de los juegos de mesa y el que se usa para daño en muchos juegos de rol.',
          },
          {
            lead: 'd20',
            text: 'es el dado estándar para ataques, salvaciones y pruebas de habilidad en juegos como D&D.',
          },
          {
            lead: 'd100',
            text: 'da un porcentaje de 1 a 100, útil para tablas aleatorias y tiradas percentiles.',
          },
          {
            lead: 'd4, d8, d10 y d12',
            text: 'completan el resto del set estándar de mesa, desde armas pequeñas hasta dados de golpe.',
          },
        ],
      },
      {
        title: '¿Es justo?',
        paragraphs: [
          'Las tiradas usan el generador criptográfico del navegador con muestreo por rechazo, así que cada cara tiene la misma probabilidad y ningún resultado queda sesgado por el redondeo. Nada se envía a un servidor y el historial queda en la pestaña actual.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const DICE_WIDGET: Record<Locale, DiceWidgetCopy> = {
  en: {
    total: 'Total',
    pickDie: 'Pick a die and roll.',
    dieType: 'Die type',
    roll: 'Roll dice',
    count: 'Number of dice',
    modifier: 'Modifier',
    notation: 'Notation',
    recent: 'Recent rolls',
    copyLink: 'Copy link',
    error: 'Use notation like d20 or 2d6+3.',
  },
  es: {
    total: 'Total',
    pickDie: 'Elegí un dado y tirá.',
    dieType: 'Tipo de dado',
    roll: 'Tirar dados',
    count: 'Cantidad de dados',
    modifier: 'Modificador',
    notation: 'Notación',
    recent: 'Tiradas recientes',
    copyLink: 'Copiar enlace',
    error: 'Usá una notación como d20 o 2d6+3.',
  },
};
