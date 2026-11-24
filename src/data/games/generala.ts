import type { Locale } from '../../lib/i18n';
import type { GeneralaRow } from '../../lib/generala';

export interface GeneralaRowInfo {
  label: string;
  text: string;
}

export interface GeneralaWidgetCopy {
  players: string;
  addPlayer: string;
  removePlayer: string;
  clear: string;
  clearConfirm: string;
  player: string;
  total: string;
  category: string;
  max: string;
  leader: string;
  rowLabels: Record<GeneralaRow, string>;
}

export interface GeneralaCopy {
  title: string;
  description: string;
  crumb: string;
  heading: string;
  intro: string;
  howTitle: string;
  how: string[];
  tableTitle: string;
  rows: GeneralaRowInfo[];
  widget: GeneralaWidgetCopy;
}

export const GENERALA: Record<Locale, GeneralaCopy> = {
  en: {
    title: 'Generala Score Sheet · Score five dice, ten categories',
    description:
      'Fill a Generala sheet for up to six players: numbers, escalera, full, poker, generala and generala doble, with the armada and servida values, totals and the leader. Nothing leaves the browser.',
    crumb: 'Generala Score Sheet',
    heading: 'Score the Generala sheet without the notebook',
    intro:
      'Five dice, ten categories and a column per player. Type the points each category scored, armada or servida, and the sheet adds the totals, marks who is leading and stays on the phone for the next round.',
    howTitle: 'How it works',
    how: [
      'Each player gets a column and each category a row. Type the points a player scored and the total at the top of the column updates. Empty cells count as zero, which is what a crossed out category is worth.',
      'The numbers accept up to five dice of the same value. The mayor categories accept both values: type 20 or 25 for escalera, 30 or 35 for full, 40 or 45 for poker and 50 or 55 for generala. The sheet does not roll or check dice: it is the paper block, with the values written on the side so nobody argues about whether a poker is 40 or 45.',
      'Add or remove players between 2 and 6 and clear the sheet to start a new game. Everything stays in this browser, so closing the tab does not lose the game.',
    ],
    tableTitle: 'The categories',
    rows: [
      {
        label: '1 to 6',
        text: 'The sum of the dice showing that number, up to five of them. No dice of that number means zero.',
      },
      {
        label: 'Escalera',
        text: 'Five in a row, 20 points if armada or 25 if servida.',
      },
      {
        label: 'Full',
        text: 'Three of a kind plus a pair, 30 points if armado or 35 if servido.',
      },
      {
        label: 'Poker',
        text: 'Four of a kind, 40 points if armado or 45 if servido.',
      },
      {
        label: 'Generala',
        text: 'Five of a kind, 50 points if armada or 55 if servida. At most tables the servida wins the game outright.',
      },
      {
        label: 'Generala doble',
        text: 'A second generala in the same game, 100 points.',
      },
    ],
    widget: {
      players: 'Players',
      addPlayer: 'Add player',
      removePlayer: 'Remove player',
      clear: 'Clear sheet',
      clearConfirm: 'Clear every score? The players stay.',
      player: 'Player',
      total: 'Total',
      category: 'Category',
      max: 'max',
      leader: 'Leading',
      rowLabels: {
        '1': '1',
        '2': '2',
        '3': '3',
        '4': '4',
        '5': '5',
        '6': '6',
        escalera: 'Escalera',
        full: 'Full',
        poker: 'Poker',
        generala: 'Generala',
        doble: 'Generala doble',
      },
    },
  },
  es: {
    title: 'Planilla de Generala · Cinco dados, diez categorías',
    description:
      'Completá una planilla de Generala para hasta seis jugadores: números, escalera, full, póker, generala y generala doble, con los valores armados y servidos, totales y quién va primero. Nada sale del navegador.',
    crumb: 'Planilla de Generala',
    heading: 'La planilla de Generala, sin cuaderno',
    intro:
      'Cinco dados, diez categorías y una columna por jugador. Escribí los puntos de cada categoría, armada o servida, y la planilla suma los totales, marca quién va primero y queda en el teléfono para la próxima mano.',
    howTitle: 'Cómo funciona',
    how: [
      'Cada jugador tiene su columna y cada categoría su fila. Escribí los puntos que sacó un jugador y el total de la columna se actualiza. Las celdas vacías valen cero, que es lo mismo que una categoría tachada.',
      'Los números aceptan hasta cinco dados iguales. Los juegos mayores aceptan los dos valores: escribí 20 o 25 para la escalera, 30 o 35 para el full, 40 o 45 para el póker y 50 o 55 para la generala. La planilla no tira ni valida los dados: es el cuaderno, con los valores anotados al costado para que nadie discuta si el póker vale 40 o 45.',
      'Sumá o sacá jugadores entre 2 y 6, y vaciá la planilla para empezar otra partida. Todo queda en este navegador, así que cerrar la pestaña no te hace perder el partido.',
    ],
    tableTitle: 'Las categorías',
    rows: [
      {
        label: '1 a 6',
        text: 'La suma de los dados de ese número, hasta cinco. Si no hay ninguno, son cero puntos.',
      },
      {
        label: 'Escalera',
        text: 'Cinco seguidos, 20 puntos si es armada o 25 si es servida.',
      },
      {
        label: 'Full',
        text: 'Tres iguales más un par, 30 puntos si es armado o 35 si es servido.',
      },
      {
        label: 'Póker',
        text: 'Cuatro iguales, 40 puntos si es armado o 45 si es servido.',
      },
      {
        label: 'Generala',
        text: 'Cinco iguales, 50 puntos si es armada o 55 si es servida. En la mayoría de las mesas la servida gana la partida.',
      },
      {
        label: 'Generala doble',
        text: 'Una segunda generala en la misma partida, 100 puntos.',
      },
    ],
    widget: {
      players: 'Jugadores',
      addPlayer: 'Sumar jugador',
      removePlayer: 'Sacar jugador',
      clear: 'Vaciar planilla',
      clearConfirm: '¿Vaciar todos los puntajes? Los jugadores se mantienen.',
      player: 'Jugador',
      total: 'Total',
      category: 'Categoría',
      max: 'máx.',
      leader: 'Va primero',
      rowLabels: {
        '1': '1',
        '2': '2',
        '3': '3',
        '4': '4',
        '5': '5',
        '6': '6',
        escalera: 'Escalera',
        full: 'Full',
        poker: 'Póker',
        generala: 'Generala',
        doble: 'Generala doble',
      },
    },
  },
};
