import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface PadelWidgetCopy {
  match: string;
  scoreboard: string;
  matchTime: string;
  start: string;
  pause: string;
  resume: string;
  final: string;
  team: string;
  sets: string;
  pts: string;
  points: string;
  setLabel: (number: number) => string;
  changeColor: string;
  changeTeamColor: (name: string) => string;
  teamName: (index: number) => string;
  serving: string;
  point: string;
  undo: string;
  copyResult: string;
  newMatch: string;
  confirmReset: string;
  keysHint: string;
  settings: string;
  matchType: string;
  fullMatch: string;
  tiebreakOnly: string;
  bestOf: string;
  singleSet: string;
  bestOf3: string;
  bestOf5: string;
  atForty: string;
  goldenPoint: string;
  advantage: string;
  firstServe: string;
  team1: string;
  team2: string;
  tiebreakNote: string;
  keepScreenOn: string;
  wakeUnsupported: string;
  settingsLocked: string;
  share: string;
  includeNames: string;
  namesWarning: string;
  snapshot: string;
  copyMatchLink: string;
  sharedLoaded: string;
  invalidLink: string;
  bestOfLabel: (number: number) => string;
  tiebreakTo7: string;
  toServe: (name: string) => string;
  wins: (name: string) => string;
  addPointFor: (name: string) => string;
  versus: string;
  inTiebreak: string;
  inCurrentGame: string;
}

