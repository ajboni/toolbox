import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface AgeWidgetCopy {
  dateOfBirth: string;
  ageAtDate: string;
  yearOld: string;
  yearsOld: string;
  pickBirth: string;
  notBornYet: string;
  afterDate: string;
  copyLink: string;
  detail: (age: string, days: string, weeks: string, nextBirthday: number) => string;
}

export const AGE_COPY = {
  en: {
    metaTitle: 'Age Calculator · How Old Am I?',
    metaDescription:
      'Enter a date of birth to get your exact age in years, months and days, plus total days and a countdown to your next birthday. Free and shareable.',
    crumb: 'Age Calculator',
    heading: 'How old am I?',
    intro:
      'Pick a date of birth and a reference date (today by default) to get the exact age in years, months and days. The result is stored in the URL, so you can copy the link and share the exact calculation.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'The calculator counts full calendar years, then full months, then the remaining days between the two dates. Leap-day birthdays are clamped to the last day of February in non-leap years, so someone born on 29 February still has a birthday every year.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Calculadora de edad · ¿Cuántos años tengo?',
    metaDescription:
      'Ingresá una fecha de nacimiento para obtener tu edad exacta en años, meses y días, más el total de días y una cuenta regresiva hasta tu próximo cumpleaños. Gratis y compartible.',
    crumb: 'Calculadora de edad',
    heading: '¿Cuántos años tengo?',
    intro:
      'Elegí una fecha de nacimiento y una fecha de referencia (hoy por defecto) para obtener la edad exacta en años, meses y días. El resultado se guarda en la URL, así que podés copiar el enlace y compartir el cálculo exacto.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'La calculadora cuenta años calendario completos, después meses completos y por último los días restantes entre las dos fechas. Los cumpleaños del 29 de febrero se ajustan al último día de febrero en los años no bisiestos, así que alguien nacido un 29 de febrero igual tiene cumpleaños todos los años.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const AGE_WIDGET: Record<Locale, AgeWidgetCopy> = {
  en: {
    dateOfBirth: 'Date of birth',
    ageAtDate: 'Age at date',
    yearOld: 'year old',
    yearsOld: 'years old',
    pickBirth: 'Pick a birth date in the past.',
    notBornYet: 'not born yet',
    afterDate: 'The birth date is after the selected date.',
    copyLink: 'Copy link',
    detail: (age, days, weeks, nextBirthday) =>
      `That's ${age}, or ${days} days (${weeks} weeks). Next birthday in ${nextBirthday} days.`,
  },
  es: {
    dateOfBirth: 'Fecha de nacimiento',
    ageAtDate: 'Edad en la fecha',
    yearOld: 'año',
    yearsOld: 'años',
    pickBirth: 'Elegí una fecha de nacimiento en el pasado.',
    notBornYet: 'todavía no nació',
    afterDate: 'La fecha de nacimiento es posterior a la fecha elegida.',
    copyLink: 'Copiar enlace',
    detail: (age, days, weeks, nextBirthday) =>
      `Son ${age}, o ${days} días (${weeks} semanas). Próximo cumpleaños en ${nextBirthday} días.`,
  },
};
