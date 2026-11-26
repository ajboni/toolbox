import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface DownloadTimeWidgetCopy {
  fileSize: string;
  sizeUnit: string;
  downloadSpeed: string;
  speedUnit: string;
  speed: string;
  time: string;
  copyLink: string;
  at: string;
  enterBoth: string;
  caption: string;
}

export const DOWNLOAD_TIME_COPY = {
  en: {
    metaTitle: 'Download Time Calculator · Size and Speed to Time',
    metaDescription:
      'Find out how long a download takes from the file size and your connection speed. Handles bits and bytes, decimal and binary units, plus a table of common speeds.',
    crumb: 'Download Time Calculator',
    heading: 'Download time calculator',
    intro:
      'Enter a file size and your connection speed to get the download time, plus a table showing the same file at common speeds. Everything runs in your browser and the values are stored in the URL.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          'The file size is converted to bits, divided by the connection speed in bits per second, and the result is formatted as days, hours, minutes and seconds. Network speeds are usually quoted in bits per second (Mbit/s) while file sizes use bytes, so the calculator converts between both. This is the theoretical time: real transfers add protocol overhead and never reach the full advertised speed.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Calculadora de tiempo de descarga · Tamaño y velocidad',
    metaDescription:
      'Calculá cuánto tarda una descarga a partir del tamaño del archivo y la velocidad de tu conexión. Maneja bits y bytes, unidades decimales y binarias, y una tabla de velocidades comunes.',
    crumb: 'Calculadora de tiempo de descarga',
    heading: 'Calculadora de tiempo de descarga',
    intro:
      'Ingresá el tamaño de un archivo y la velocidad de tu conexión para obtener el tiempo de descarga, más una tabla con el mismo archivo a velocidades comunes. Todo corre en tu navegador y los valores se guardan en la URL.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'El tamaño del archivo se convierte a bits, se divide por la velocidad de la conexión en bits por segundo y el resultado se formatea en días, horas, minutos y segundos. Las velocidades de red suelen expresarse en bits por segundo (Mbit/s), mientras que los tamaños de archivo usan bytes, así que la calculadora convierte entre ambos. Este es el tiempo teórico: las transferencias reales agregan sobrecarga de protocolo y nunca alcanzan la velocidad anunciada completa.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const DOWNLOAD_TIME_WIDGET: Record<Locale, DownloadTimeWidgetCopy> = {
  en: {
    fileSize: 'File size',
    sizeUnit: 'Size unit',
    downloadSpeed: 'Download speed',
    speedUnit: 'Speed unit',
    speed: 'Speed',
    time: 'Time',
    copyLink: 'Copy link',
    at: 'at',
    enterBoth: 'Enter a size and a speed.',
    caption: 'Download time at common speeds',
  },
  es: {
    fileSize: 'Tamaño del archivo',
    sizeUnit: 'Unidad de tamaño',
    downloadSpeed: 'Velocidad de descarga',
    speedUnit: 'Unidad de velocidad',
    speed: 'Velocidad',
    time: 'Tiempo',
    copyLink: 'Copiar enlace',
    at: 'a',
    enterBoth: 'Ingresá un tamaño y una velocidad.',
    caption: 'Tiempo de descarga a velocidades comunes',
  },
};