export const PADEL_COPY = {
  en: {
    metaTitle: 'Padel Scoreboard · Sets, tie-breaks and match timer',
    metaDescription:
      'Track a padel match point by point: sets, games, tie-breaks, golden point, serve indicator, team names and a match timer. Share the score with a link. Free and browser-based.',
    crumb: 'Padel Scoreboard',
    heading: 'Padel Scoreboard',
    intro:
      'Keep the score of a padel match, from the first point to the final set. Tap a team to add a point, follow the serve, and share the result with a link. Team names, colours and the match timer stay with you.',
    sections: [
      {
        title: 'How padel scoring works',
        paragraphs: [
          'A game is first to four points: 0, 15, 30 and 40. At 40-40 the tool uses a golden point by default, so the next point wins the game. Switch to advantage scoring if your court plays the traditional way, where a team must win two points in a row from 40-40.',
          'A set is first to six games with a two-game lead. At 6-6 the set goes to a tie-break to seven points, still with a two-point lead. A match is usually best of three sets; the tool also supports a single set, best of five and a stand-alone tie-break.',
          'The serve alternates every game. In a tie-break the first server plays one point, then each team serves two points in turn. The team that received first in the tie-break serves first in the next set.',
        ],
      },
      {
        title: 'The match timer',
        paragraphs: [
          'The clock starts when you record the first point. You can pause it at any time, and it stops by itself when the match ends. On a phone or tablet you can keep the screen on from the match settings, so the scoreboard stays visible between points.',
        ],
      },
      {
        title: 'Sharing the score',
        paragraphs: [
          'Copy match link puts the score in the URL fragment. The fragment is not sent to the server, so the score does not appear in request logs. It is a snapshot of the moment you copy it, not a live feed: copy a new link after the next point if you want to send an update.',
          'Team names are left out by default. If you tick the box in the Share panel, the names travel in the link, where anyone who has it can read them. They may also appear in browser history or chat previews. The "Copy result" button gives you a plain text summary with the names, which is handy for a club chat.',
          'The score and names are stored in this tab only. A reload keeps them, closing the tab clears them, and nothing is sent to a server.',
        ],
      },
    ],
    faq: {
      title: 'Common questions',
      items: [
        {
          question: 'How many sets are in a padel match?',
          answer:
            'Most matches are best of three. Some tournaments use best of five, and casual games are often a single set or a tie-break.',
        },
        {
          question: 'What is a golden point?',
          answer:
            'At 40-40 the next point wins the game. It is common in amateur padel and is the default here.',
        },
        {
          question: 'Who serves next?',
          answer:
            'The team that did not serve the last game serves the next one. During a tie-break the rotation is one point, then two points each.',
        },
        {
          question: 'Can I correct a mistake?',
          answer:
            'Yes. Undo removes the last point, and you can keep undoing back to the start of the match.',
        },
        {
          question: 'Does the timer keep running if I reload?',
          answer:
            'Yes. The clock uses a saved start time, so it catches up when the page loads again.',
        },
      ],
    },
  },
  es: {
    metaTitle: 'Anotador de padel · Sets, tie-breaks y reloj del partido',
    metaDescription:
      'Llevá un partido de padel punto por punto: sets, juegos, tie-breaks, punto de oro, indicador de saque, nombres de equipos y reloj del partido. Compartí el marcador con un enlace. Gratis y en tu navegador.',
    crumb: 'Anotador de padel',
    heading: 'Anotador de padel',
    intro:
      'Llevá el marcador de un partido de padel, del primer punto al set final. Tocá un equipo para sumar un punto, seguí el saque y compartí el resultado con un enlace. Los nombres, los colores y el reloj del partido quedan con vos.',
    sections: [
      {
        title: 'Cómo se anota el padel',
        paragraphs: [
          'Un juego se gana con cuatro puntos: 0, 15, 30 y 40. En 40-40 la herramienta usa punto de oro por defecto, así que el siguiente punto gana el juego. Cambiá a ventaja si en tu cancha juegan a la manera tradicional, donde un equipo tiene que ganar dos puntos seguidos desde 40-40.',
          'Un set se gana con seis juegos y dos de diferencia. En 6-6 se juega un tie-break a siete puntos, también con dos de diferencia. Un partido suele ser al mejor de tres sets; la herramienta también admite un set único, al mejor de cinco y un tie-break suelto.',
          'El saque alterna en cada juego. En un tie-break el primer sacador juega un punto y después cada equipo saca dos puntos por turno. El equipo que recibió primero en el tie-break saca primero en el set siguiente.',
        ],
      },
      {
        title: 'El reloj del partido',
        paragraphs: [
          'El reloj arranca cuando anotás el primer punto. Podés pausarlo en cualquier momento y se detiene solo cuando termina el partido. En un teléfono o una tablet podés mantener la pantalla encendida desde los ajustes del partido, así el marcador sigue visible entre punto y punto.',
        ],
      },
      {
        title: 'Compartir el marcador',
        paragraphs: [
          'Copiar enlace del partido pone el puntaje en el fragmento de la URL. El fragmento no se envía al servidor, así que el puntaje no aparece en los registros de las solicitudes. Es una foto del momento en que lo copiás, no una transmisión en vivo: copiá un enlace nuevo después del próximo punto si querés mandar una actualización.',
          'Los nombres de los equipos quedan afuera por defecto. Si marcás la casilla en el panel Compartir, los nombres viajan en el enlace y cualquiera que lo tenga puede leerlos. También pueden aparecer en el historial del navegador o en las vistas previas de los chats. El botón "Copiar resultado" te da un resumen en texto plano con los nombres, que viene bien para un chat del club.',
          'El puntaje y los nombres se guardan solo en esta pestaña. Recargar los mantiene, cerrar la pestaña los borra y nada se envía a un servidor.',
        ],
      },
    ],
    faq: {
      title: 'Preguntas frecuentes',
      items: [
        {
          question: '¿Cuántos sets tiene un partido de padel?',
          answer:
            'La mayoría son al mejor de tres. Algunos torneos usan al mejor de cinco, y los partidos casuales suelen ser un set único o un tie-break.',
        },
        {
          question: '¿Qué es un punto de oro?',
          answer:
            'En 40-40 el siguiente punto gana el juego. Es común en el padel amateur y es el valor por defecto acá.',
        },
        {
          question: '¿A quién le toca sacar?',
          answer:
            'Saca el equipo que no sacó en el juego anterior. Durante un tie-break la rotación es un punto y después dos puntos para cada equipo.',
        },
        {
          question: '¿Puedo corregir un error?',
          answer:
            'Sí. Deshacer quita el último punto y podés seguir deshaciendo hasta el inicio del partido.',
        },
        {
          question: '¿El reloj sigue corriendo si recargo?',
          answer:
            'Sí. El reloj usa una hora de inicio guardada, así que se pone al día cuando la página vuelve a cargar.',
        },
      ],
    },
  },
} satisfies LocalizedToolPageCopy;

