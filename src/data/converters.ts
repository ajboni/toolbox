import type { DimensionId } from '../lib/units';
import type { Locale } from '../lib/i18n';

export interface ReferenceTable {
  title: string;
  note?: string;
  headers: string[];
  rows: string[][];
}

export interface ConverterPage {
  dimension: DimensionId;
  slug: string;
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  about: string;
  added: string;
  reference?: ReferenceTable;
  es?: ConverterPageCopy;
}

export interface ConverterPageCopy {
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  about: string;
  reference?: ReferenceTable;
}

export interface UnitsWidgetCopy {
  amount: string;
  from: string;
  to: string;
  swap: string;
  allUnits: string;
  copyLink: string;
  equals: string;
  enterAmount: string;
}

export const UNITS_WIDGET: Record<Locale, UnitsWidgetCopy> = {
  en: {
    amount: 'Amount',
    from: 'From',
    to: 'To',
    swap: 'Swap units',
    allUnits: 'All units in this dimension',
    copyLink: 'Copy link',
    equals: 'equals',
    enterAmount: 'Enter an amount to convert.',
  },
  es: {
    amount: 'Cantidad',
    from: 'De',
    to: 'A',
    swap: 'Intercambiar unidades',
    allUnits: 'Todas las unidades de esta dimensión',
    copyLink: 'Copiar enlace',
    equals: 'equivale a',
    enterAmount: 'Ingresá un monto para convertir.',
  },
};

export const BINARY_PREFIXES: ReferenceTable = {
  title: 'Decimal and binary prefixes',
  note: 'RAM and the IEC units (KiB, MiB, GiB) step by powers of 1024, while disk drives and network speeds are sold in powers of 1000. That is why a drive labelled 1 TB shows about 931 GiB.',
  headers: ['Decimal (SI)', 'Value', 'Binary (IEC)', 'Value'],
  rows: [
    ['KB kilobyte', '1000 B', 'KiB kibibyte', '1024 B'],
    ['MB megabyte', '1,000,000 B', 'MiB mebibyte', '1,048,576 B'],
    ['GB gigabyte', '1,000,000,000 B', 'GiB gibibyte', '1,073,741,824 B'],
    ['TB terabyte', '1,000,000,000,000 B', 'TiB tebibyte', '1,099,511,627,776 B'],
  ],
};

export const BINARY_PREFIXES_ES: ReferenceTable = {
  title: 'Prefijos decimales y binarios',
  note: 'La RAM y las unidades IEC (KiB, MiB, GiB) avanzan en potencias de 1024, mientras que los discos y las velocidades de red se venden en potencias de 1000. Por eso un disco etiquetado como 1 TB muestra unos 931 GiB.',
  headers: ['Decimal (SI)', 'Valor', 'Binario (IEC)', 'Valor'],
  rows: BINARY_PREFIXES.rows,
};

