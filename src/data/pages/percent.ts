import type { Locale } from '../../lib/i18n';
import type { PercentMode } from '../../lib/percentView';
import type { LocalizedToolPageCopy, ToolPageCopy } from './types';

export interface PercentWidgetCopy {
  percent: string;
  value: string;
  part: string;
  whole: string;
  from: string;
  to: string;
  operation: string;
  add: string;
  subtract: string;
  solveFor: string;
  copyLink: string;
}

export const PERCENT_WIDGET: Record<Locale, PercentWidgetCopy> = {
  en: {
    percent: 'Percent (%)',
    value: 'Value',
    part: 'Part',
    whole: 'Whole',
    from: 'From',
    to: 'To',
    operation: 'Operation',
    add: 'Add (+)',
    subtract: 'Subtract (−)',
    solveFor: 'Solve for',
    copyLink: 'Copy link',
  },
  es: {
    percent: 'Porcentaje (%)',
    value: 'Valor',
    part: 'Parte',
    whole: 'Total',
    from: 'Desde',
    to: 'Hasta',
    operation: 'Operación',
    add: 'Sumar (+)',
    subtract: 'Restar (−)',
    solveFor: 'Despejar',
    copyLink: 'Copiar enlace',
  },
};

export const PERCENT_PAGES = {
  'percent-of': {
    en: {
      metaTitle: 'Percent Of Calculator · What Is X% of Y?',
      metaDescription:
        'Work out X percent of any number. Enter a percentage and a value to get the exact amount instantly. Free, fast and shareable. No sign-up.',
      crumb: 'Percent Of',
      heading: 'What is X% of Y?',
      intro:
        'Enter a percentage and a value and the result updates instantly. Your inputs are saved in the URL, so you can copy the link and share the exact numbers.',
      sections: [
        {
          title: 'How it works',
          paragraphs: [
            'To find X percent of a value, divide the percentage by 100 and multiply it by the value. For example, 20% of 25,000 is 25,000 × 0.20 = 5,000.',
          ],
        },
      ],
    },
    es: {
      metaTitle: 'Calculadora de porcentaje · ¿Cuánto es X% de Y?',
      metaDescription:
        'Calculá X por ciento de cualquier número. Ingresá un porcentaje y un valor para obtener el monto exacto al instante. Gratis, rápido y compartible. Sin registro.',
      crumb: 'Porcentaje de',
      heading: '¿Cuánto es X% de Y?',
      intro:
        'Ingresá un porcentaje y un valor y el resultado se actualiza al instante. Los datos se guardan en la URL, así que podés copiar el enlace y compartir los números exactos.',
      sections: [
        {
          title: 'Cómo funciona',
          paragraphs: [
            'Para encontrar X por ciento de un valor, dividí el porcentaje por 100 y multiplicalo por el valor. Por ejemplo, el 20% de 25.000 es 25.000 × 0,20 = 5.000.',
          ],
        },
      ],
    },
  },
  'what-percent': {
    en: {
      metaTitle: 'X Is What Percent of Y? · Percent Calculator',
      metaDescription:
        'Find out what percentage one number is of another. Enter the part and the whole to get the answer as a percentage. Free and shareable.',
      crumb: 'X Is What Percent of Y?',
      heading: 'X is what percent of Y?',
      intro:
        'Enter a part and a whole to express the part as a percentage of the whole. The values are saved in the URL so the answer can be shared as a link.',
      sections: [
        {
          title: 'How it works',
          paragraphs: [
            'Divide the part by the whole and multiply by 100. For example, 25,000 out of 10,000 is (25,000 ÷ 10,000) × 100 = 250%. Results above 100% simply mean the part is larger than the whole.',
          ],
        },
      ],
    },
    es: {
      metaTitle: '¿X es qué porcentaje de Y? · Calculadora de porcentajes',
      metaDescription:
        'Averiguá qué porcentaje es un número de otro. Ingresá la parte y el total para obtener la respuesta como porcentaje. Gratis y compartible.',
      crumb: 'X es qué porcentaje de Y',
      heading: '¿X es qué porcentaje de Y?',
      intro:
        'Ingresá una parte y un total para expresar la parte como porcentaje del total. Los valores se guardan en la URL para que la respuesta se pueda compartir como enlace.',
      sections: [
        {
          title: 'Cómo funciona',
          paragraphs: [
            'Dividí la parte por el total y multiplicá por 100. Por ejemplo, 25.000 de 10.000 es (25.000 ÷ 10.000) × 100 = 250%. Los resultados mayores a 100% simplemente significan que la parte es más grande que el total.',
          ],
        },
      ],
    },
  },
  change: {
    en: {
      metaTitle: 'Percentage Change Calculator · Increase or Decrease',
      metaDescription:
        'Measure the percentage increase or decrease between two values. Enter a starting value and an ending value to get the change instantly.',
      crumb: 'Percentage Change',
      heading: 'Percentage change',
      intro:
        'Compare two values and see the change as a percentage. A positive result is an increase, a negative result is a decrease.',
      sections: [
        {
          title: 'How it works',
          paragraphs: [
            'Subtract the starting value from the ending value, divide by the starting value, then multiply by 100. For example, going from 100 to 125 is ((125 − 100) ÷ 100) × 100 = +25%.',
          ],
        },
      ],
    },
    es: {
      metaTitle: 'Calculadora de cambio porcentual · Aumento o disminución',
      metaDescription:
        'Medí el aumento o la disminución porcentual entre dos valores. Ingresá un valor inicial y uno final para ver el cambio al instante.',
      crumb: 'Cambio porcentual',
      heading: 'Cambio porcentual',
      intro:
        'Compará dos valores y mirá el cambio como porcentaje. Un resultado positivo es un aumento y uno negativo es una disminución.',
      sections: [
        {
          title: 'Cómo funciona',
          paragraphs: [
            'Restá el valor inicial del final, dividí por el valor inicial y multiplicá por 100. Por ejemplo, pasar de 100 a 125 es ((125 − 100) ÷ 100) × 100 = +25%.',
          ],
        },
      ],
    },
  },
  'add-subtract': {
    en: {
      metaTitle: 'Add or Subtract a Percentage · Percentage Calculator',
      metaDescription:
        'Increase or decrease a value by a percentage in one step. Handy for markups, discounts, taxes and tips. Free and shareable.',
      crumb: 'Add or Subtract a Percentage',
      heading: 'Add or subtract a percentage',
      intro:
        'Increase a value by a percentage (like adding tax) or decrease it (like applying a discount) and see the new total immediately.',
      sections: [
        {
          title: 'How it works',
          paragraphs: [
            'To add a percentage, multiply the value by (1 + percentage ÷ 100). To subtract, multiply by (1 − percentage ÷ 100). For example, 1,000 plus 21% is 1,000 × 1.21 = 1,210, and 1,000 minus 15% is 1,000 × 0.85 = 850.',
          ],
        },
      ],
    },
    es: {
      metaTitle: 'Sumar o restar un porcentaje · Calculadora',
      metaDescription:
        'Aumentá o reducí un valor en un porcentaje en un solo paso. Útil para aumentos, descuentos, impuestos y propinas. Gratis y compartible.',
      crumb: 'Sumar o restar un porcentaje',
      heading: 'Sumar o restar un porcentaje',
      intro:
        'Aumentá un valor en un porcentaje (como agregar impuesto) o reducilo (como aplicar un descuento) y mirá el total nuevo al instante.',
      sections: [
        {
          title: 'Cómo funciona',
          paragraphs: [
            'Para sumar un porcentaje, multiplicá el valor por (1 + porcentaje ÷ 100). Para restar, multiplicá por (1 − porcentaje ÷ 100). Por ejemplo, 1.000 más 21% es 1.000 × 1,21 = 1.210, y 1.000 menos 15% es 1.000 × 0,85 = 850.',
          ],
        },
      ],
    },
  },
  'rule-of-three': {
    en: {
      metaTitle: 'Rule of Three Calculator · Solve Proportions (a/b = c/x)',
      metaDescription:
        'Solve the rule of three: find the missing value in a proportion a / b = c / x. Choose which value to solve for. Free and shareable.',
      crumb: 'Rule of Three',
      heading: 'Rule of three',
      intro:
        'Solve a simple proportion where A is to B as C is to X. Pick which of the four values is unknown and the rest are filled in for you.',
      sections: [
        {
          title: 'How it works',
          paragraphs: [
            'The rule of three keeps a ratio constant: A ÷ B = C ÷ X. When X is the unknown, X = (B × C) ÷ A. The same relation is rearranged to solve for A, B or C. Percentages are a special case where one side is out of 100. For that, use the "what percent" tool.',
          ],
        },
      ],
    },
    es: {
      metaTitle: 'Regla de tres · Resolver proporciones (a/b = c/x)',
      metaDescription:
        'Resolvé la regla de tres: encontrá el valor faltante en una proporción a / b = c / x. Elegí qué valor despejar. Gratis y compartible.',
      crumb: 'Regla de tres',
      heading: 'Regla de tres',
      intro:
        'Resolvé una proporción simple donde A es a B como C es a X. Elegí cuál de los cuatro valores es la incógnita y el resto se completa solo.',
      sections: [
        {
          title: 'Cómo funciona',
          paragraphs: [
            'La regla de tres mantiene una razón constante: A ÷ B = C ÷ X. Cuando X es la incógnita, X = (B × C) ÷ A. La misma relación se reordena para despejar A, B o C. Los porcentajes son un caso especial donde un lado es sobre 100; para eso, usá la herramienta "qué porcentaje".',
          ],
        },
      ],
    },
  },
} satisfies Record<PercentMode, LocalizedToolPageCopy>;

export function percentCopy(mode: PercentMode, locale: Locale): ToolPageCopy {
  return PERCENT_PAGES[mode][locale];
}