export const PADEL_WIDGET: Record<Locale, PadelWidgetCopy> = {
  en: {
    match: 'Match',
    scoreboard: 'Padel scoreboard',
    matchTime: 'Match time',
    start: 'Start',
    pause: 'Pause',
    resume: 'Resume',
    final: 'Final',
    team: 'Team',
    sets: 'Sets',
    pts: 'Pts',
    points: 'Points',
    setLabel: (number) => `Set ${number}`,
    changeColor: 'Change color',
    changeTeamColor: (name) => `Change ${name} color`,
    teamName: (index) => `Team ${index + 1} name`,
    serving: 'Serving',
    point: 'Point',
    undo: 'Undo',
    copyResult: 'Copy result',
    newMatch: 'New match',
    confirmReset: 'Confirm reset?',
    keysHint: 'Keys: 1 and 2 add a point, U undoes the last one.',
    settings: 'Match settings',
    matchType: 'Match type',
    fullMatch: 'Full match',
    tiebreakOnly: 'Tie-break only',
    bestOf: 'Best of',
    singleSet: 'Single set',
    bestOf3: 'Best of 3',
    bestOf5: 'Best of 5',
    atForty: 'At 40-40',
    goldenPoint: 'Golden point',
    advantage: 'Advantage',
    firstServe: 'First serve',
    team1: 'Team 1',
    team2: 'Team 2',
    tiebreakNote: 'The tie-break is played to 7 points, with a two-point lead.',
    keepScreenOn: 'Keep the screen on',
    wakeUnsupported: 'Screen wake lock is not supported in this browser.',
    settingsLocked:
      'Settings are locked once the match starts. Use New match to change the format.',
    share: 'Share',
    includeNames: 'Include team names in the link',
    namesWarning:
      'Names are not encrypted. They travel in the URL and may appear in browser history or chat previews.',
    snapshot:
      'The link is a snapshot of the score at this moment. Copy a new one after the next point.',
    copyMatchLink: 'Copy match link',
    sharedLoaded: 'Shared match loaded. You can keep scoring or start a new match.',
    invalidLink: 'That match link could not be read. Using the saved match or a new one.',
    bestOfLabel: (number) => (number === 1 ? 'Single set' : `Best of ${number}`),
    tiebreakTo7: 'Tie-break to 7',
    toServe: (name) => `${name} to serve`,
    wins: (name) => `${name} wins`,
    addPointFor: (name) => `Add a point for ${name}`,
    versus: 'versus',
    inTiebreak: 'in the tie-break',
    inCurrentGame: 'in the current game',
  },
  es: {
    match: 'Partido',
    scoreboard: 'Marcador de padel',
    matchTime: 'Tiempo del partido',
    start: 'Empezar',
    pause: 'Pausar',
    resume: 'Seguir',
    final: 'Final',
    team: 'Equipo',
    sets: 'Sets',
    pts: 'Pts',
    points: 'Puntos',
    setLabel: (number) => `Set ${number}`,
    changeColor: 'Cambiar color',
    changeTeamColor: (name) => `Cambiar el color de ${name}`,
    teamName: (index) => `Nombre del equipo ${index + 1}`,
    serving: 'Saca',
    point: 'Punto',
    undo: 'Deshacer',
    copyResult: 'Copiar resultado',
    newMatch: 'Nuevo partido',
    confirmReset: '¿Confirmar reinicio?',
    keysHint: 'Teclas: 1 y 2 suman un punto, U deshace el último.',
    settings: 'Ajustes del partido',
    matchType: 'Tipo de partido',
    fullMatch: 'Partido completo',
    tiebreakOnly: 'Solo tie-break',
    bestOf: 'Al mejor de',
    singleSet: 'Set único',
    bestOf3: 'Al mejor de 3',
    bestOf5: 'Al mejor de 5',
    atForty: 'En 40-40',
    goldenPoint: 'Punto de oro',
    advantage: 'Ventaja',
    firstServe: 'Saque inicial',
    team1: 'Equipo 1',
    team2: 'Equipo 2',
    tiebreakNote: 'El tie-break se juega a 7 puntos, con dos de diferencia.',
    keepScreenOn: 'Mantener la pantalla encendida',
    wakeUnsupported: 'Este navegador no permite mantener la pantalla encendida.',
    settingsLocked:
      'Los ajustes se bloquean cuando empieza el partido. Usá Nuevo partido para cambiar el formato.',
    share: 'Compartir',
    includeNames: 'Incluir los nombres de los equipos en el enlace',
    namesWarning:
      'Los nombres no están cifrados. Viajan en la URL y pueden aparecer en el historial del navegador o en las vistas previas de los chats.',
    snapshot:
      'El enlace es una foto del puntaje en este momento. Copiá uno nuevo después del próximo punto.',
    copyMatchLink: 'Copiar enlace del partido',
    sharedLoaded: 'Partido compartido cargado. Podés seguir anotando o empezar uno nuevo.',
    invalidLink: 'No se pudo leer ese enlace. Usamos el partido guardado o uno nuevo.',
    bestOfLabel: (number) => (number === 1 ? 'Set único' : `Al mejor de ${number}`),
    tiebreakTo7: 'Tie-break a 7',
    toServe: (name) => `Saca ${name}`,
    wins: (name) => `${name} gana`,
    addPointFor: (name) => `Sumar un punto a ${name}`,
    versus: 'contra',
    inTiebreak: 'en el tie-break',
    inCurrentGame: 'en el juego actual',
  },
};
