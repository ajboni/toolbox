import type { Locale } from '../../lib/i18n';
import { localizePath } from '../../lib/i18n';
import { OFFSETS } from '../offsets';
import type { LocalizedToolPageCopy, ToolPageCopy } from './types';

export interface DaysFromWidgetCopy {
  startDate: string;
  daysLabel: string;
  copyLink: string;
  detailFuture: (days: number, date: string, weeks: number, rest: number) => string;
  detailPast: (
    days: number,
    date: string,
    weeks: number,
    rest: number,
  ) => string;
  detailSame: (date: string) => string;
}

export const DAYS_FROM_COPY = {
  en: {
    metaTitle: 'Days From Today Calculator · What Date Is X Days From Now?',
    metaDescription:
      'Find the exact date a number of days from today or from any start date, including the weekday. Free, instant and shareable. No sign-up required.',
    crumb: 'Days From Today',
    heading: 'What date is X days from today?',
    intro:
      'Pick a start date (today by default) and a number of days, and see the exact date it lands on. Negative numbers count backwards. Your inputs are stored in the URL, so you can copy the link and share the exact result.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'The calculator adds the number of days you enter to the start date, counting whole calendar days. It reports the resulting date, its weekday, and how the gap breaks down into weeks and months. Use a negative number to look backwards instead of forwards.',
        ],
      },
    ],
  },
  es: {
    metaTitle: '¿Qué fecha es dentro de X días? · Calculadora',
    metaDescription:
      'Encontrá la fecha exacta dentro de una cantidad de días desde hoy o desde cualquier fecha inicial, incluido el día de la semana. Gratis, al instante y compartible. Sin registro.',
    crumb: 'Días desde hoy',
    heading: '¿Qué fecha es dentro de X días?',
    intro:
      'Elegí una fecha inicial (hoy por defecto) y una cantidad de días, y mirá la fecha exacta a la que llega. Los números negativos cuentan hacia atrás. Los datos se guardan en la URL, así que podés copiar el enlace y compartir el resultado exacto.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'La calculadora suma la cantidad de días que ingresás a la fecha inicial, contando días calendario completos. Muestra la fecha resultante, su día de la semana y cómo se descompone la diferencia en semanas y meses. Usá un número negativo para mirar hacia atrás en lugar de adelante.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const DAYS_FROM_WIDGET: Record<Locale, DaysFromWidgetCopy> = {
  en: {
    startDate: 'Start date',
    daysLabel: 'Days',
    copyLink: 'Copy link',
    detailFuture: (days, date, weeks, rest) =>
      `${days} days from ${date}, about ${weeks} weeks and ${rest} days.`,
    detailPast: (days, date, weeks, rest) =>
      `${days} days before ${date}, about ${weeks} weeks and ${rest} days.`,
    detailSame: (date) => `Same day as ${date}.`,
  },
  es: {
    startDate: 'Fecha inicial',
    daysLabel: 'Días',
    copyLink: 'Copiar enlace',
    detailFuture: (days, date, weeks, rest) =>
      `${days} días desde ${date}, unas ${weeks} semanas y ${rest} días.`,
    detailPast: (days, date, weeks, rest) =>
      `${days} días antes de ${date}, unas ${weeks} semanas y ${rest} días.`,
    detailSame: (date) => `El mismo día que ${date}.`,
  },
};

export function daysFromCopy(locale: Locale): ToolPageCopy {
  const base = DAYS_FROM_COPY[locale];
  return {
    ...base,
    chips: {
      title: locale === 'es' ? 'Respuestas rápidas' : 'Quick answers',
      intro:
        locale === 'es'
          ? 'Plazos comunes desde hoy, cada uno con su propia página.'
          : 'Common offsets from today, each with its own page.',
      items: OFFSETS.map((offset) => {
        const text = locale === 'es' && offset.es ? offset.es : offset;
        return {
          label:
            locale === 'es'
              ? `${text.label} desde hoy`
              : `${text.label} from today`,
          href: localizePath(`/dates/days-from/${offset.slug}/`, locale),
          lang: locale === 'es' && !offset.es ? 'en' : undefined,
        };
      }),
    },
    moreLinks: [
      {
        label:
          locale === 'es'
            ? '¿Querés contar hasta una fecha? Probá Días hasta →'
            : 'Counting down to a date instead? Try Days Until →',
        href: localizePath('/dates/days-until/', locale),
      },
    ],
  };
}
