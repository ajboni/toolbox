import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export const TUNER_COPY = {
  en: {
    metaTitle: 'Instrument Tuner · Guitar, Bass, Ukulele, Violin and Cello',
    metaDescription:
      'Tune a guitar, bass, ukulele, violin or cello with a chromatic needle and string targets. Everything runs in your browser and nothing is recorded.',
    crumb: 'Tuner',
    heading: 'Instrument tuner',
    intro:
      'Pick an instrument or use chromatic mode, play a note and watch the needle. The A4 reference can be adjusted. The microphone is only used while the tuner is running and nothing is recorded.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'The tuner analyses the microphone signal with the Web Audio API and detects the fundamental frequency. It compares it with the target note and shows the difference in cents; the green zone means you are in tune.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Afinador de instrumentos · Guitarra, bajo, ukelele, violín y chelo',
    metaDescription:
      'Afiná una guitarra, bajo, ukelele, violín o violonchelo con una aguja cromática y objetivos de cuerda. Todo corre en tu navegador y no se graba nada.',
    crumb: 'Afinador',
    heading: 'Afinador de instrumentos',
    intro:
      'Elegí un instrumento o usá el modo cromático, tocá una nota y mirá la aguja. La referencia A4 se puede ajustar. El micrófono solo se usa mientras el afinador está encendido y no se graba nada.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'El afinador analiza la señal del micrófono con la Web Audio API y detecta la frecuencia fundamental. La compara con la nota objetivo y muestra la diferencia en cents; la zona verde indica que estás afinado.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export interface TunerWidgetCopy {
  detectedNote: string;
  playNote: string;
  startListening: string;
  stopListening: string;
  idleStatus: string;
  instrument: string;
  reference: string;
  lowerRef: string;
  raiseRef: string;
  refAria: string;
  refNote: string;
  strings: string;
  tapString: string;
  copyLink: string;
  privacy: string;
  inTune: string;
  listening: string;
  target: string;
  micUnsupported: string;
  audioUnsupported: string;
  waitingPermission: string;
  permissionBlocked: string;
  engineError: string;
}

export const TUNER_WIDGET: Record<Locale, TunerWidgetCopy> = {
  en: {
    detectedNote: 'Detected note',
    playNote: 'Play a note',
    startListening: 'Start listening',
    stopListening: 'Stop',
    idleStatus: 'The microphone is only used while the tuner is running.',
    instrument: 'Instrument',
    reference: 'Reference pitch',
    lowerRef: 'Lower the reference pitch by one hertz',
    raiseRef: 'Raise the reference pitch by one hertz',
    refAria: 'A4 reference pitch in hertz',
    refNote: 'A4 tuning reference',
    strings: 'Strings',
    tapString: 'Tap a string to hear its target note.',
    copyLink: 'Copy link',
    privacy:
      'Audio is analysed locally with the Web Audio API. Nothing is recorded and nothing leaves your browser.',
    inTune: 'In tune',
    listening: 'Listening…',
    target: 'target',
    micUnsupported: 'This browser does not expose the microphone to web pages.',
    audioUnsupported: 'This browser does not support the Web Audio API.',
    waitingPermission: 'Waiting for microphone permission…',
    permissionBlocked: 'Microphone access was blocked. Allow it and try again.',
    engineError: 'The audio engine could not start on this device.',
  },
  es: {
    detectedNote: 'Nota detectada',
    playNote: 'Tocá una nota',
    startListening: 'Empezar a escuchar',
    stopListening: 'Detener',
    idleStatus: 'El micrófono solo se usa mientras el afinador está encendido.',
    instrument: 'Instrumento',
    reference: 'Altura de referencia',
    lowerRef: 'Bajar la referencia un hertz',
    raiseRef: 'Subir la referencia un hertz',
    refAria: 'Altura de referencia A4 en hertz',
    refNote: 'Referencia de afinación A4',
    strings: 'Cuerdas',
    tapString: 'Tocá una cuerda para escuchar su nota objetivo.',
    copyLink: 'Copiar enlace',
    privacy:
      'El audio se analiza localmente con la Web Audio API. No se graba nada y nada sale de tu navegador.',
    inTune: 'Afinado',
    listening: 'Escuchando…',
    target: 'objetivo',
    micUnsupported: 'Este navegador no expone el micrófono a las páginas web.',
    audioUnsupported: 'Este navegador no soporta la Web Audio API.',
    waitingPermission: 'Esperando permiso para el micrófono…',
    permissionBlocked: 'Se bloqueó el acceso al micrófono. Permitilo e intentá de nuevo.',
    engineError: 'El motor de audio no pudo iniciarse en este dispositivo.',
  },
};