export const CONVERTER_PAGES: ConverterPage[] = [
  {
    dimension: 'length',
    slug: 'length',
    added: '2026-10-07',
    title: 'Length Converter',
    description:
      'Convert between millimeters, meters, kilometers, inches, feet, miles and more.',
    seoTitle: 'Length Converter · Meters, Feet, Inches, Miles',
    seoDescription:
      'Convert between metric and imperial length units: mm, cm, m, km, inches, feet, yards, miles and nautical miles. Instant and shareable.',
    intro:
      'Convert between metric and imperial length units, from millimeters to nautical miles.',
    about:
      'Length units relate through a single factor against the meter, so converting is one multiplication and one division. Metric units step by powers of ten, while imperial units use exact definitions, such as 0.3048 meters per foot.',
    es: {
      title: 'Conversor de longitud',
      description:
        'Convertí entre milímetros, metros, kilómetros, pulgadas, pies, millas y más.',
      seoTitle: 'Conversor de longitud · Metros, pies, pulgadas, millas',
      seoDescription:
        'Convertí entre unidades de longitud métricas e imperiales: mm, cm, m, km, pulgadas, pies, yardas, millas y millas náuticas. Al instante y compartible.',
      intro:
        'Convertí entre unidades de longitud métricas e imperiales, desde milímetros hasta millas náuticas.',
      about:
        'Las unidades de longitud se relacionan mediante un único factor contra el metro, así que convertir es una multiplicación y una división. Las unidades métricas avanzan en potencias de diez, mientras que las imperiales usan definiciones exactas, como 0,3048 metros por pie.',
    },
  },
  {
    dimension: 'mass',
    slug: 'mass',
    added: '2026-10-07',
    title: 'Weight Converter',
    description: 'Convert between milligrams, grams, kilograms, ounces, pounds and stones.',
    seoTitle: 'Weight Converter · kg, lb, oz, g, Stones',
    seoDescription:
      'Convert between metric and imperial mass units: milligrams, grams, kilograms, tonnes, ounces, pounds and stones. Instant and shareable.',
    intro: 'Convert between metric and imperial mass units, from milligrams to metric tonnes.',
    about:
      'Mass units convert through a factor against the kilogram, the SI base unit. Imperial units such as the pound are defined exactly in terms of it (1 lb = 0.45359237 kg), so results stay precise.',
    es: {
      title: 'Conversor de peso',
      description: 'Convertí entre miligramos, gramos, kilogramos, onzas, libras y stones.',
      seoTitle: 'Conversor de peso · kg, lb, oz, g, stones',
      seoDescription:
        'Convertí entre unidades de masa métricas e imperiales: miligramos, gramos, kilogramos, toneladas, onzas, libras y stones. Al instante y compartible.',
      intro:
        'Convertí entre unidades de masa métricas e imperiales, desde miligramos hasta toneladas métricas.',
      about:
        'Las unidades de masa se convierten mediante un factor contra el kilogramo, la unidad base del SI. Las unidades imperiales, como la libra, se definen exactamente en función de él (1 lb = 0,45359237 kg), así que los resultados son precisos.',
    },
  },
  {
    dimension: 'temperature',
    slug: 'temperature',
    added: '2026-10-07',
    title: 'Temperature Converter',
    description: 'Convert between Celsius, Fahrenheit and Kelvin.',
    seoTitle: 'Temperature Converter · Celsius, Fahrenheit, Kelvin',
    seoDescription:
      'Convert between Celsius, Fahrenheit and Kelvin instantly, including negative temperatures. Shareable and computed in your browser.',
    intro: 'Convert between Celsius, Fahrenheit and Kelvin, including negative temperatures.',
    about:
      'Unlike other units, temperature scales differ by offsets as well as by scale, so each conversion uses its own formula: °F = °C × 9/5 + 32 and K = °C + 273.15.',
    es: {
      title: 'Conversor de temperatura',
      description: 'Convertí entre Celsius, Fahrenheit y Kelvin.',
      seoTitle: 'Conversor de temperatura · Celsius, Fahrenheit, Kelvin',
      seoDescription:
        'Convertí entre Celsius, Fahrenheit y Kelvin al instante, incluso con temperaturas negativas. Compartible y calculado en tu navegador.',
      intro:
        'Convertí entre Celsius, Fahrenheit y Kelvin, incluso con temperaturas negativas.',
      about:
        'A diferencia de otras unidades, las escalas de temperatura difieren tanto en escala como en desplazamiento, así que cada conversión usa su propia fórmula: °F = °C × 9/5 + 32 y K = °C + 273,15.',
    },
  },
  {
    dimension: 'area',
    slug: 'area',
    added: '2026-10-07',
    title: 'Area Converter',
    description: 'Convert between square meters, square feet, acres, hectares and more.',
    seoTitle: 'Area Converter · m², ft², Acres, Hectares',
    seoDescription:
      'Convert between area units: square millimeters, centimeters, meters, kilometers, square feet, yards, acres and hectares. Instant and shareable.',
    intro: 'Convert between metric and imperial area units, from square millimeters to square miles.',
    about:
      'Area units are the square of their length counterparts, so the factors are squared too (1 ft² = 0.3048² m²). The acre and the hectare round out land measurements.',
    es: {
      title: 'Conversor de superficie',
      description:
        'Convertí entre metros cuadrados, pies cuadrados, acres, hectáreas y más.',
      seoTitle: 'Conversor de superficie · m², ft², acres, hectáreas',
      seoDescription:
        'Convertí entre unidades de superficie: milímetros, centímetros, metros y kilómetros cuadrados, pies cuadrados, yardas, acres y hectáreas. Al instante y compartible.',
      intro:
        'Convertí entre unidades de superficie métricas e imperiales, desde milímetros cuadrados hasta millas cuadradas.',
      about:
        'Las unidades de superficie son el cuadrado de sus equivalentes de longitud, así que los factores también se elevan al cuadrado (1 ft² = 0,3048² m²). El acre y la hectárea completan las medidas de tierra.',
    },
  },
  {
    dimension: 'volume',
    slug: 'volume',
    added: '2026-10-07',
    title: 'Volume Converter',
    description: 'Convert between liters, milliliters, gallons, cups and more.',
    seoTitle: 'Volume Converter · Liters, Gallons, Cups, mL',
    seoDescription:
      'Convert between volume units: milliliters, liters, cubic meters, US teaspoons, tablespoons, cups, pints, quarts and gallons. Instant and shareable.',
    intro: 'Convert between metric and US volume units, from milliliters to gallons.',
    about:
      'Volume units convert through a factor against the liter. US customary cooking units (teaspoon, tablespoon, cup, pint, quart and gallon) are defined as exact fractions of the US gallon.',
    es: {
      title: 'Conversor de volumen',
      description: 'Convertí entre litros, mililitros, galones, tazas y más.',
      seoTitle: 'Conversor de volumen · Litros, galones, tazas, mL',
      seoDescription:
        'Convertí entre unidades de volumen: mililitros, litros, metros cúbicos, cucharaditas, cucharadas, tazas, pintas, cuartos y galones estadounidenses. Al instante y compartible.',
      intro:
        'Convertí entre unidades de volumen métricas y estadounidenses, desde mililitros hasta galones.',
      about:
        'Las unidades de volumen se convierten mediante un factor contra el litro. Las unidades de cocina estadounidenses (cucharadita, cucharada, taza, pinta, cuarto y galón) se definen como fracciones exactas del galón estadounidense.',
    },
  },
  {
    dimension: 'speed',
    slug: 'speed',
    added: '2026-10-07',
    title: 'Speed Converter',
    description: 'Convert between km/h, mph, m/s, ft/s and knots.',
    seoTitle: 'Speed Converter · km/h, mph, m/s, Knots',
    seoDescription:
      'Convert between speed units: meters per second, kilometers per hour, miles per hour, feet per second and knots. Instant and shareable.',
    intro: 'Convert between metric and imperial speed units, from meters per second to knots.',
    about:
      'Speed units convert through a factor against meters per second. Useful anchors: 1 m/s = 3.6 km/h, 1 mph = 1.609344 km/h and 1 knot = 1.852 km/h.',
    es: {
      title: 'Conversor de velocidad',
      description: 'Convertí entre km/h, mph, m/s, ft/s y nudos.',
      seoTitle: 'Conversor de velocidad · km/h, mph, m/s, nudos',
      seoDescription:
        'Convertí entre unidades de velocidad: metros por segundo, kilómetros por hora, millas por hora, pies por segundo y nudos. Al instante y compartible.',
      intro:
        'Convertí entre unidades de velocidad métricas e imperiales, desde metros por segundo hasta nudos.',
      about:
        'Las unidades de velocidad se convierten mediante un factor contra el metro por segundo. Referencias útiles: 1 m/s = 3,6 km/h, 1 mph = 1,609344 km/h y 1 nudo = 1,852 km/h.',
    },
  },
  {
    dimension: 'time',
    slug: 'time',
    added: '2026-10-07',
    title: 'Time Converter',
    description: 'Convert between milliseconds, seconds, minutes, hours, days and weeks.',
    seoTitle: 'Time Converter · Seconds, Minutes, Hours, Days',
    seoDescription:
      'Convert between time units: milliseconds, seconds, minutes, hours, days and weeks. Instant, shareable and computed in your browser.',
    intro: 'Convert between time units, from milliseconds to weeks.',
    about:
      'Time units relate through exact factors against the second: 60 seconds in a minute, 60 minutes in an hour, 24 hours in a day and 7 days in a week.',
    es: {
      title: 'Conversor de tiempo',
      description:
        'Convertí entre milisegundos, segundos, minutos, horas, días y semanas.',
      seoTitle: 'Conversor de tiempo · Segundos, minutos, horas, días',
      seoDescription:
        'Convertí entre unidades de tiempo: milisegundos, segundos, minutos, horas, días y semanas. Al instante, compartible y calculado en tu navegador.',
      intro: 'Convertí entre unidades de tiempo, desde milisegundos hasta semanas.',
      about:
        'Las unidades de tiempo se relacionan mediante factores exactos contra el segundo: 60 segundos en un minuto, 60 minutos en una hora, 24 horas en un día y 7 días en una semana.',
    },
  },
  {
    dimension: 'data',
    slug: 'data',
    added: '2026-10-07',
    title: 'Data Size Converter',
    description:
      'Convert between bytes, kilobytes, megabytes, gigabytes and their binary counterparts.',
    seoTitle: 'Data Size Converter · KB, MB, GB, KiB, MiB',
    seoDescription:
      'Convert between data sizes: bits, bytes, kilobytes, megabytes, gigabytes, terabytes and their binary KiB, MiB, GiB and TiB counterparts. Instant and shareable.',
    intro: 'Convert between decimal (kB, MB, GB) and binary (KiB, MiB, GiB) data sizes.',
    about:
      'Decimal data units step by powers of 1000, while binary units step by powers of 1024. That is why a drive sold as 1 TB does not hold 1 TiB: 1 TiB is about 1.1 TB.',
    reference: BINARY_PREFIXES,
    es: {
      title: 'Conversor de tamaño de datos',
      description:
        'Convertí entre bytes, kilobytes, megabytes, gigabytes y sus equivalentes binarios.',
      seoTitle: 'Conversor de tamaño de datos · KB, MB, GB, KiB, MiB',
      seoDescription:
        'Convertí entre tamaños de datos: bits, bytes, kilobytes, megabytes, gigabytes, terabytes y sus equivalentes binarios KiB, MiB, GiB y TiB. Al instante y compartible.',
      intro:
        'Convertí entre tamaños de datos decimales (kB, MB, GB) y binarios (KiB, MiB, GiB).',
      about:
        'Las unidades decimales de datos avanzan en potencias de 1000, mientras que las binarias lo hacen en potencias de 1024. Por eso un disco vendido como 1 TB no almacena 1 TiB: 1 TiB equivale a unos 1,1 TB.',
      reference: BINARY_PREFIXES_ES,
    },
  },
  {
    dimension: 'bandwidth',
    slug: 'bandwidth',
    added: '2026-10-15',
    title: 'Bandwidth Converter',
    description: 'Convert between Mbps, MB/s, Gbps and other data transfer rates.',
    seoTitle: 'Bandwidth Converter · Mbps, MB/s, Gbps',
    seoDescription:
      'Convert between data transfer rates: bit/s, kbit/s, Mbit/s, Gbit/s, bytes per second, kB/s, MB/s, GB/s and their binary counterparts. Instant and shareable.',
    intro: 'Convert between network and storage transfer rates, from bit/s to Gbit/s and B/s to GB/s.',
    about:
      'Transfer rates mix two bases: network speeds are usually bits per second (Mbps) while file transfers are bytes per second (MB/s). One byte is eight bits, so 1 MB/s equals 8 Mbps. Binary units such as MiB/s use 1024-based steps.',
    reference: BINARY_PREFIXES,
    es: {
      title: 'Conversor de ancho de banda',
      description:
        'Convertí entre Mbps, MB/s, Gbps y otras tasas de transferencia.',
      seoTitle: 'Conversor de ancho de banda · Mbps, MB/s, Gbps',
      seoDescription:
        'Convertí entre tasas de transferencia: bit/s, kbit/s, Mbit/s, Gbit/s, bytes por segundo, kB/s, MB/s, GB/s y sus equivalentes binarios. Al instante y compartible.',
      intro:
        'Convertí entre tasas de transferencia de red y almacenamiento, de bit/s a Gbit/s y de B/s a GB/s.',
      about:
        'Las tasas de transferencia mezclan dos bases: las velocidades de red suelen expresarse en bits por segundo (Mbps), mientras que las transferencias de archivos se expresan en bytes por segundo (MB/s). Un byte son ocho bits, así que 1 MB/s equivale a 8 Mbps. Las unidades binarias como MiB/s usan pasos de 1024.',
      reference: BINARY_PREFIXES_ES,
    },
  },
];

export function findConverterPage(slug: string): ConverterPage | undefined {
  return CONVERTER_PAGES.find((page) => page.slug === slug);
}
