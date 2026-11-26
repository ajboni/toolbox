import type { Locale } from '../../lib/i18n';
import type { LocalizedToolPageCopy } from './types';

export interface WorldClockWidgetCopy {
  addZone: string;
  zonePlaceholder: string;
  add: string;
  watchface: string;
  digital: string;
  analog: string;
  minimal: string;
  seconds: string;
  copyLink: string;
  resetBoard: string;
  removeClock: string;
  unknownZone: string;
  duplicateZone: string;
  maxClocks: (count: number) => string;
  keepOne: string;
}

export const WORLD_CLOCK_COPY = {
  en: {
    metaTitle: 'World Clock Dashboard · Multiple Time Zones at Once',
    metaDescription:
      'See the current time in several time zones at once. Add cities, watch the offsets and share your board with a link. Free, instant and no sign-up required.',
    crumb: 'World Clock',
    heading: 'World clock dashboard',
    intro:
      'Add the places you care about and watch their clocks tick side by side. Each card shows the local time, the weekday and the current UTC offset, so you can see at a glance who is already at work and who is asleep.',
    sections: [
      {
        title: 'Shareable boards',
        paragraphs: [
          'Your board is stored in the URL, so it is one copy-paste away. Add a time zone by typing a city, a country code such as cz, ar or usa, or the full IANA name like Europe/Prague. Then hit Copy link to share the exact board.',
          'Your board is also remembered in this browser, so coming back to the tool brings back the same clocks, watchface and seconds setting even without a link. Hit Reset board to clear it and start from the defaults. A shared link always wins over what is saved locally.',
          'The watchface and the seconds readout are optional and travel in the link too: pick Analog for clock hands, or uncheck Seconds for a calmer board without a tick.',
          'Time zones are the same IANA database your operating system uses, so daylight saving changes are handled automatically. Everything runs in your browser; nothing is sent to a server.',
        ],
      },
    ],
  },
  es: {
    metaTitle: 'Reloj mundial · Varias zonas horarias a la vez',
    metaDescription:
      'Mirá la hora actual en varias zonas horarias a la vez. Agregá ciudades, seguí los desfases y compartí tu tablero con un enlace. Gratis, al instante y sin registro.',
    crumb: 'Reloj mundial',
    heading: 'Tablero de reloj mundial',
    intro:
      'Agregá los lugares que te importan y mirá sus relojes avanzar lado a lado. Cada tarjeta muestra la hora local, el día de la semana y el desfase UTC actual, para que veas de un vistazo quién ya está trabajando y quién duerme.',
    sections: [
      {
        title: 'Tableros compartibles',
        paragraphs: [
          'Tu tablero se guarda en la URL, así que está a un copy-paste. Agregá una zona horaria escribiendo una ciudad, un código de país como cz, ar o usa, o el nombre IANA completo como Europe/Prague. Después tocá Copiar enlace para compartir el tablero exacto.',
          'Tu tablero también se recuerda en este navegador, así que al volver recuperás los mismos relojes, la esfera y la opción de segundos incluso sin enlace. Tocá Reiniciar tablero para borrarlo y empezar desde los valores por defecto. Un enlace compartido siempre gana sobre lo guardado localmente.',
          'La esfera y los segundos son opcionales y también viajan en el enlace: elegí Analógico para ver agujas, o desmarcá Segundos para un tablero más tranquilo sin tic.',
          'Las zonas horarias son la misma base IANA que usa tu sistema operativo, así que los cambios de horario de verano se manejan solos. Todo corre en tu navegador; nada se envía a un servidor.',
        ],
      },
    ],
  },
} satisfies LocalizedToolPageCopy;

export const WORLD_CLOCK_WIDGET: Record<Locale, WorldClockWidgetCopy> = {
  en: {
    addZone: 'Add a time zone',
    zonePlaceholder: 'City, country code (cz, ar) or IANA zone',
    add: 'Add',
    watchface: 'Watchface',
    digital: 'Digital',
    analog: 'Analog',
    minimal: 'Minimal',
    seconds: 'Seconds',
    copyLink: 'Copy link',
    resetBoard: 'Reset board',
    removeClock: 'Remove clock',
    unknownZone: 'Unknown time zone. Try a city, a country code or an IANA zone.',
    duplicateZone: 'That time zone is already on the board.',
    maxClocks: (count) => `You can show up to ${count} clocks.`,
    keepOne: 'Keep at least one clock on the board.',
  },
  es: {
    addZone: 'Agregar una zona horaria',
    zonePlaceholder: 'Ciudad, código de país (cz, ar) o zona IANA',
    add: 'Agregar',
    watchface: 'Esfera',
    digital: 'Digital',
    analog: 'Analógico',
    minimal: 'Minimal',
    seconds: 'Segundos',
    copyLink: 'Copiar enlace',
    resetBoard: 'Reiniciar tablero',
    removeClock: 'Quitar reloj',
    unknownZone: 'Zona horaria desconocida. Probá con una ciudad, un código de país o una zona IANA.',
    duplicateZone: 'Esa zona horaria ya está en el tablero.',
    maxClocks: (count) => `Podés mostrar hasta ${count} relojes.`,
    keepOne: 'Dejá al menos un reloj en el tablero.',
  },
};
