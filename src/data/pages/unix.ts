import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface UnixWidgetCopy {
  unixTimestamp: string;
  dateTimeLocal: string;
  localTime: string;
  seconds: string;
  milliseconds: string;
  invalid: string;
  outOfRange: string;
  copyLink: string;
}

export const UNIX_COPY = {
  en: {
    metaTitle: 'Unix Timestamp Converter · Epoch to Date and Back',
    metaDescription:
      'Convert Unix epoch timestamps (seconds or milliseconds) to readable dates in local and UTC time, and turn any date back into a timestamp.',
    crumb: 'Unix Timestamp',
    heading: 'Unix timestamp converter',
    intro:
      'Paste a Unix timestamp to see the matching date and time, or edit the date to get its timestamp back. Ten-digit values are read as seconds and thirteen-digit values as milliseconds. Everything stays in the URL for easy sharing.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'Unix time counts the seconds since 1 January 1970 UTC, ignoring leap seconds. A value of 0 is that epoch, 1,000,000,000 is 9 September 2001 and so on. JavaScript itself counts milliseconds, hence the ×1000 difference the converter applies to shorter values automatically.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Conversor de timestamp Unix · De época a fecha y viceversa',
    metaDescription:
      'Convertí timestamps Unix (segundos o milisegundos) a fechas legibles en hora local y UTC, y convertí cualquier fecha de vuelta a timestamp.',
    crumb: 'Timestamp Unix',
    heading: 'Conversor de timestamp Unix',
    intro:
      'Pegá un timestamp Unix para ver la fecha y hora correspondientes, o editá la fecha para recuperar su timestamp. Los valores de diez dígitos se leen como segundos y los de trece como milisegundos. Todo queda en la URL para compartir fácilmente.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Unix time cuenta los segundos desde el 1 de enero de 1970 UTC, sin contar los segundos intercalares. Un valor de 0 es esa época, 1.000.000.000 es el 9 de septiembre de 2001 y así. JavaScript cuenta milisegundos, de ahí la diferencia de ×1000 que el conversor aplica automáticamente a los valores más cortos.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const UNIX_WIDGET: Record<Locale, UnixWidgetCopy> = {
  en: {
    unixTimestamp: 'Unix timestamp',
    dateTimeLocal: 'Date & time (local)',
    localTime: 'Local time',
    seconds: 'Seconds',
    milliseconds: 'Milliseconds',
    invalid: 'Enter a numeric Unix timestamp.',
    outOfRange: 'That timestamp is out of range.',
    copyLink: 'Copy link',
  },
  es: {
    unixTimestamp: 'Timestamp Unix',
    dateTimeLocal: 'Fecha y hora (local)',
    localTime: 'Hora local',
    seconds: 'Segundos',
    milliseconds: 'Milisegundos',
    invalid: 'Ingresá un timestamp Unix numérico.',
    outOfRange: 'Ese timestamp está fuera de rango.',
    copyLink: 'Copiar enlace',
  },
};
