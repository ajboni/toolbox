import type { Locale } from '../../lib/i18n';
import type { Bucket } from '../../lib/drawingWords';

export interface DrawingWordsWidgetCopy {
  level: string;
  levelNames: Record<Bucket, string>;
  time: string;
  start: string;
  startClock: string;
  pause: string;
  resume: string;
  reset: string;
  ready: string;
  readyHint: string;
  timeUp: string;
  paused: string;
  word: string;
  correct: string;
  skip: string;
  back: string;
  nextRound: string;
  roundClock: string;
  clockHint: string;
  alarm: string;
  muteAlarm: string;
  unmuteAlarm: string;
  teams: string;
  teamNames: [string, string];
  turn: string;
  points: string;
  resetScores: string;
  keysHint: string;
}

export interface DrawingWordsLevel {
  name: string;
  text: string;
}

export interface DrawingWordsCopy {
  title: string;
  description: string;
  crumb: string;
  heading: string;
  intro: string;
  howTitle: string;
  how: string[];
  levelsTitle: string;
  levels: DrawingWordsLevel[];
  rulesTitle: string;
  rules: string[];
  widget: DrawingWordsWidgetCopy;
}

export const DRAWING_WORDS: Record<Locale, DrawingWordsCopy> = {
  en: {
    title: 'Drawing Word Generator · Words, face-up clock and alarm',
    description:
      'Play a drawing and guessing game offline: pick a level, see the word, leave the phone face up with a big round clock and hear an alarm at zero. Teams score a point for every word guessed before the round ends.',
    crumb: 'Drawing Word Generator',
    heading: 'Draw it, don’t say it',
    intro:
      'One word at a time, a timer and two teams. Pick a level, see the word and leave the phone face up with a big clock while your team guesses. Every guessed word is a point; when the alarm sounds, pass the pencil.',
    howTitle: 'How it works',
    how: [
      'Pick a level and a round length, then press Start. A word appears and the person drawing reads it before the clock starts, so the phone can go face up on the table.',
      'Press Start clock: the word hides, the big clock starts and the screen stays awake. Press Got it when the team guesses and the point goes to the team on turn; the clock pauses, the next word appears and you start again from where you left off. Skip swaps the word without scoring.',
      'When the alarm sounds, pass the pencil. Next round switches teams, deals a new word and resets the clock. The sound can be muted; the red flash stays.',
    ],
    levelsTitle: 'Three levels',
    levels: [
      {
        name: 'Easy',
        text: 'Everyday objects, animals and food. Good for mixed groups and for warming up.',
      },
      {
        name: 'Medium',
        text: 'Places, characters and things with a few more parts, such as a lighthouse, a wizard or a fishing rod.',
      },
      {
        name: 'Hard',
        text: 'Ideas rather than objects: nostalgia, jet lag, bureaucracy. Harder to draw and funnier to watch.',
      },
    ],
    rulesTitle: 'House rules',
    rules: [
      'No letters, numbers or words in the drawing.',
      'No gestures and no talking: the pencil does the talking.',
      'Stuck? Press Skip. The word goes back to the pile and nobody scores.',
      'Agree on a target score before starting. Ten points is a short game; twenty fills an evening.',
    ],
    widget: {
      level: 'Level',
      levelNames: { easy: 'Easy', medium: 'Medium', hard: 'Hard' },
      time: 'Round',
      start: 'Start',
      startClock: 'Start clock',
      pause: 'Pause',
      resume: 'Resume',
      reset: 'Reset',
      ready: 'Ready?',
      readyHint: 'Press Start to see the first word.',
      timeUp: 'Time is up. Pass the pencil and start the next round.',
      paused: 'Paused.',
      word: 'Word',
      correct: 'Got it',
      skip: 'Skip',
      back: 'Back',
      nextRound: 'Next round',
      roundClock: 'Round clock',
      clockHint: 'Leave the phone face up',
      alarm: 'Alarm',
      muteAlarm: 'Mute alarm',
      unmuteAlarm: 'Unmute alarm',
      teams: 'Teams',
      teamNames: ['Team A', 'Team B'],
      turn: 'Turn',
      points: 'points',
      resetScores: 'Reset scores',
      keysHint: 'Space: start or pause · Enter: got it · S: skip',
    },
  },
  es: {
    title: 'Generador de Palabras para Dibujar · Palabras, reloj boca arriba y alarma',
    description:
      'Juega a dibujar y adivinar sin conexión: elige el nivel, mira la palabra, deja el teléfono boca arriba con un reloj gigante y escucha la alarma en el cero. Cada palabra adivinada antes de que termine la ronda suma un punto.',
    crumb: 'Generador de Palabras para Dibujar',
    heading: 'Dibújalo, no lo digas',
    intro:
      'Una palabra por vez, un reloj y dos equipos. Elegí el nivel, mirá la palabra y dejá el teléfono boca arriba con un reloj grande mientras tu equipo adivina. Cada palabra acertada es un punto; cuando suena la alarma, se pasa el lápiz.',
    howTitle: 'Cómo funciona',
    how: [
      'Elegí un nivel y una duración, y apretá Arrancar. Aparece una palabra y quien dibuja la lee antes de que arranque el reloj, así el teléfono puede quedar boca arriba sobre la mesa.',
      'Apretá Arrancar reloj: la palabra se oculta, el reloj grande empieza a correr y la pantalla se queda despierta. Apretá Acertada cuando el equipo acierta: el punto va para el equipo del turno, el reloj se pausa, sale la palabra siguiente y retomás desde donde ibas. Pasar cambia la palabra sin sumar.',
      'Cuando suena la alarma, se pasa el lápiz. Siguiente ronda cambia de equipo, reparte palabra nueva y reinicia el reloj. El sonido se puede silenciar; el destello rojo se mantiene.',
    ],
    levelsTitle: 'Tres niveles',
    levels: [
      {
        name: 'Fácil',
        text: 'Objetos de todos los días, animales y comida. Sirve para grupos mezclados y para entrar en calor.',
      },
      {
        name: 'Medio',
        text: 'Lugares, personajes y cosas con unas cuantas partes más, como un faro, un mago o una caña de pescar.',
      },
      {
        name: 'Difícil',
        text: 'Ideas en vez de objetos: nostalgia, jet lag, burocracia. Más difícil de dibujar y más gracioso de mirar.',
      },
    ],
    rulesTitle: 'Reglas de la casa',
    rules: [
      'Nada de letras, números ni palabras en el dibujo.',
      'Sin gestos y sin hablar: el lápiz hace todo el trabajo.',
      '¿Se trabó? Apretá Pasar. La palabra vuelve al mazo y nadie suma.',
      'Acuerden un puntaje antes de empezar. Diez puntos es una partida corta; veinte llenan una sobremesa.',
    ],
    widget: {
      level: 'Nivel',
      levelNames: { easy: 'Fácil', medium: 'Medio', hard: 'Difícil' },
      time: 'Ronda',
      start: 'Arrancar',
      startClock: 'Arrancar reloj',
      pause: 'Pausar',
      resume: 'Seguir',
      reset: 'Reiniciar',
      ready: '¿Listo?',
      readyHint: 'Apretá Arrancar para ver la primera palabra.',
      timeUp: 'Se acabó el tiempo. Pasa el lápiz y arranca la ronda siguiente.',
      paused: 'En pausa.',
      word: 'Palabra',
      correct: 'Acertada',
      skip: 'Pasar',
      back: 'Volver',
      nextRound: 'Siguiente ronda',
      roundClock: 'Reloj de ronda',
      clockHint: 'Dejá el teléfono boca arriba',
      alarm: 'Alarma',
      muteAlarm: 'Silenciar alarma',
      unmuteAlarm: 'Activar alarma',
      teams: 'Equipos',
      teamNames: ['Equipo A', 'Equipo B'],
      turn: 'Turno',
      points: 'puntos',
      resetScores: 'Reiniciar puntajes',
      keysHint: 'Espacio: arrancar o pausar · Enter: acertada · S: pasar',
    },
  },
};
