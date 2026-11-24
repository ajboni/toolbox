import type { Locale } from './i18n';

export const BUCKETS = ['easy', 'medium', 'hard'] as const;

export const DRAWING_WORDS_ALARM_KEY = 'drawing-words:alarm';

export type Bucket = (typeof BUCKETS)[number];

export const WORDS: Record<Locale, Record<Bucket, readonly string[]>> = {
  en: {
    easy: [
      'sun',
      'moon',
      'house',
      'tree',
      'cat',
      'dog',
      'fish',
      'car',
      'boat',
      'plane',
      'train',
      'book',
      'chair',
      'table',
      'door',
      'window',
      'key',
      'clock',
      'hat',
      'shoe',
      'umbrella',
      'apple',
      'banana',
      'pizza',
      'cake',
      'star',
      'heart',
      'cloud',
      'flower',
      'ghost',
      'robot',
      'snowman',
      'guitar',
      'camera',
      'bicycle',
    ],
    medium: [
      'lighthouse',
      'volcano',
      'waterfall',
      'cactus',
      'penguin',
      'octopus',
      'dragon',
      'castle',
      'rocket',
      'telescope',
      'microphone',
      'skateboard',
      'basketball',
      'hamburger',
      'popcorn',
      'treasure',
      'pirate',
      'wizard',
      'mermaid',
      'scarecrow',
      'windmill',
      'ferris wheel',
      'subway',
      'helicopter',
      'mailbox',
      'toothbrush',
      'bathtub',
      'tent',
      'fishing rod',
      'crown',
    ],
    hard: [
      'gravity',
      'nostalgia',
      'democracy',
      'insomnia',
      'inflation',
      'growth',
      'algorithm',
      'bureaucracy',
      'evolution',
      'electricity',
      'wifi',
      'justice',
      'freedom',
      'memory',
      'chaos',
      'silence',
      'teamwork',
      'jealousy',
      'hangover',
      'jet lag',
      'blockchain',
      'photosynthesis',
      'centrifugal force',
      'tax return',
      'small talk',
      'déjà vu',
      'midlife crisis',
      'procrastination',
      'vertigo',
      'camouflage',
      'magnetism',
      'echo',
      'shadow',
      'balance',
    ],
  },
  es: {
    easy: [
      'sol',
      'luna',
      'casa',
      'árbol',
      'gato',
      'perro',
      'pez',
      'auto',
      'barco',
      'avión',
      'tren',
      'libro',
      'silla',
      'mesa',
      'puerta',
      'ventana',
      'llave',
      'reloj',
      'sombrero',
      'zapato',
      'paraguas',
      'manzana',
      'banana',
      'pizza',
      'torta',
      'estrella',
      'corazón',
      'nube',
      'flor',
      'fantasma',
      'robot',
      'muñeco de nieve',
      'guitarra',
      'cámara',
      'bicicleta',
    ],
    medium: [
      'faro',
      'volcán',
      'cascada',
      'cactus',
      'pingüino',
      'pulpo',
      'dragón',
      'castillo',
      'cohete',
      'telescopio',
      'micrófono',
      'patineta',
      'pelota de fútbol',
      'hamburguesa',
      'pochoclo',
      'tesoro',
      'pirata',
      'mago',
      'sirena',
      'espantapájaros',
      'molino',
      'rueda de la fortuna',
      'subte',
      'helicóptero',
      'buzón',
      'cepillo de dientes',
      'bañera',
      'carpa',
      'caña de pescar',
      'corona',
    ],
    hard: [
      'gravedad',
      'nostalgia',
      'democracia',
      'insomnio',
      'inflación',
      'crecimiento',
      'algoritmo',
      'burocracia',
      'evolución',
      'electricidad',
      'wifi',
      'justicia',
      'libertad',
      'memoria',
      'caos',
      'silencio',
      'trabajo en equipo',
      'celos',
      'resaca',
      'jet lag',
      'blockchain',
      'fotosíntesis',
      'fuerza centrífuga',
      'declaración de impuestos',
      'charla trivial',
      'déjà vu',
      'crisis de los cuarenta',
      'procrastinación',
      'vértigo',
      'camuflaje',
      'magnetismo',
      'eco',
      'sombra',
      'equilibrio',
    ],
  },
};

export function wordsFor(locale: Locale, bucket: Bucket): readonly string[] {
  return WORDS[locale]?.[bucket] ?? WORDS.en[bucket];
}

export function isBucket(value: string): value is Bucket {
  return (BUCKETS as readonly string[]).includes(value);
}

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    const current = copy[index];
    copy[index] = copy[swap];
    copy[swap] = current;
  }

  return copy;
}

export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;

  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function clockProgress(remaining: number, total: number): number {
  if (!Number.isFinite(remaining) || !Number.isFinite(total) || total <= 0) return 0;
  return Math.min(1, Math.max(0, remaining / total));
}
