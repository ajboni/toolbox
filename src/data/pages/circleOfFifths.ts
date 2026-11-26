import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export const CIRCLE_COPY_PAGE = {
  en: {
    metaTitle: 'Circle of Fifths · Interactive Chord Wheel',
    metaDescription:
      'An interactive circle of fifths chord wheel. Rotate to any key to highlight its I–IV–V, ii–iii–vi and vii° chords, and see the key signature and diatonic chords. Free, fast and shareable.',
    crumb: 'Circle of Fifths',
    heading: 'Circle of Fifths',
    intro:
      'Each step clockwise moves up a perfect fifth. The wheel has four rings: diminished (vii°), minor (ii/iii/vi), major (I/IV/V) and key signature, and the pointer marks the selected key. Click any cell to hear its chord; the family of the selected key lights up around the wheel, and the selection is saved in the URL so you can share it.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'Moving a fifth up adds one sharp (or removes one flat); moving a fifth down does the opposite. That is why neighbouring keys always differ by a single accidental, which makes them the easiest keys to modulate between. It is also why the three chords of a key that are not its tonic (IV and V in the major ring, and ii, iii and vi in the minor ring) always sit in the two sectors next to it.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Círculo de quintas · Rueda de acordes interactiva',
    metaDescription:
      'Una rueda de acordes interactiva del círculo de quintas. Giralá a cualquier tonalidad para resaltar sus acordes I–IV–V, ii–iii–vi y vii°, y ver la armadura y los acordes diatónicos. Gratis, rápido y compartible.',
    crumb: 'Círculo de quintas',
    heading: 'Círculo de quintas',
    intro:
      'Cada paso en sentido horario sube una quinta justa. La rueda tiene cuatro anillos: disminuido (vii°), menor (ii/iii/vi), mayor (I/IV/V) y armadura, y el puntero marca la tonalidad elegida. Tocá cualquier celda para escuchar su acorde; la familia de la tonalidad elegida se ilumina alrededor de la rueda, y la selección se guarda en la URL para compartirla.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Subir una quinta agrega un sostenido (o quita un bemol); bajar una quinta hace lo contrario. Por eso las tonalidades vecinas siempre difieren en una sola alteración, lo que las vuelve las más fáciles para modular. También por eso los tres acordes de una tonalidad que no son su tónica (IV y V en el anillo mayor, y ii, iii y vi en el menor) siempre quedan en los dos sectores de al lado.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const CIRCLE_COPY: Record<Locale, {
  wheelAria: string;
  minor: string;
  chordAria: (major: string, minor: string, diminished: string) => string;
}> = {
  en: {
    wheelAria: 'Circle of fifths chord wheel',
    minor: 'minor',
    chordAria: (major, minor, diminished) =>
      `${major} major, ${minor} minor, ${diminished} diminished`,
  },
  es: {
    wheelAria: 'Rueda de acordes del círculo de quintas',
    minor: 'menor',
    chordAria: (major, minor, diminished) =>
      `${major} mayor, ${minor} menor, ${diminished} disminuido`,
  },
};
