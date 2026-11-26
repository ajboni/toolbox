import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface Base64WidgetCopy {
  direction: string;
  encode: string;
  decode: string;
  urlSafe: string;
  wrapLines: string;
  none: string;
  encodeFile: string;
  removeFile: string;
  textToEncode: string;
  base64Input: string;
  base64Output: string;
  decodedOutput: string;
  fileName: string;
  download: string;
  copyOutput: string;
  copyLink: string;
  invalid: string;
  largeFile: string;
  downloadToOpen: string;
}

export const BASE64_COPY = {
  en: {
    metaTitle: 'Base64 Encoder and Decoder',
    metaDescription:
      'Encode text or files to Base64 or decode Base64 back to plain text or a downloadable file. Handles PDFs, images and URL-safe tokens, all in your browser.',
    crumb: 'Base64',
    heading: 'Base64 encoder and decoder',
    intro:
      'Convert text or a whole file to Base64, or paste a Base64 string and get the original bytes back. Decoded PDFs, images and archives can be downloaded as a file, while plain text shows up in the box. Unicode, URL-safe tokens and optional line wrapping are supported.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'Base64 turns bytes into 64 printable characters so binary-safe data can travel through text channels. The tool detects common file types from their first bytes, so a decoded PDF or PNG keeps the right extension and opens properly after download. The URL-safe variant replaces + with - and / with _, and drops the trailing padding. Line wrapping is handy for PEM certificates and MIME attachments.',
          'Everything runs in your browser. Only the tool settings travel in the URL, never the encoded data, so large PDFs do not turn into monster links.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Codificador y decodificador Base64',
    metaDescription:
      'Codificá texto o archivos a Base64 y decodificá Base64 a texto o a un archivo descargable, con opción URL-safe. Todo en tu navegador.',
    crumb: 'Base64',
    heading: 'Codificador y decodificador Base64',
    intro:
      'Convertí texto o un archivo entero a Base64, o pegá una cadena Base64 y recuperá los bytes originales. Los PDF, imágenes y archivos comprimidos decodificados se pueden descargar como archivo, mientras que el texto plano aparece en el cuadro. Se admiten Unicode, tokens URL-safe y ajuste de líneas opcional.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Base64 convierte bytes en 64 caracteres imprimibles para que los datos binarios puedan viajar por canales de texto. La herramienta detecta los tipos de archivo comunes por sus primeros bytes, así que un PDF o PNG decodificado conserva la extensión correcta y se abre bien después de descargarlo. La variante URL-safe reemplaza + por - y / por _, y quita el relleno final. El ajuste de líneas sirve para certificados PEM y adjuntos MIME.',
          'Todo corre en tu navegador. Solo los ajustes de la herramienta viajan en la URL, nunca los datos codificados, así que un PDF grande no se convierte en un enlace monstruoso.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const BASE64_WIDGET: Record<Locale, Base64WidgetCopy> = {
  en: {
    direction: 'Direction',
    encode: 'Encode',
    decode: 'Decode',
    urlSafe: 'URL-safe',
    wrapLines: 'Wrap lines at',
    none: 'None',
    encodeFile: 'Encode a file',
    removeFile: 'Remove file and use text instead',
    textToEncode: 'Text to encode',
    base64Input: 'Base64 input',
    base64Output: 'Base64 output',
    decodedOutput: 'Decoded output',
    fileName: 'File name',
    download: 'Download',
    copyOutput: 'Copy output',
    copyLink: 'Copy link',
    invalid: 'That is not valid Base64.',
    largeFile: 'large file, this may take a moment',
    downloadToOpen: 'download to open',
  },
  es: {
    direction: 'Dirección',
    encode: 'Codificar',
    decode: 'Decodificar',
    urlSafe: 'URL-safe',
    wrapLines: 'Ajustar líneas a',
    none: 'Ninguno',
    encodeFile: 'Codificar un archivo',
    removeFile: 'Quitar archivo y usar texto',
    textToEncode: 'Texto a codificar',
    base64Input: 'Entrada Base64',
    base64Output: 'Salida Base64',
    decodedOutput: 'Salida decodificada',
    fileName: 'Nombre del archivo',
    download: 'Descargar',
    copyOutput: 'Copiar salida',
    copyLink: 'Copiar enlace',
    invalid: 'Ese Base64 no es válido.',
    largeFile: 'archivo grande, puede tardar un momento',
    downloadToOpen: 'descargá para abrir',
  },
};
