import type { Locale } from '../../lib/i18n';

export interface TrucoPointInfo {
  value: number;
  label: string;
  text: string;
}

export interface TrucoWidgetCopy {
  target: string;
  settings: string;
  teamNames: [string, string];
  tapHint: string;
  malas: string;
  buenas: string;
  remaining: string;
  winner: string;
  undo: string;
  reset: string;
  resetConfirm: string;
  customLabel: string;
  addOne: string;
  close: string;
}

export interface TrucoCopy {
  title: string;
  description: string;
  crumb: string;
  heading: string;
  intro: string;
  howTitle: string;
  how: string[];
  pointsTitle: string;
  points: TrucoPointInfo[];
  note: string;
  widget: TrucoWidgetCopy;
}

export const TRUCO: Record<Locale, TrucoCopy> = {
  en: {
    title: 'Truco Scoreboard · Keep score to 30 or 24',
    description:
      'Score a truco game on your phone with a paper-style board: tap a team and the boxes fill in, five points each, with malas and buenas, undo and a target of 30 or 24.',
    crumb: 'Truco Scoreboard',
    heading: 'Keep the truco score without the paper',
    intro:
      'Two teams, one phone on the table and a board that fills in as you tap. Every point draws a side of a box; at five the box closes and the score moves on, just like the notebook.',
    howTitle: 'How it works',
    how: [
      'Pick the target: 30 for a standard game, 24 for a shorter one. Each team gets a column with its total, the points it still needs and the boxes that fill in as the game goes.',
      'Tap a column once per point. Each point draws one side of a box; when the fifth arrives the box closes with a diagonal, exactly like the paper score. An envido is two taps, a truco is three.',
      'The dashed line across both columns marks the halfway point: malas above, buenas below. Hold a column to take a point back when the tap went to the wrong side; undo removes the last entry, and the settings hold the target, the other value and the new game.',
    ],
    pointsTitle: 'What each hand is worth',
    points: [
      { value: 1, label: 'Hand', text: 'Winning the hand without calling anything.' },
      { value: 2, label: 'Envido', text: 'Winning the envido. A raised envido is worth more.' },
      { value: 3, label: 'Truco', text: 'Winning the hand after a truco was called.' },
      { value: 4, label: 'Retruco', text: 'The truco was raised once more.' },
      { value: 5, label: 'Vale cuatro', text: 'The last raise of the hand.' },
    ],
    note:
      'For a falta envido worth more than five points, or a raised envido, open the settings, type the amount and send it to the team that won it. The boxes fill in as if you had tapped that many times.',
    widget: {
      target: 'Play to',
      settings: 'Settings',
      teamNames: ['Us', 'Them'],
      tapHint: 'Tap to add a point, hold to take one back.',
      malas: 'Malas',
      buenas: 'Buenas',
      remaining: 'to go',
      winner: 'Winner',
      undo: 'Undo',
      reset: 'New game',
      resetConfirm: 'Start a new game? The current score is lost.',
      customLabel: 'Other value',
      addOne: 'Add one point to',
      close: 'Close',
    },
  },
  es: {
    title: 'Anotador de truco · Puntaje a 30 o 24',
    description:
      'Anotá un partido de truco desde el teléfono con una planilla de papel: tocá un equipo y los cuadros se completan de a cinco, con malas y buenas, deshacer y partido a 30 o 24.',
    crumb: 'Anotador de truco',
    heading: 'El anotador de truco, sin papel',
    intro:
      'Dos equipos, un teléfono sobre la mesa y una planilla que se va armando con cada toque. Cada punto dibuja un lado del cuadro; al quinto, el cuadro se cierra y la cuenta sigue, igual que en el cuaderno.',
    howTitle: 'Cómo funciona',
    how: [
      'Elegí el objetivo: 30 para un partido normal, 24 para uno corto. Cada equipo tiene su columna con el total, los puntos que le faltan y los cuadros que se van completando.',
      'Tocá la columna una vez por punto. Cada punto dibuja un lado del cuadro; cuando llega el quinto, el cuadro se cierra con la diagonal, igual que en el papel. Un envido son dos toques, un truco son tres.',
      'La línea de puntos que cruza las dos columnas marca la mitad: malas arriba, buenas abajo. Mantené presionada una columna para sacar un punto si el toque fue al equipo equivocado; deshacer borra la última entrada, y en los ajustes están el objetivo, el otro valor y el partido nuevo.',
    ],
    pointsTitle: 'Cuánto vale cada mano',
    points: [
      { value: 1, label: 'Mano', text: 'Ganar la mano sin cantar nada.' },
      { value: 2, label: 'Envido', text: 'Ganar el envido. Si se subió, vale más.' },
      { value: 3, label: 'Truco', text: 'Ganar la mano después del truco.' },
      { value: 4, label: 'Retruco', text: 'El truco se subió una vez más.' },
      { value: 5, label: 'Vale cuatro', text: 'La última suba de la mano.' },
    ],
    note:
      'Para un falta envido que valga más de cinco puntos, o un envido subido, abrí los ajustes, escribí el número y mandalo al equipo que lo ganó. Los cuadros se completan como si hubieras tocado esa cantidad de veces.',
    widget: {
      target: 'Partido a',
      settings: 'Ajustes',
      teamNames: ['Nosotros', 'Ellos'],
      tapHint: 'Toca para sumar un punto y mantené presionado para restar.',
      malas: 'Malas',
      buenas: 'Buenas',
      remaining: 'faltan',
      winner: 'Ganó',
      undo: 'Deshacer',
      reset: 'Nuevo partido',
      resetConfirm: '¿Empezar un partido nuevo? Se pierde el puntaje actual.',
      customLabel: 'Otro valor',
      addOne: 'Sumar un punto a',
      close: 'Cerrar',
    },
  },
};
