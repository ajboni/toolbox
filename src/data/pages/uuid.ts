import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface UuidWidgetCopy {
  howMany: string;
  uppercase: string;
  generate: string;
  copyAll: string;
  copyLink: string;
}

export const UUID_COPY = {
  en: {
    metaTitle: 'UUID Generator · Version 4 (Random)',
    metaDescription:
      'Generate one or many random version 4 UUIDs in your browser. No sign-up, nothing is sent anywhere, and the settings are shareable via URL.',
    crumb: 'UUID Generator',
    heading: 'UUID generator',
    intro:
      "Create random version 4 UUIDs: pick how many and whether to upper-case them. Generation happens entirely in your browser using the crypto API, so the values are cryptographically random and never leave your device.",
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'A version 4 UUID is 128 random bits arranged as 32 hexadecimal digits in five groups. The version and variant bits are fixed, leaving 122 random bits, which makes collisions practically impossible.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Generador de UUID · Versión 4 (aleatoria)',
    metaDescription:
      'Generá uno o varios UUID versión 4 aleatorios en tu navegador. Sin registro, nada se envía a ningún lado y los ajustes se comparten por URL.',
    crumb: 'Generador de UUID',
    heading: 'Generador de UUID',
    intro:
      'Creá UUID versión 4 aleatorios: elegí cuántos y si van en mayúsculas. La generación ocurre entera en tu navegador con crypto, así que los valores son criptográficamente aleatorios y nunca salen de tu dispositivo.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Un UUID versión 4 son 128 bits aleatorios acomodados como 32 dígitos hexadecimales en cinco grupos. Los bits de versión y variante son fijos, así que quedan 122 bits aleatorios, lo que hace que las colisiones sean prácticamente imposibles.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const UUID_WIDGET: Record<Locale, UuidWidgetCopy> = {
  en: {
    howMany: 'How many',
    uppercase: 'Uppercase',
    generate: 'Generate',
    copyAll: 'Copy all',
    copyLink: 'Copy link',
  },
  es: {
    howMany: 'Cuántos',
    uppercase: 'Mayúsculas',
    generate: 'Generar',
    copyAll: 'Copiar todo',
    copyLink: 'Copiar enlace',
  },
};
