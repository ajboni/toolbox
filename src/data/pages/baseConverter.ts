import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface BaseConverterWidgetCopy {
  value: string;
  fromBase: string;
  binary: string;
  octal: string;
  decimal: string;
  hexadecimal: string;
  base36: string;
  copyLink: string;
}

export const BASE_CONVERTER_COPY = {
  en: {
    metaTitle: 'Number Base Converter · Binary, Octal, Decimal, Hex',
    metaDescription:
      'Convert numbers between binary, octal, decimal and hexadecimal, or any base from 2 to 36. Handles very large values and is shareable via URL.',
    crumb: 'Base Converter',
    heading: 'Number base converter',
    intro:
      'Pick the base of your number and type it in. You get the binary, octal, decimal and hexadecimal equivalents at once. Large values are handled exactly, without floating-point rounding, and the input is stored in the URL.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          "A number in base b is a sum of digits times powers of b. The converter reads the value as a big integer, so it stays exact even beyond JavaScript's safe integer range, then rewrites it in each target base. Letters a–z stand for the digit values 10–35.",
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Conversor de bases numéricas · Binario, octal, decimal, hex',
    metaDescription:
      'Convertí números entre binario, octal, decimal y hexadecimal, o cualquier base de 2 a 36. Maneja valores muy grandes y se comparte por URL.',
    crumb: 'Conversor de bases',
    heading: 'Conversor de bases numéricas',
    intro:
      'Elegí la base de tu número y escribilo. Obtenés los equivalentes binario, octal, decimal y hexadecimal al instante. Los valores grandes se manejan con exactitud, sin redondeo de punto flotante, y la entrada se guarda en la URL.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Un número en base b es una suma de dígitos por potencias de b. El conversor lee el valor como un entero grande, así que se mantiene exacto incluso más allá del rango seguro de JavaScript, y después lo reescribe en cada base destino. Las letras a–z representan los valores de dígito 10–35.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const BASE_CONVERTER_WIDGET: Record<Locale, BaseConverterWidgetCopy> = {
  en: {
    value: 'Value',
    fromBase: 'From base',
    binary: 'Binary',
    octal: 'Octal',
    decimal: 'Decimal',
    hexadecimal: 'Hexadecimal',
    base36: 'Base 36',
    copyLink: 'Copy link',
  },
  es: {
    value: 'Valor',
    fromBase: 'Desde base',
    binary: 'Binario',
    octal: 'Octal',
    decimal: 'Decimal',
    hexadecimal: 'Hexadecimal',
    base36: 'Base 36',
    copyLink: 'Copiar enlace',
  },
};
