import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface DurationWidgetCopy {
  from: string;
  to: string;
  invalid: string;
  backwards: string;
  copyLink: string;
  detail: (prefix: string, days: string, weeks: string, hours: string) => string;
}

export const DURATION_COPY = {
  en: {
    metaTitle: 'Date Duration Calculator · Time Between Two Dates',
    metaDescription:
      'Find the exact time between two dates in years, months, days, weeks and hours. Works backwards, free and shareable.',
    crumb: 'Date Duration',
    heading: 'Time between two dates',
    intro:
      'Pick a start and end date to see the exact gap in years, months and days, plus the same span as total days, weeks and hours. The inputs live in the URL, so the calculation is easy to share.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'The result counts full calendar years, then full months, then leftover days. Swap the two dates and the range is treated as backwards, but the totals stay positive. All calculations use whole days, ignoring the time of day.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Calculadora de duración · Tiempo entre dos fechas',
    metaDescription:
      'Calculá el tiempo exacto entre dos fechas en años, meses, días, semanas y horas. Funciona hacia atrás, es gratis y compartible.',
    crumb: 'Duración',
    heading: 'Tiempo entre dos fechas',
    intro:
      'Elegí una fecha inicial y una final para ver la diferencia exacta en años, meses y días, más el mismo lapso en días, semanas y horas totales. Los datos viven en la URL, así que el cálculo es fácil de compartir.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'El resultado cuenta años calendario completos, después meses completos y por último los días sobrantes. Si cambiás las fechas de orden, el rango se trata como hacia atrás, pero los totales siguen siendo positivos. Todos los cálculos usan días completos e ignoran la hora del día.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const DURATION_WIDGET: Record<Locale, DurationWidgetCopy> = {
  en: {
    from: 'From',
    to: 'To',
    invalid: 'Pick two valid dates.',
    backwards: 'Backwards: ',
    copyLink: 'Copy link',
    detail: (prefix, days, weeks, hours) =>
      `${prefix}${days} days, ${weeks} weeks or ${hours} hours in total.`,
  },
  es: {
    from: 'Desde',
    to: 'Hasta',
    invalid: 'Elegí dos fechas válidas.',
    backwards: 'Hacia atrás: ',
    copyLink: 'Copiar enlace',
    detail: (prefix, days, weeks, hours) =>
      `${prefix}${days} días, ${weeks} semanas o ${hours} horas en total.`,
  },
};
