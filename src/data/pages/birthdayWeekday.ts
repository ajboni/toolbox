import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface BirthdayWidgetCopy {
  dateOfBirth: string;
  year: string;
  age: string;
  date: string;
  weekday: string;
  invalid: string;
  copyLink: string;
}

export const BIRTHDAY_COPY = {
  en: {
    metaTitle: 'Birthday Weekday · What Day Is Your Birthday?',
    metaDescription:
      'Enter your date of birth to see which day of the week every birthday falls on, past and future, plus how often each weekday comes up. Free and shareable.',
    crumb: 'Birthday Weekday',
    heading: 'What day of the week is your birthday?',
    intro:
      'Pick your date of birth and the tool lists the weekday for every birthday, from the year you were born up to your hundredth, then tallies how often each day comes up. Your date is stored in the URL, so you can copy the link and share the full list.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'Each birthday is built from the month and day of your birth date and the calendar year, and the weekday comes straight from the Gregorian calendar. The table starts at your birth year and runs for one hundred birthdays, with the current year and the next one highlighted.',
          'If you were born on 29 February, the tool treats the birthday as 28 February in non-leap years, so every year still counts. Because a year is 365 or 366 days, the weekday shifts by one or two days each year, which is why the tally is rarely even across all seven days.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Día de la semana de tu cumpleaños · ¿Qué día caes?',
    metaDescription:
      'Ingresá tu fecha de nacimiento para ver en qué día de la semana cae cada cumpleaños, pasado y futuro, y cuántas veces se repite cada día. Gratis y compartible.',
    crumb: 'Día de la semana del cumpleaños',
    heading: '¿Qué día de la semana cae tu cumpleaños?',
    intro:
      'Elegí tu fecha de nacimiento y la herramienta lista el día de la semana de cada cumpleaños, desde el año en que naciste hasta el ciento, y después cuenta cuántas veces aparece cada día. La fecha se guarda en la URL, así que podés copiar el enlace y compartir la lista completa.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Cada cumpleaños se arma con el mes y el día de tu nacimiento y el año calendario, y el día de la semana sale directo del calendario gregoriano. La tabla empieza en tu año de nacimiento y recorre cien cumpleaños, con el año actual y el siguiente resaltados.',
          'Si naciste un 29 de febrero, la herramienta trata el cumpleaños como el 28 de febrero en los años no bisiestos, así que todos los años cuentan. Como un año tiene 365 o 366 días, el día de la semana se corre uno o dos días cada año, y por eso el conteo rara vez queda parejo entre los siete días.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const BIRTHDAY_WIDGET: Record<Locale, BirthdayWidgetCopy> = {
  en: {
    dateOfBirth: 'Date of birth',
    year: 'Year',
    age: 'Age',
    date: 'Date',
    weekday: 'Day of week',
    invalid: 'Pick a valid date of birth.',
    copyLink: 'Copy link',
  },
  es: {
    dateOfBirth: 'Fecha de nacimiento',
    year: 'Año',
    age: 'Edad',
    date: 'Fecha',
    weekday: 'Día de la semana',
    invalid: 'Elegí una fecha de nacimiento válida.',
    copyLink: 'Copiar enlace',
  },
};
