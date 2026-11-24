import type { Locale } from '../../lib/i18n';

export interface DiezmilScoreRow {
  label: string;
  text: string;
}

export interface DiezmilWidgetCopy {
  players: string;
  addPlayer: string;
  removePlayer: string;
  target: string;
  opening: string;
  player: string;
  unopened: string;
  turn: string;
  turnOf: string;
  pointsPlaceholder: string;
  add: string;
  bank: string;
  bust: string;
  openHint: string;
  winner: string;
  reset: string;
  resetConfirm: string;
}

export interface DiezmilCopy {
  title: string;
  description: string;
  crumb: string;
  heading: string;
  intro: string;
  howTitle: string;
  how: string[];
  scoringTitle: string;
  scoring: DiezmilScoreRow[];
  rulesTitle: string;
  rules: string[];
  widget: DiezmilWidgetCopy;
}

export const DIEZMIL: Record<Locale, DiezmilCopy> = {
  en: {
    title: '10,000 Dice Game Scoreboard · Bank, bust and keep score',
    description:
      'Keep score for the 10,000 dice game: add each roll, bank the turn or mark a bust, with totals per player, a game to 10.000 or 5.000 and the open-with-1.000 rule. Nothing leaves the browser.',
    crumb: '10,000 Dice Game',
    heading: 'Keep the 10,000 dice game moving',
    intro:
      'Six dice, a pile of ones and fives and a score that only counts when you bank it. Add each roll, plantarse before the next one, and let the sheet carry the totals and the turn.',
    howTitle: 'How it works',
    how: [
      'Add the points of each roll with the field and the button. The turn total sits apart from the player total until the turn is banked, so a bad roll never touches the score.',
      'Plantarse moves the turn points to the player total and passes the dice. Se pasó does the same but drops the turn to zero, which is what happens when a roll has no ones, fives or combinations.',
      'The table lives in this browser: locking the phone or closing the tab does not lose the game. Nuevo partido keeps the players and the settings and clears the totals.',
    ],
    scoringTitle: 'Scoring',
    scoring: [
      { label: 'A single 1', text: '100 points.' },
      { label: 'A single 5', text: '50 points.' },
      {
        label: 'Three of a kind',
        text: '1,000 for three 1s, and 200, 300, 400, 500 or 600 for three 2s to 6s.',
      },
      { label: 'Straight 1 to 6', text: '1,500 points with all six dice.' },
      { label: 'Three pairs', text: '1,500 points.' },
      {
        label: 'No scoring dice',
        text: 'Zonzo: the turn is lost and the points go back to zero.',
      },
    ],
    rulesTitle: 'House rules',
    rules: [
      'To open you need 1,000 points in a single turn. Turn the switch off if your table plays without it.',
      'Only what is on the table can be banked. If the next roll scores nothing, the turn goes back to zero and the dice pass.',
      'The first player to reach 10,000 wins. The 5,000 target makes a shorter game.',
    ],
    widget: {
      players: 'Players',
      addPlayer: 'Add player',
      removePlayer: 'Remove player',
      target: 'Play to',
      opening: 'Open with 1,000',
      player: 'Player',
      unopened: 'Not opened',
      turn: 'Turn',
      turnOf: 'Turn',
      pointsPlaceholder: 'Roll score',
      add: 'Add roll',
      bank: 'Bank',
      bust: 'Busted',
      openHint: 'Needs 1,000 in one turn to open.',
      winner: 'Winner',
      reset: 'New game',
      resetConfirm: 'Start a new game? The totals are lost.',
    },
  },
  es: {
    title: 'Anotador de diezmil · Turnos, plantadas y zonzos',
    description:
      'Anotá una partida de diezmil: sumá cada tirada, plantate o marcá el zonzo, con totales por jugador, partida a 10.000 o 5.000 y la regla de abrir con 1.000. Nada sale del navegador.',
    crumb: 'Anotador de diezmil',
    heading: 'El diezmil sin perder la cuenta',
    intro:
      'Seis dados, un montón de unos y cincos y un puntaje que solo cuenta cuando te plantás. Sumá cada tirada, plantate antes de la siguiente y dejá que la planilla lleve los totales y el turno.',
    howTitle: 'Cómo funciona',
    how: [
      'Sumá los puntos de cada tirada con el campo y el botón. El total del turno queda aparte del total del jugador hasta que te plantes, así una tirada mala nunca toca el puntaje.',
      'Plantarse pasa los puntos del turno al total del jugador y le da los dados al siguiente. Se pasó hace lo mismo pero borra el turno, que es lo que pasa cuando la tirada no tiene unos, cincos ni combinaciones.',
      'La planilla vive en este navegador: bloquear el teléfono o cerrar la pestaña no te hace perder la partida. Nuevo partido mantiene jugadores y opciones, y borra los totales.',
    ],
    scoringTitle: 'Cuánto vale cada cosa',
    scoring: [
      { label: 'Un 1 solo', text: '100 puntos.' },
      { label: 'Un 5 solo', text: '50 puntos.' },
      {
        label: 'Tres iguales',
        text: '1.000 con tres 1, y 200, 300, 400, 500 o 600 con tres 2 a 6.',
      },
      { label: 'Escalera 1 a 6', text: '1.500 puntos con los seis dados.' },
      { label: 'Tres pares', text: '1.500 puntos.' },
      {
        label: 'Sin dados que sumen',
        text: 'Zonzo: se pierde el turno y los puntos vuelven a cero.',
      },
    ],
    rulesTitle: 'Reglas de la mesa',
    rules: [
      'Para abrir necesitás 1.000 puntos en un mismo turno. Apagá el interruptor si en tu mesa se juega sin esa regla.',
      'Solo se anota lo que está sobre la mesa. Si la tirada siguiente no suma, el turno vuelve a cero y pasan los dados.',
      'Gana el primero en llegar a 10.000. Con 5.000 la partida es más corta.',
    ],
    widget: {
      players: 'Jugadores',
      addPlayer: 'Sumar jugador',
      removePlayer: 'Sacar jugador',
      target: 'Partida a',
      opening: 'Abrir con 1.000',
      player: 'Jugador',
      unopened: 'Sin abrir',
      turn: 'Turno',
      turnOf: 'Turno de',
      pointsPlaceholder: 'Puntos de la tirada',
      add: 'Sumar',
      bank: 'Plantarse',
      bust: 'Se pasó',
      openHint: 'Necesita 1.000 en un turno para abrir.',
      winner: 'Ganó',
      reset: 'Nuevo partido',
      resetConfirm: '¿Empezar una partida nueva? Se pierden los totales.',
    },
  },
};
