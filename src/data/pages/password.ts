import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface PasswordWidgetCopy {
  modePass: string;
  modePhrase: string;
  typeLabel: string;
  length: string;
  symbols: string;
  excludeAmbiguous: string;
  words: string;
  separator: string;
  capitalize: string;
  appendNumber: string;
  howMany: string;
  generate: string;
  copy: string;
  copyLink: string;
  strengthWeak: string;
  strengthFair: string;
  strengthStrong: string;
}

export const PASSWORD_COPY = {
  en: {
    metaTitle: 'Password & Passphrase Generator',
    metaDescription:
      'Generate strong random passwords or word-based passphrases right in your browser. Nothing is sent anywhere, and every setting is shareable via URL.',
    crumb: 'Password Generator',
    heading: 'Password & passphrase generator',
    intro:
      'Create strong random passwords or memorable word-based passphrases. Everything is generated locally with the Web Crypto API, so your secrets never leave your device and nothing is logged.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'Passwords are built from the character sets you enable, guaranteeing at least one character from each. The strength meter estimates how many bits of entropy the result has, computed as the length times the base-2 logarithm of the alphabet size. Passphrases follow the Diceware approach: each word is drawn from the 2048-word BIP-39 list, about 11 bits per word, so longer phrases are exponentially harder to guess. The optional digit is fused onto a random word, for example harbor-cactus-7window-jacket, which adds a few more bits without lengthening the phrase by a whole token.',
          'The BIP-39 words are common and 3 to 8 letters long, each with a unique four-letter prefix, which makes the phrases easier to spell and remember. Randomness comes from the browser cryptographic generator with rejection sampling to avoid modulo bias. The settings are encoded in the URL so you can share a recipe, but the generated password itself is never included.',
        ],
      },
    ],
    link: {
      lead: 'Want a hash of a string instead? Try the',
      label: 'Hash Generator',
      href: '/text/hash/',
    },
  },
  es: {
    metaTitle: 'Generador de contraseñas y frases de contraseña',
    metaDescription:
      'Generá contraseñas fuertes al azar o frases con palabras directamente en tu navegador. Nada se envía a ningún lado y cada ajuste se comparte por URL.',
    crumb: 'Generador de contraseñas',
    heading: 'Generador de contraseñas y frases',
    intro:
      'Creá contraseñas fuertes al azar o frases con palabras fáciles de recordar. Todo se genera localmente con la Web Crypto API, así que tus secretos nunca salen de tu dispositivo y nada queda registrado.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Las contraseñas se arman con los conjuntos de caracteres que actives, garantizando al menos uno de cada uno. El medidor de fuerza estima cuántos bits de entropía tiene el resultado, calculados como el largo por el logaritmo en base 2 del tamaño del alfabeto. Las frases siguen el enfoque Diceware: cada palabra sale de la lista BIP-39 de 2048 palabras, unos 11 bits por palabra, así que las frases más largas son exponencialmente más difíciles de adivinar. El dígito opcional se pega a una palabra al azar, por ejemplo harbor-cactus-7window-jacket, lo que suma unos bits más sin alargar la frase con un token entero.',
          'Las palabras BIP-39 son comunes y tienen entre 3 y 8 letras, cada una con un prefijo único de cuatro letras, lo que hace que las frases sean más fáciles de escribir y recordar. La aleatoriedad viene del generador criptográfico del navegador con muestreo por rechazo para evitar sesgos de módulo. Los ajustes se codifican en la URL para que puedas compartir una receta, pero la contraseña generada nunca se incluye.',
        ],
      },
    ],
    link: {
      lead: '¿Querés un hash de un texto? Probá con el',
      label: 'Generador de hash',
      href: '/text/hash/',
      lang: 'en',
    },
  },
} satisfies LocalizedToolPageCopy;

export const PASSWORD_WIDGET: Record<Locale, PasswordWidgetCopy> = {
  en: {
    modePass: 'Password',
    modePhrase: 'Passphrase',
    typeLabel: 'Password type',
    length: 'Length',
    symbols: 'Symbols',
    excludeAmbiguous: 'Exclude ambiguous characters (il1IoO0)',
    words: 'Words',
    separator: 'Separator',
    capitalize: 'Capitalize words',
    appendNumber: 'Append a digit to a random word',
    howMany: 'How many',
    generate: 'Generate',
    copy: 'Copy',
    copyLink: 'Copy link',
    strengthWeak: 'Weak',
    strengthFair: 'Fair',
    strengthStrong: 'Strong',
  },
  es: {
    modePass: 'Contraseña',
    modePhrase: 'Frase de contraseña',
    typeLabel: 'Tipo de contraseña',
    length: 'Largo',
    symbols: 'Símbolos',
    excludeAmbiguous: 'Excluir caracteres ambiguos (il1IoO0)',
    words: 'Palabras',
    separator: 'Separador',
    capitalize: 'Capitalizar palabras',
    appendNumber: 'Agregar un dígito a una palabra al azar',
    howMany: 'Cuántas',
    generate: 'Generar',
    copy: 'Copiar',
    copyLink: 'Copiar enlace',
    strengthWeak: 'Débil',
    strengthFair: 'Aceptable',
    strengthStrong: 'Fuerte',
  },
};
