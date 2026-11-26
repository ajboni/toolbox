import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface TipWidgetCopy {
  bill: string;
  tip: string;
  people: string;
  each: string;
  tipLabel: string;
  totalLabel: string;
  tipPerPerson: string;
  error: string;
  copyLink: string;
}

export const TIP_COPY = {
  en: {
    metaTitle: 'Tip Calculator · Split the Bill Fairly',
    metaDescription:
      'Add a tip percentage to any bill and split the total between any number of people. Free, instant and shareable via URL.',
    crumb: 'Tip Splitter',
    heading: 'Tip calculator and bill splitter',
    intro:
      'Enter the bill, choose a tip percentage and say how many people are paying. You get the tip, the grand total and the amount each person owes. Your inputs are saved in the URL so you can share the exact split.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'The tip is the bill multiplied by the tip percentage. The total is the bill plus the tip. To split, divide both the total and the tip by the number of people. Amounts are shown in US dollars and rounded to the cent.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Calculadora de propina · Dividir la cuenta',
    metaDescription:
      'Agregá un porcentaje de propina a cualquier cuenta y dividí el total entre cualquier cantidad de personas. Gratis, al instante y compartible por URL.',
    crumb: 'Propina y división',
    heading: 'Calculadora de propina y división de cuenta',
    intro:
      'Ingresá la cuenta, elegí un porcentaje de propina y decí cuántas personas pagan. Obtenés la propina, el total y lo que debe cada uno. Los datos se guardan en la URL para compartir la división exacta.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'La propina es la cuenta multiplicada por el porcentaje. El total es la cuenta más la propina. Para dividir, dividí el total y la propina por la cantidad de personas. Los montos se muestran en dólares estadounidenses y se redondean al centavo.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const TIP_WIDGET: Record<Locale, TipWidgetCopy> = {
  en: {
    bill: 'Bill',
    tip: 'Tip (%)',
    people: 'People',
    each: 'each',
    tipLabel: 'Tip',
    totalLabel: 'Total',
    tipPerPerson: 'Tip per person',
    error: 'Enter a bill, a tip and at least one person.',
    copyLink: 'Copy link',
  },
  es: {
    bill: 'Cuenta',
    tip: 'Propina (%)',
    people: 'Personas',
    each: 'cada uno',
    tipLabel: 'Propina',
    totalLabel: 'Total',
    tipPerPerson: 'Propina por persona',
    error: 'Ingresá una cuenta, una propina y al menos una persona.',
    copyLink: 'Copiar enlace',
  },
};
