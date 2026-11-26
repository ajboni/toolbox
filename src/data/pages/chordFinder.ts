import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export const CHORD_FINDER_COPY = {
  en: {
    metaTitle: 'Scale & Chord Finder · Diatonic Chords in Any Key',
    metaDescription:
      'Choose a root note and a scale to see all seven diatonic chords, their roman numerals and notes. Supports major, minor, the modes and more. Free, fast and shareable.',
    crumb: 'Scale & Chord Finder',
    heading: 'Scale & Chord Finder',
    intro:
      'Pick a root and a scale and the seven diatonic chords update instantly, with roman numerals, chord symbols and notes. Toggle seventh chords for the richer voicings. Your selection is saved in the URL, so you can copy the link and share the exact key.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'A scale has seven notes, and a chord is built on each of them by stacking every other note (a third and a fifth above the root). The quality of each chord (major, minor, diminished or augmented) comes from the intervals inside the scale, and the roman numeral shows its position (I to VII).',
          'Note spellings follow the key signature: F♯ major writes E♯, D♭ major writes G♭, and so on.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Buscador de escalas y acordes · Acordes diatónicos en cualquier tonalidad',
    metaDescription:
      'Elegí una nota raíz y una escala para ver los siete acordes diatónicos, sus números romanos y sus notas. Incluye mayor, menor, los modos y más. Gratis, rápido y compartible.',
    crumb: 'Escalas y acordes',
    heading: 'Buscador de escalas y acordes',
    intro:
      'Elegí una raíz y una escala y los siete acordes diatónicos se actualizan al instante, con números romanos, símbolos de acorde y notas. Activá los acordes de séptima para voicings más ricos. La selección se guarda en la URL, así que podés copiar el enlace y compartir la tonalidad exacta.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Una escala tiene siete notas, y sobre cada una se arma un acorde apilando las notas de por medio (una tercera y una quinta arriba de la raíz). La calidad de cada acorde (mayor, menor, disminuido o aumentado) sale de los intervalos de la escala, y el número romano muestra su posición (I a VII).',
          'La escritura de las notas sigue la armadura: Fa♯ mayor escribe Mi♯, Re♭ mayor escribe Sol♭, y así.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const CHORD_FINDER_WIDGET: Record<Locale, {
  root: string;
  scale: string;
  seventh: string;
  play: string;
  stop: string;
  copyLink: string;
  playNote: (note: string) => string;
  playChord: (chord: string) => string;
}> = {
  en: {
    root: 'Root',
    scale: 'Scale',
    seventh: 'Show seventh chords',
    play: 'Play scale',
    stop: 'Stop',
    copyLink: 'Copy link',
    playNote: (note) => `Play note ${note}`,
    playChord: (chord) => `Play chord ${chord}`,
  },
  es: {
    root: 'Raíz',
    scale: 'Escala',
    seventh: 'Mostrar acordes de séptima',
    play: 'Reproducir escala',
    stop: 'Detener',
    copyLink: 'Copiar enlace',
    playNote: (note) => `Reproducir nota ${note}`,
    playChord: (chord) => `Reproducir acorde ${chord}`,
  },
};
