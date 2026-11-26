import type { Locale } from '../../lib/i18n';
import { localizePath } from '../../lib/i18n';
import { OCCASIONS } from '../occasions';
import type { LocalizedToolPageCopy, ToolPageCopy } from './types';

export interface DaysUntilWidgetCopy {
  pickDate: string;
  day: string;
  days: string;
  daysAgo: string;
  copyLink: string;
  detailFuture: (weeks: number, rest: number, months: number, date: string) => string;
  detailToday: (date: string) => string;
  detailPast: (date: string) => string;
}

export const DAYS_UNTIL_COPY = {
  en: {
    metaTitle: 'Days Until Calculator · Count Down to Any Date',
    metaDescription:
      'Pick any date and instantly see how many days, weeks and months are left until it. Free, fast and shareable. No sign-up required.',
    crumb: 'Days Until',
    heading: 'How many days until…?',
    intro:
      'Choose a date below and the counter updates instantly. Your selection is saved in the URL, so you can copy the link and share the exact countdown.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'The countdown compares today\'s date with your chosen date at local midnight, then reports the difference in whole days. Weeks, remainder days and an approximate month figure are shown as well. Past dates are reported as "days ago" instead of a negative number.',
        ],
      },
    ],
  },
  es: {
    metaTitle: '¿Cuántos días faltan? · Cuenta regresiva para cualquier fecha',
    metaDescription:
      'Elegí una fecha y mirá al instante cuántos días, semanas y meses faltan. Gratis, rápido y compartible. Sin registro.',
    crumb: 'Días hasta',
    heading: '¿Cuántos días faltan…?',
    intro:
      'Elegí una fecha abajo y el contador se actualiza al instante. La selección se guarda en la URL, así que podés copiar el enlace y compartir la cuenta regresiva exacta.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'El contador compara la fecha de hoy con la fecha elegida a la medianoche local y después informa la diferencia en días completos. También se muestran las semanas, los días sobrantes y una cifra aproximada de meses. Las fechas pasadas se informan como "días atrás" en lugar de un número negativo.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const DAYS_UNTIL_WIDGET: Record<Locale, DaysUntilWidgetCopy> = {
  en: {
    pickDate: 'Pick a date',
    day: 'day',
    days: 'days',
    daysAgo: 'days ago',
    copyLink: 'Copy link',
    detailFuture: (weeks, rest, months, date) => {
      if (months === 0) {
        return `That's about ${weeks} weeks and ${rest} days, or less than a month. Target: ${date}.`;
      }
      const monthText = `${months} ${months === 1 ? 'month' : 'months'}`;
      return `That's about ${weeks} weeks and ${rest} days, or roughly ${monthText}. Target: ${date}.`;
    },
    detailToday: (date) => `It's today: ${date}.`,
    detailPast: (date) => `That date was ${date}.`,
  },
  es: {
    pickDate: 'Elegí una fecha',
    day: 'día',
    days: 'días',
    daysAgo: 'días atrás',
    copyLink: 'Copiar enlace',
    detailFuture: (weeks, rest, months, date) => {
      if (months === 0) {
        return `Son unas ${weeks} semanas y ${rest} días, o menos de un mes. Fecha: ${date}.`;
      }
      const monthText = `${months} ${months === 1 ? 'mes' : 'meses'}`;
      return `Son unas ${weeks} semanas y ${rest} días, o aproximadamente ${monthText}. Fecha: ${date}.`;
    },
    detailToday: (date) => `Es hoy: ${date}.`,
    detailPast: (date) => `Esa fecha fue ${date}.`,
  },
};

export function daysUntilCopy(locale: Locale): ToolPageCopy {
  const base = DAYS_UNTIL_COPY[locale];
  return {
    ...base,
    chips: {
      title: locale === 'es' ? 'Cuentas regresivas populares' : 'Popular countdowns',
      items: OCCASIONS.map((occasion) => {
        const text = locale === 'es' && occasion.es ? occasion.es : occasion;
        return {
          label:
            locale === 'es'
              ? `Días hasta ${text.shortName}`
              : `Days until ${text.shortName}`,
          href: localizePath(`/dates/days-until/${occasion.slug}/`, locale),
          lang: locale === 'es' && !occasion.es ? 'en' : undefined,
        };
      }),
    },
    moreLinks: [
      {
        label:
          locale === 'es'
            ? '¿Necesitás lo contrario? Buscá la fecha dentro de X días →'
            : 'Need the opposite? Find the date X days from today →',
        href: localizePath('/dates/days-from/', locale),
      },
    ],
  };
}
