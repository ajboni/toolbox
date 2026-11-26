import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export const CASE_COPY = {
  en: {
    metaTitle: 'Case Converter · camelCase, snake_case, kebab-case',
    metaDescription:
      'Turn any text into camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE and more, all at once. Free and shareable via URL.',
    crumb: 'Case Converter',
    heading: 'Case converter',
    intro:
      'Type or paste your text and get every common naming style at once. It is handy for turning a sentence into a variable name, a slug or a constant. Your input is kept in the URL so the exact result can be shared.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'The text is split into words on spaces, punctuation and camel-case boundaries (so helloWorld becomes two words). Each style then re-joins those words with its own casing and separator.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Conversor de mayúsculas · camelCase, snake_case, kebab-case',
    metaDescription:
      'Convertí cualquier texto a camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE y más, todo a la vez. Gratis y compartible por URL.',
    crumb: 'Conversor de mayúsculas',
    heading: 'Conversor de mayúsculas y minúsculas',
    intro:
      'Escribí o pegá tu texto y obtené todos los estilos de nombres comunes a la vez. Sirve para convertir una frase en un nombre de variable, un slug o una constante. La entrada se guarda en la URL para compartir el resultado exacto.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'El texto se separa en palabras por espacios, puntuación y límites de camelCase (así helloWorld se convierte en dos palabras). Después cada estilo vuelve a unir esas palabras con su propio uso de mayúsculas y separador.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const URL_ENCODE_COPY = {
  en: {
    metaTitle: 'URL Encoder and Decoder · Percent-Encoding',
    metaDescription:
      'Percent-encode text so it is safe inside a URL, or decode an encoded string back to readable text. Free, instant and shareable.',
    crumb: 'URL Encode',
    heading: 'URL encoder and decoder',
    intro:
      'Encode text so it survives inside a URL, or decode a percent-encoded string back to something readable. Handy for query values, tracking parameters and debugging. The input is stored in the URL for sharing.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'Percent-encoding replaces each reserved or non-ASCII character with a percent sign followed by its hexadecimal byte value, so a space becomes %20 and & becomes %26. Decoding reverses the process, and also treats + as a space.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Codificador y decodificador de URL · Percent-encoding',
    metaDescription:
      'Codificá texto para que sea seguro dentro de una URL, o decodificá una cadena codificada a texto legible. Gratis, al instante y compartible.',
    crumb: 'Codificar URL',
    heading: 'Codificador y decodificador de URL',
    intro:
      'Codificá texto para que sobreviva dentro de una URL, o decodificá una cadena percent-encoded a algo legible. Útil para valores de query, parámetros de seguimiento y depuración. La entrada se guarda en la URL para compartirla.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'El percent-encoding reemplaza cada carácter reservado o no ASCII por un signo de porcentaje seguido de su valor hexadecimal, así que un espacio se convierte en %20 y & en %26. La decodificación invierte el proceso y también trata + como un espacio.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const COUNTER_COPY = {
  en: {
    metaTitle: 'Word and Character Counter',
    metaDescription:
      'Count characters (with and without spaces), words, sentences, lines and paragraphs, plus an estimated reading time. Free and private. Nothing leaves your browser.',
    crumb: 'Word Counter',
    heading: 'Word and character counter',
    intro:
      'Paste or type any text to see its length and structure: characters, words, sentences, lines and paragraphs, with a rough reading time. Everything runs in your browser, and the text is saved in the URL.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'Words are counted by splitting on whitespace, sentences by runs of text ending in a full stop, question or exclamation mark, and paragraphs by blank lines. Reading time assumes about 200 words per minute.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Contador de palabras y caracteres',
    metaDescription:
      'Contá caracteres (con y sin espacios), palabras, oraciones, líneas y párrafos, más un tiempo de lectura estimado. Gratis y privado. Nada sale de tu navegador.',
    crumb: 'Contador de palabras',
    heading: 'Contador de palabras y caracteres',
    intro:
      'Pegá o escribí cualquier texto para ver su longitud y estructura: caracteres, palabras, oraciones, líneas y párrafos, con un tiempo de lectura aproximado. Todo corre en tu navegador y el texto se guarda en la URL.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Las palabras se cuentan separando por espacios; las oraciones, por tramos que terminan en punto, signo de interrogación o exclamación; y los párrafos, por líneas en blanco. El tiempo de lectura asume unas 200 palabras por minuto.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const HASH_COPY = {
  en: {
    metaTitle: 'Hash Generator · SHA-256, SHA-512 and More',
    metaDescription:
      'Compute SHA-1, SHA-256, SHA-384 or SHA-512 digests of any text, entirely in your browser. Free, private and shareable via URL.',
    crumb: 'Hash Generator',
    heading: 'Hash generator',
    intro:
      'Compute a cryptographic hash of any text using SHA-1, SHA-256, SHA-384 or SHA-512. The digest updates as you type and is computed with the Web Crypto API, so your input never leaves the browser.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'A hash function maps any input to a fixed-length hexadecimal string. The same input always produces the same digest, but any change, even one character, produces a completely different one. SHA-256 and SHA-512 are the safe choices; SHA-1 is included only for legacy checksums.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Generador de hash · SHA-256, SHA-512 y más',
    metaDescription:
      'Calculá resúmenes SHA-1, SHA-256, SHA-384 o SHA-512 de cualquier texto, entero en tu navegador. Gratis, privado y compartible por URL.',
    crumb: 'Generador de hash',
    heading: 'Generador de hash',
    intro:
      'Calculá un hash criptográfico de cualquier texto con SHA-1, SHA-256, SHA-384 o SHA-512. El resumen se actualiza mientras escribís y se calcula con la Web Crypto API, así que tu entrada nunca sale del navegador.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Una función de hash convierte cualquier entrada en una cadena hexadecimal de longitud fija. La misma entrada siempre produce el mismo resumen, pero cualquier cambio, aunque sea un carácter, produce uno completamente distinto. SHA-256 y SHA-512 son las opciones seguras; SHA-1 se incluye solo para sumas de verificación heredadas.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const LOREM_COPY = {
  en: {
    metaTitle: 'Lorem Ipsum Generator · Placeholder Text',
    metaDescription:
      'Generate lorem ipsum placeholder text by paragraphs, sentences or words. Deterministic seeds make any result reproducible and shareable.',
    crumb: 'Lorem Ipsum',
    heading: 'Lorem ipsum generator',
    intro:
      'Produce placeholder text for layouts and mock-ups: choose paragraphs, sentences or words. Because the output is driven by a seed, the same settings always give the same text, perfect for sharing or reruns.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'A small seeded pseudo-random generator picks words from a Latin word bank, so the result is identical every time you use the same seed. Change the seed for a fresh variation, or leave it as is and share the link.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Generador de Lorem Ipsum · Texto de relleno',
    metaDescription:
      'Generá texto de relleno lorem ipsum por párrafos, oraciones o palabras. Las semillas deterministas hacen que cualquier resultado sea reproducible y compartible.',
    crumb: 'Lorem Ipsum',
    heading: 'Generador de Lorem Ipsum',
    intro:
      'Producí texto de relleno para maquetas y prototipos: elegí párrafos, oraciones o palabras. Como la salida depende de una semilla, los mismos ajustes siempre dan el mismo texto, ideal para compartir o repetir.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Un pequeño generador pseudoaleatorio con semilla elige palabras de un banco latino, así que el resultado es idéntico cada vez que usás la misma semilla. Cambiá la semilla para una variación nueva, o dejala como está y compartí el enlace.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export interface BasicTextWidgetCopy {
  yourText?: string;
  direction?: string;
  encode?: string;
  decode?: string;
  input?: string;
  output?: string;
  copyOutput?: string;
  invalidEncoded?: string;
  algorithm?: string;
  text?: string;
  digest?: string;
  copyDigest?: string;
  units?: string;
  paragraphs?: string;
  sentences?: string;
  words?: string;
  howMany?: string;
  seed?: string;
  startWithLorem?: string;
  newSeed?: string;
  copyText?: string;
  copy?: string;
  copyLink?: string;
  counterLabels?: Record<string, string>;
}

export const BASIC_TEXT_WIDGET: Record<Locale, BasicTextWidgetCopy> = {
  en: {
    yourText: 'Your text',
    direction: 'Direction',
    encode: 'Encode',
    decode: 'Decode',
    input: 'Input',
    output: 'Output',
    copyOutput: 'Copy output',
    invalidEncoded: 'That is not a valid encoded string.',
    algorithm: 'Algorithm',
    text: 'Text',
    digest: 'Digest (hex)',
    copyDigest: 'Copy digest',
    units: 'Units',
    paragraphs: 'Paragraphs',
    sentences: 'Sentences',
    words: 'Words',
    howMany: 'How many',
    seed: 'Seed',
    startWithLorem: 'Start with "Lorem ipsum"',
    newSeed: 'New seed',
    copyText: 'Copy text',
    copy: 'Copy',
    copyLink: 'Copy link',
    counterLabels: {
      characters: 'Characters',
      charactersNoSpaces: 'No spaces',
      words: 'Words',
      sentences: 'Sentences',
      lines: 'Lines',
      paragraphs: 'Paragraphs',
      readingMinutes: 'Reading (min)',
    },
  },
  es: {
    yourText: 'Tu texto',
    direction: 'Dirección',
    encode: 'Codificar',
    decode: 'Decodificar',
    input: 'Entrada',
    output: 'Salida',
    copyOutput: 'Copiar salida',
    invalidEncoded: 'Esa no es una cadena codificada válida.',
    algorithm: 'Algoritmo',
    text: 'Texto',
    digest: 'Resumen (hex)',
    copyDigest: 'Copiar resumen',
    units: 'Unidades',
    paragraphs: 'Párrafos',
    sentences: 'Oraciones',
    words: 'Palabras',
    howMany: 'Cuántos',
    seed: 'Semilla',
    startWithLorem: 'Empezar con "Lorem ipsum"',
    newSeed: 'Nueva semilla',
    copyText: 'Copiar texto',
    copy: 'Copiar',
    copyLink: 'Copiar enlace',
    counterLabels: {
      characters: 'Caracteres',
      charactersNoSpaces: 'Sin espacios',
      words: 'Palabras',
      sentences: 'Oraciones',
      lines: 'Líneas',
      paragraphs: 'Párrafos',
      readingMinutes: 'Lectura (min)',
    },
  },
};
