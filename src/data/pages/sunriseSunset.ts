import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface SunWidgetCopy {
  city: string;
  customLocation: string;
  date: string;
  latitude: string;
  longitude: string;
  timezone: string;
  useLocation: string;
  locating: string;
  locationUnavailable: string;
  sunrise: string;
  sunset: string;
  solarNoon: string;
  dayLength: string;
  twilight: string;
  civil: string;
  nautical: string;
  astronomical: string;
  copyLink: string;
  polarDay: string;
  polarNight: string;
  invalid: string;
}

export const SUN_COPY = {
  en: {
    metaTitle: 'Sunrise & Sunset Calculator · Times for Any Location',
    metaDescription:
      'Find sunrise, sunset, solar noon, day length and civil, nautical and astronomical twilight for any city or coordinates. Free, instant and shareable.',
    crumb: 'Sunrise & Sunset',
    heading: 'Sunrise & sunset times',
    intro:
      'Pick a city or type any latitude and longitude to see when the sun rises, sets and reaches its highest point, plus the length of the day and the three twilight phases. Every value is stored in the URL, so the exact view is one copy-paste away.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          "The times come from the NOAA solar position equations, computed entirely in your browser. For a given date and coordinate pair the tool derives the solar declination and the equation of time, then finds the hour angle at which the sun crosses the horizon. Sunrise and sunset use the official 90.833° zenith (which accounts for atmospheric refraction and the sun's disc), while twilight uses 96°, 102° and 108° for the civil, nautical and astronomical phases.",
          'Results are calculated in UTC and then formatted in the time zone you choose. When you pick a preset city its zone is filled in automatically; otherwise type any IANA name such as Europe/Madrid or Australia/Sydney. At high latitudes the sun may never rise or never set, and the page says so instead of showing a time.',
        ],
      },
    ],
    moreLinks: [
      {
        label: 'Planning around a date? Count the days until it →',
        href: '/dates/days-until/',
      },
      {
        label: 'Wondering how long the shadow will be? Open the solar compass →',
        href: '/dates/shadow/',
      },
    ],
  },
  es: {
    metaTitle: 'Calculadora de salida y puesta del sol · Horarios por lugar',
    metaDescription:
      'Encontrá la salida, la puesta, el mediodía solar, la duración del día y los crepúsculos civil, náutico y astronómico para cualquier ciudad o coordenadas. Gratis, al instante y compartible.',
    crumb: 'Salida y puesta del sol',
    heading: 'Horarios de salida y puesta del sol',
    intro:
      'Elegí una ciudad o escribí cualquier latitud y longitud para ver cuándo sale el sol, cuándo se pone y cuándo alcanza su punto más alto, más la duración del día y las tres fases del crepúsculo. Cada valor se guarda en la URL, así que la vista exacta está a un copy-paste.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Los horarios salen de las ecuaciones de posición solar de la NOAA, calculadas enteras en tu navegador. Para una fecha y un par de coordenadas, la herramienta obtiene la declinación solar y la ecuación del tiempo, y después encuentra el ángulo horario en el que el sol cruza el horizonte. La salida y la puesta usan el cenit oficial de 90,833° (que contempla la refracción atmosférica y el disco solar), mientras que el crepúsculo usa 96°, 102° y 108° para las fases civil, náutica y astronómica.',
          'Los resultados se calculan en UTC y después se formatean en la zona horaria que elijas. Cuando elegís una ciudad predefinida, su zona se completa sola; si no, escribí cualquier nombre IANA como Europe/Madrid o Australia/Sydney. En latitudes altas el sol puede no salir o no ponerse nunca, y la página lo indica en lugar de mostrar un horario.',
        ],
      },
    ],
    moreLinks: [
      {
        label: '¿Estás planeando una fecha? Contá los días que faltan →',
        href: '/es/dates/days-until/',
      },
      {
        label: '¿Querés saber cuánto mide la sombra? Abrí la brújula solar →',
        href: '/dates/shadow/',
        lang: 'en',
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const SUN_WIDGET: Record<Locale, SunWidgetCopy> = {
  en: {
    city: 'City',
    customLocation: 'Custom location',
    date: 'Date',
    latitude: 'Latitude',
    longitude: 'Longitude',
    timezone: 'Time zone (IANA)',
    useLocation: 'Use my location',
    locating: 'Locating…',
    locationUnavailable: 'Location unavailable',
    sunrise: 'Sunrise',
    sunset: 'Sunset',
    solarNoon: 'Solar noon',
    dayLength: 'Day length',
    twilight: 'Twilight',
    civil: 'Civil (sun at -6°)',
    nautical: 'Nautical (sun at -12°)',
    astronomical: 'Astronomical (sun at -18°)',
    copyLink: 'Copy link',
    polarDay: 'The sun stays above the horizon all day.',
    polarNight: 'The sun stays below the horizon all day.',
    invalid: 'Enter a valid latitude, longitude and IANA time zone.',
  },
  es: {
    city: 'Ciudad',
    customLocation: 'Ubicación personalizada',
    date: 'Fecha',
    latitude: 'Latitud',
    longitude: 'Longitud',
    timezone: 'Zona horaria (IANA)',
    useLocation: 'Usar mi ubicación',
    locating: 'Ubicando…',
    locationUnavailable: 'Ubicación no disponible',
    sunrise: 'Salida',
    sunset: 'Puesta',
    solarNoon: 'Mediodía solar',
    dayLength: 'Duración del día',
    twilight: 'Crepúsculo',
    civil: 'Civil (sol a -6°)',
    nautical: 'Náutico (sol a -12°)',
    astronomical: 'Astronómico (sol a -18°)',
    copyLink: 'Copiar enlace',
    polarDay: 'El sol permanece sobre el horizonte todo el día.',
    polarNight: 'El sol permanece bajo el horizonte todo el día.',
    invalid: 'Ingresá una latitud, una longitud y una zona IANA válidas.',
  },
};
