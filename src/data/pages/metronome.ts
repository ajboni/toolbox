import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export const METRONOME_COPY = {
  en: {
    metaTitle: 'Online Metronome · Tap Tempo, Time Signatures and Subdivisions',
    metaDescription:
      'A free browser metronome with tap tempo, adjustable time signatures, accents, subdivisions and volume. No sign-up and no audio uploads.',
    crumb: 'Metronome',
    heading: 'Online Metronome',
    intro:
      'Set a tempo, choose a time signature and press start. Tap the tempo if you do not know the BPM. Everything runs in your browser, and the setup is saved in the URL so you can share it.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'The metronome schedules clicks a fraction of a second ahead using the Web Audio API. A timer wakes up every 25 milliseconds and queues any clicks that fall inside the next 100 milliseconds, so the pulse stays steady even when the page is busy. Plain JavaScript timers are not used for the clicks themselves because they drift over time.',
          'BPM applies to the beat unit in the lower part of the time signature. In 4/4 that is a quarter note, so 100 BPM means 100 quarter notes per minute. In 6/8 it is an eighth note, so 100 BPM means 100 eighth notes per minute and the bar has six of them.',
          'Subdivisions add extra clicks between beats: eighths double the clicks, triplets fit three evenly spaced clicks into each beat and sixteenths fit four. The first beat of the bar is accented unless you turn that option off.',
        ],
      },
      {
        title: 'Tap tempo',
        paragraphs: [
          'Press the tap button four times in the rhythm you want and the metronome averages the gaps for you. A pause longer than four seconds starts a new measurement, so a missed tap does not throw off the tempo. Tapping works while the metronome is running, which makes it easy to match a recording or a band.',
        ],
      },
      {
        title: 'Tips',
        paragraphs: [],
        bullets: [
          { lead: 'Space bar', text: 'starts or stops without reaching for the mouse.' },
          { lead: 'Subdivisions', text: 'help you practise fast passages at a slow tempo.' },
          { lead: 'Browsers', text: 'require a click before playing audio, so the metronome cannot start on its own.' },
          { lead: 'Background tabs', text: 'may be throttled by the browser; keep the tab visible while practising.' },
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Metrónomo online · Tap tempo, compases y subdivisiones',
    metaDescription:
      'Un metrónomo gratis en tu navegador con tap tempo, compases ajustables, acentos, subdivisiones y volumen. Sin registro y sin subir audio.',
    crumb: 'Metrónomo',
    heading: 'Metrónomo online',
    intro:
      'Elegí un tempo, un compás y presioná empezar. Si no sabés el BPM, usá el tap tempo. Todo corre en tu navegador y la configuración se guarda en la URL para compartirla.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'El metrónomo programa los clics una fracción de segundo antes con la Web Audio API. Un temporizador despierta cada 25 milisegundos y encola los clics que caen en los próximos 100 milisegundos, así el pulso se mantiene estable aunque la página esté ocupada. Los temporizadores comunes de JavaScript no se usan para los clics porque se desfasan con el tiempo.',
          'El BPM se aplica a la unidad de pulso de la parte inferior del compás. En 4/4 es una negra, así que 100 BPM son 100 negras por minuto. En 6/8 es una corchea, así que 100 BPM son 100 corcheas por minuto y el compás tiene seis.',
          'Las subdivisiones agregan clics entre pulsos: las corcheas duplican los clics, los tresillos meten tres clics parejos por pulso y las semicorcheas meten cuatro. El primer pulso del compás se acentúa salvo que apagues esa opción.',
        ],
      },
      {
        title: 'Tap tempo',
        paragraphs: [
          'Tocá el botón de tap cuatro veces con el ritmo que querés y el metrónomo promedia los intervalos. Una pausa de más de cuatro segundos empieza una medición nueva, así que un tap perdido no arruina el tempo. El tap funciona mientras el metrónomo está andando, lo que facilita seguir una grabación o una banda.',
        ],
      },
      {
        title: 'Consejos',
        paragraphs: [],
        bullets: [
          { lead: 'Barra espaciadora', text: 'inicia o detiene sin buscar el mouse.' },
          { lead: 'Subdivisiones', text: 'sirven para practicar pasajes rápidos a tempo lento.' },
          { lead: 'Navegadores', text: 'piden un clic antes de reproducir audio, así que el metrónomo no puede arrancar solo.' },
          { lead: 'Pestañas de fondo', text: 'pueden frenarse; mantené la pestaña visible mientras practicás.' },
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const METRONOME_WIDGET: Record<Locale, {
  bpm: string;
  tempo: string;
  decrease: string;
  increase: string;
  tap: string;
  tapHint: string;
  spaceHint: string;
  ready: string;
  start: string;
  stop: string;
  audioUnavailable: string;
  timeSignature: string;
  beatsPerBar: string;
  beatUnit: string;
  subdivision: string;
  accent: string;
  volume: string;
  copyLink: string;
}> = {
  en: {
    bpm: 'BPM',
    tempo: 'Tempo',
    decrease: 'Decrease tempo by one beat per minute',
    increase: 'Increase tempo by one beat per minute',
    tap: 'Tap tempo',
    tapHint: 'Tap four times to set the tempo.',
    spaceHint: 'Press the space bar to start or stop.',
    ready: 'Ready',
    start: 'Start',
    stop: 'Stop',
    audioUnavailable: 'Audio unavailable',
    timeSignature: 'Time signature',
    beatsPerBar: 'Beats per bar',
    beatUnit: 'Beat unit',
    subdivision: 'Subdivision',
    accent: 'Accent the first beat',
    volume: 'Volume',
    copyLink: 'Copy link',
  },
  es: {
    bpm: 'BPM',
    tempo: 'Tempo',
    decrease: 'Bajar el tempo un pulso por minuto',
    increase: 'Subir el tempo un pulso por minuto',
    tap: 'Tap tempo',
    tapHint: 'Tocá cuatro veces para fijar el tempo.',
    spaceHint: 'Apretá la barra espaciadora para iniciar o detener.',
    ready: 'Listo',
    start: 'Empezar',
    stop: 'Detener',
    audioUnavailable: 'Audio no disponible',
    timeSignature: 'Compás',
    beatsPerBar: 'Pulsos por compás',
    beatUnit: 'Unidad de pulso',
    subdivision: 'Subdivisión',
    accent: 'Acentuar el primer pulso',
    volume: 'Volumen',
    copyLink: 'Copiar enlace',
  },
};
