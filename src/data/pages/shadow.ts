import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface ShadowWidgetCopy {
  compassAria: string;
  dialLive: (
    time: string,
    date: string,
    elevation: string,
    shadow: string,
    direction: string,
  ) => string;
  now: string;
  noon: string;
  noonAria: string;
  myLocation: string;
  latitude: string;
  longitude: string;
  objectHeight: string;
  localTime: string;
  sunHeight: string;
  sunAzimuth: string;
  shadowLength: string;
  shadowRatio: string;
  shadowDirection: string;
  sunrise: string;
  solarNoon: string;
  sunset: string;
  dayLength: string;
  copyLink: string;
  exactValues: string;
  date: string;
  time: string;
  timezone: string;
  height: string;
  locating: string;
  locationUnavailable: string;
}

export const SHADOW_COPY = {
  en: {
    metaTitle: 'Shadow Length Calculator · Solar Compass & Sundial',
    metaDescription:
      'Find out how long a shadow is right now, or pick any date, time and latitude. Drag the sun, scrub the year and watch the shadow turn. Free and shareable.',
    crumb: 'Shadow Length',
    heading: 'Shadow length & solar compass',
    intro:
      'Drag the sun across the dial to see how long a shadow gets and which way it points. Scrub the outer ring to travel through the year. Everything is computed in your browser, and the whole state lives in the URL.',
    sections: [
      {
        title: 'How it works',
        paragraphs: [
          "The dial runs on the NOAA solar position equations. For the chosen day the tool derives the solar declination and the equation of time, then turns the clock time and the longitude into an hour angle. Latitude, declination and hour angle give the sun's height above the horizon and its compass bearing. A shadow cast by an object of height h is then h / tan(elevation) long and points exactly away from the sun.",
          "The centre of the dial is straight up and the rim is the horizon, so the sun's distance from the centre is its angular distance from the zenith. Its angle around the dial is the compass bearing, with north at the top. The grey line runs from the centre in the opposite direction: that is where the shadow falls.",
          'The outer ring has one tick per day of the year, and each tick length is that day\'s daylight. Drag it and the seasons unfold: long ticks in summer, short ones in winter, and a gap at high latitudes during the polar night. A faint figure eight sits inside the dial. It is the analemma, the place where the sun hangs at the same clock time on every day of the year; the width comes from the equation of time, which makes solar noon drift by up to a quarter of an hour either side of the clock.',
        ],
      },
    ],
    moreLinks: [
      {
        label: 'Need the exact sunrise and sunset times? Use the sunrise calculator →',
        href: '/dates/sunrise-sunset/',
      },
    ],
  },
  es: {
    metaTitle: 'Calculadora de largo de sombra · Brújula solar y reloj de sol',
    metaDescription:
      'Averiguá cuánto mide una sombra ahora mismo, o elegí cualquier fecha, hora y latitud. Arrastrá el sol, recorré el año y mirá cómo gira la sombra. Gratis y compartible.',
    crumb: 'Largo de sombra',
    heading: 'Largo de sombra y brújula solar',
    intro:
      'Arrastrá el sol por el dial para ver cuánto crece una sombra y hacia dónde apunta. Recorré el anillo exterior para viajar por el año. Todo se calcula en tu navegador y el estado completo vive en la URL.',
    sections: [
      {
        title: 'Cómo funciona',
        paragraphs: [
          'El dial usa las ecuaciones de posición solar de la NOAA. Para el día elegido, la herramienta obtiene la declinación solar y la ecuación del tiempo, y después convierte la hora del reloj y la longitud en un ángulo horario. La latitud, la declinación y el ángulo horario dan la altura del sol sobre el horizonte y su rumbo. Una sombra proyectada por un objeto de altura h mide h / tan(elevación) y apunta exactamente en dirección opuesta al sol.',
          'El centro del dial es el cenit y el borde es el horizonte, así que la distancia del sol al centro es su distancia angular al cenit. Su ángulo alrededor del dial es el rumbo, con el norte arriba. La línea gris sale del centro en dirección opuesta: ahí cae la sombra.',
          'El anillo exterior tiene una marca por cada día del año, y el largo de cada marca es el día de luz de ese día. Arrastralo y las estaciones se despliegan: marcas largas en verano, cortas en invierno y un hueco en latitudes altas durante la noche polar. Dentro del dial hay un ocho tenue. Es la analema, el lugar donde el sol se ubica a la misma hora del reloj todos los días del año; su ancho viene de la ecuación del tiempo, que hace que el mediodía solar se corra hasta un cuarto de hora a cada lado del reloj.',
        ],
      },
      {
        title: 'Leer los números',
        paragraphs: [],
        bullets: [
          {
            lead: 'Altura del sol',
            text: 'es la elevación sobre el horizonte. A 45° la sombra mide exactamente lo mismo que la altura del objeto.',
          },
          {
            lead: 'Relación de sombra',
            text: 'es la que les importa a los fotógrafos: 2,0× significa que la sombra mide el doble que el objeto.',
          },
          {
            lead: 'Dirección de la sombra',
            text: 'es un rumbo de brújula. En el hemisferio norte la sombra apunta al norte al mediodía solar; en el hemisferio sur apunta al sur.',
          },
          {
            lead: 'Los horarios',
            text: 'son horas locales del reloj para la zona elegida, así que ya incluyen el horario de verano. La luz del día usa el horizonte oficial de 90,833°, que contempla la refracción y el tamaño del disco solar.',
          },
          {
            lead: 'Arrastrá la persona',
            text: 'hacia arriba o abajo en la escena para cambiar la altura del objeto. El dial también funciona con teclado: enfocalo y usá las flechas.',
          },
        ],
      },
    ],
    moreLinks: [
      {
        label: '¿Necesitás los horarios exactos de salida y puesta? Usá la calculadora solar →',
        href: '/es/dates/sunrise-sunset/',
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const SHADOW_WIDGET: Record<Locale, ShadowWidgetCopy> = {
  en: {
    compassAria:
      'Solar compass. Drag the sun to change the time, drag the outer ring to change the date.',
    dialLive: (time, date, elevation, shadow, direction) =>
      `Solar compass. ${time} on ${date}. The sun is ${elevation} above the horizon and the shadow is ${shadow} long, pointing ${direction}. Drag the dial to change the time, the outer ring to change the date.`,
    now: 'Now',
    noon: 'Noon',
    noonAria: 'Jump to solar noon',
    myLocation: 'My location',
    latitude: 'Latitude',
    longitude: 'Longitude',
    objectHeight: 'Object height',
    localTime: 'Local time',
    sunHeight: 'Sun height',
    sunAzimuth: 'Sun azimuth',
    shadowLength: 'Shadow length',
    shadowRatio: 'Shadow ratio',
    shadowDirection: 'Shadow direction',
    sunrise: 'Sunrise',
    solarNoon: 'Solar noon',
    sunset: 'Sunset',
    dayLength: 'Day length',
    copyLink: 'Copy link',
    exactValues: 'Exact values',
    date: 'Date',
    time: 'Time',
    timezone: 'Time zone (IANA)',
    height: 'Height (m)',
    locating: 'Locating…',
    locationUnavailable: 'Location unavailable',
  },
  es: {
    compassAria:
      'Brújula solar. Arrastrá el sol para cambiar la hora y el anillo exterior para cambiar la fecha.',
    dialLive: (time, date, elevation, shadow, direction) =>
      `Brújula solar. ${time} del ${date}. El sol está a ${elevation} sobre el horizonte y la sombra mide ${shadow}, apuntando al ${direction}. Arrastrá el dial para cambiar la hora y el anillo exterior para cambiar la fecha.`,
    now: 'Ahora',
    noon: 'Mediodía',
    noonAria: 'Ir al mediodía solar',
    myLocation: 'Mi ubicación',
    latitude: 'Latitud',
    longitude: 'Longitud',
    objectHeight: 'Altura del objeto',
    localTime: 'Hora local',
    sunHeight: 'Altura del sol',
    sunAzimuth: 'Rumbo del sol',
    shadowLength: 'Largo de la sombra',
    shadowRatio: 'Relación de sombra',
    shadowDirection: 'Dirección de la sombra',
    sunrise: 'Salida',
    solarNoon: 'Mediodía solar',
    sunset: 'Puesta',
    dayLength: 'Duración del día',
    copyLink: 'Copiar enlace',
    exactValues: 'Valores exactos',
    date: 'Fecha',
    time: 'Hora',
    timezone: 'Zona horaria (IANA)',
    height: 'Altura (m)',
    locating: 'Ubicando…',
    locationUnavailable: 'Ubicación no disponible',
  },
};
