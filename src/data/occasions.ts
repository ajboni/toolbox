export interface Occasion {
  slug: string;
  name: string;
  shortName: string;
  month: number;
  day: number;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  about: string;
  es?: {
    name: string;
    shortName: string;
    seoTitle: string;
    seoDescription: string;
    intro: string;
    about: string;
  };
}

export const OCCASIONS: Occasion[] = [
  {
    slug: 'new-year',
    name: "New Year's Day",
    shortName: 'New Year',
    month: 1,
    day: 1,
    seoTitle: "How Many Days Until New Year's Day? · Live Countdown",
    seoDescription:
      "Find out exactly how many days, weeks and months are left until New Year's Day. Free, instant and no sign-up required.",
    intro:
      "New Year's Day marks the first day of the Gregorian calendar and is celebrated around the world with fireworks, countdowns and fresh resolutions.",
    about:
      "This page counts down to the next 1 January. The number refreshes on its own, so the same link always shows the correct countdown no matter what year it is.",
    es: {
      name: 'Año Nuevo',
      shortName: 'Año Nuevo',
      seoTitle: '¿Cuántos días faltan para Año Nuevo? · Cuenta regresiva',
      seoDescription:
        'Averiguá cuántos días, semanas y meses faltan para Año Nuevo. Gratis, al instante y sin registro.',
      intro:
        'El Año Nuevo marca el primer día del calendario gregoriano y se celebra en todo el mundo con fuegos artificiales, cuentas regresivas y propósitos.',
      about:
        'Esta página cuenta hasta el próximo 1 de enero. El número se actualiza solo, así que el mismo enlace siempre muestra la cuenta correcta sin importar el año.',
    },
  },
  {
    slug: 'christmas',
    name: 'Christmas Day',
    shortName: 'Christmas',
    month: 12,
    day: 25,
    seoTitle: 'How Many Days Until Christmas? · Live Christmas Countdown',
    seoDescription:
      "Count down the days, weeks and months until Christmas Day. A quick, free and always up-to-date Christmas countdown.",
    intro:
      "Christmas Day is celebrated on 25 December in much of the world, traditionally with family gatherings, gift-giving and festive meals.",
    about:
      "The countdown below always points to the next 25 December and updates automatically, so you can bookmark it and reuse it every year.",
    es: {
      name: 'Navidad',
      shortName: 'Navidad',
      seoTitle: '¿Cuántos días faltan para Navidad? · Cuenta regresiva',
      seoDescription:
        'Contá los días, semanas y meses que faltan para Navidad. Una cuenta regresiva rápida, gratis y siempre actualizada.',
      intro:
        'La Navidad se celebra el 25 de diciembre en gran parte del mundo, con reuniones familiares, regalos y comidas festivas.',
      about:
        'La cuenta regresiva siempre apunta al próximo 25 de diciembre y se actualiza sola, así que podés guardarla y usarla cada año.',
    },
  },
  {
    slug: 'valentines-day',
    name: "Valentine's Day",
    shortName: "Valentine's Day",
    month: 2,
    day: 14,
    seoTitle: "How Many Days Until Valentine's Day? · Day Countdown",
    seoDescription:
      "See how many days, weeks and months remain until Valentine's Day on 14 February. Free, fast and no sign-up needed.",
    intro:
      "Valentine's Day falls on 14 February and is dedicated to love, friendship and small gestures.",
    about:
      "This countdown targets the next 14 February and recalculates itself, so the same link stays accurate every year.",
    es: {
      name: 'San Valentín',
      shortName: 'San Valentín',
      seoTitle: '¿Cuántos días faltan para San Valentín? · Cuenta regresiva',
      seoDescription:
        'Mirá cuántos días, semanas y meses faltan para San Valentín, el 14 de febrero. Gratis, rápido y sin registro.',
      intro:
        'San Valentín se celebra el 14 de febrero y está dedicado al amor, la amistad y los pequeños gestos.',
      about:
        'Esta cuenta apunta al próximo 14 de febrero y se recalcula sola, así que el mismo enlace sigue siendo exacto cada año.',
    },
  },
  {
    slug: 'halloween',
    name: 'Halloween',
    shortName: 'Halloween',
    month: 10,
    day: 31,
    seoTitle: 'How Many Days Until Halloween? · Spooky Countdown',
    seoDescription:
      'Find out how many days, weeks and months are left until Halloween on 31 October. Free and instant.',
    intro:
      "Halloween is observed on 31 October with costumes, trick-or-treating and jack-o'-lanterns.",
    about:
      "The counter below always targets the next 31 October and updates on its own, so you can share the link and forget about it.",
    es: {
      name: 'Halloween',
      shortName: 'Halloween',
      seoTitle: '¿Cuántos días faltan para Halloween? · Cuenta regresiva',
      seoDescription:
        'Averiguá cuántos días, semanas y meses faltan para Halloween, el 31 de octubre. Gratis y al instante.',
      intro:
        'Halloween se celebra el 31 de octubre con disfraces, dulces y calabazas iluminadas.',
      about:
        'El contador siempre apunta al próximo 31 de octubre y se actualiza solo, así que podés compartir el enlace y olvidarte.',
    },
  },
  {
    slug: 'new-years-eve',
    name: "New Year's Eve",
    shortName: "New Year's Eve",
    month: 12,
    day: 31,
    seoTitle: "How Many Days Until New Year's Eve? · Countdown",
    seoDescription:
      "Count the days, weeks and months until New Year's Eve on 31 December. Free, live and no sign-up required.",
    intro:
      "New Year's Eve, on 31 December, is the last day of the year and the biggest night for parties, fireworks and countdowns.",
    about:
      "This page counts down to the next 31 December and refreshes automatically, so the same link is always correct.",
    es: {
      name: 'Nochevieja',
      shortName: 'Nochevieja',
      seoTitle: '¿Cuántos días faltan para Nochevieja? · Cuenta regresiva',
      seoDescription:
        'Contá los días, semanas y meses que faltan para Nochevieja, el 31 de diciembre. Gratis, en vivo y sin registro.',
      intro:
        'Nochevieja, el 31 de diciembre, es el último día del año y la noche más importante para fiestas, fuegos artificiales y cuentas regresivas.',
      about:
        'Esta página cuenta hasta el próximo 31 de diciembre y se actualiza sola, así que el mismo enlace siempre es correcto.',
    },
  },
  {
    slug: 'earth-day',
    name: 'Earth Day',
    shortName: 'Earth Day',
    month: 4,
    day: 22,
    seoTitle: 'How Many Days Until Earth Day? · Countdown',
    seoDescription:
      'See how many days, weeks and months remain until Earth Day on 22 April. Free, instant and no sign-up.',
    intro:
      "Earth Day is marked on 22 April and is dedicated to environmental protection and climate awareness.",
    about:
      "The countdown below always points to the next 22 April and updates itself, so one link works every year.",
    es: {
      name: 'Día de la Tierra',
      shortName: 'Día de la Tierra',
      seoTitle: '¿Cuántos días faltan para el Día de la Tierra? · Cuenta regresiva',
      seoDescription:
        'Mirá cuántos días, semanas y meses faltan para el Día de la Tierra, el 22 de abril. Gratis, al instante y sin registro.',
      intro:
        'El Día de la Tierra se celebra el 22 de abril y está dedicado a la protección del ambiente y la conciencia climática.',
      about:
        'La cuenta regresiva siempre apunta al próximo 22 de abril y se actualiza sola, así que un solo enlace sirve cada año.',
    },
  },
];

export function findOccasion(slug: string): Occasion | undefined {
  return OCCASIONS.find((occasion) => occasion.slug === slug);
}
