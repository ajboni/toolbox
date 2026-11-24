import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const LANES = [
  'kick',
  'snare',
  'rim',
  'clap',
  'cowbell',
  'chh',
  'ohh',
  'crash',
  'ride',
  'ltom',
  'mtom',
  'htom',
  'shaker',
];

const KITS = {
  '808': { pitch: 0.82, decay: 1.35, bright: 0.78 },
  '909': { pitch: 1, decay: 0.92, bright: 1.12 },
};

const RATE = 44100;

function noise(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return (((value ^ (value >>> 14)) >>> 0) / 2147483648) - 1;
  };
}

function onePole(samples, alpha) {
  let previous = 0;
  return samples.map((value) => {
    previous = alpha * (previous + value - previous);
    return previous;
  });
}

function highpass(samples, alpha) {
  let previousIn = 0;
  let previousOut = 0;
  return samples.map((value) => {
    const out = alpha * (previousOut + value - previousIn);
    previousIn = value;
    previousOut = out;
    return out;
  });
}

function bandpass(samples, alpha) {
  const high = highpass(samples, alpha);
  return onePole(high, 0.35);
}

function normalize(samples, peak = 0.92) {
  const max = samples.reduce((value, sample) => Math.max(value, Math.abs(sample)), 0);
  if (max === 0) return samples;
  return samples.map((sample) => (sample / max) * peak);
}

function envelope(t, decay, attack = 0.002) {
  if (t < attack) return t / attack;
  return Math.exp(-(t - attack) / decay);
}

function kick(kit, seed) {
  const duration = 0.45 * kit.decay;
  const start = 132 * kit.pitch;
  const end = 46 * kit.pitch;
  const random = noise(seed);
  let phase = 0;
  return normalize(
    Array.from({ length: Math.floor(RATE * duration) }, (_, index) => {
      const t = index / RATE;
      const frequency = end + (start - end) * Math.exp(-t / 0.028);
      phase += (2 * Math.PI * frequency) / RATE;
      const body = Math.sin(phase) * envelope(t, 0.16 * kit.decay);
      const click = (random() * 0.4 + Math.sin(2 * Math.PI * 1800 * t) * 0.6) * envelope(t, 0.004);
      return body + click * 0.5;
    }),
  );
}

function tom(frequency, kit, seed) {
  const duration = 0.34 * kit.decay;
  const random = noise(seed);
  let phase = 0;
  return normalize(
    Array.from({ length: Math.floor(RATE * duration) }, (_, index) => {
      const t = index / RATE;
      const f = frequency * kit.pitch * (1 + 0.35 * Math.exp(-t / 0.03));
      phase += (2 * Math.PI * f) / RATE;
      return Math.sin(phase) * envelope(t, 0.11 * kit.decay) + random() * 0.08 * envelope(t, 0.01);
    }),
  );
}

function snare(kit, seed) {
  const random = noise(seed);
  const duration = 0.26 * kit.decay;
  const raw = Array.from({ length: Math.floor(RATE * duration) }, () => random());
  const body = raw.map((value, index) => {
    const t = index / RATE;
    return (
      value * envelope(t, 0.075 * kit.decay) +
      Math.sin(2 * Math.PI * 185 * kit.pitch * t) * envelope(t, 0.05) * 0.55
    );
  });
  return normalize(highpass(body, 0.55 * kit.bright));
}

function clap(kit, seed) {
  const random = noise(seed);
  const duration = 0.3 * kit.decay;
  const raw = Array.from({ length: Math.floor(RATE * duration) }, () => random());
  const shaped = raw.map((value, index) => {
    const t = index / RATE;
    let amp = envelope(t, 0.11 * kit.decay, 0.001);
    for (const offset of [0.012, 0.024, 0.036]) {
      if (t >= offset) amp += Math.exp(-(t - offset) / 0.01) * 0.7;
    }
    return value * amp;
  });
  return normalize(bandpass(shaped, 0.6 * kit.bright));
}

function rim(kit, seed) {
  const random = noise(seed);
  const duration = 0.09;
  return normalize(
    Array.from({ length: Math.floor(RATE * duration) }, (_, index) => {
      const t = index / RATE;
      return (
        Math.sin(2 * Math.PI * 1720 * kit.pitch * t) * envelope(t, 0.012) +
        random() * envelope(t, 0.006) * 0.5
      );
    }),
  );
}

function hat(kit, seed, open) {
  const random = noise(seed);
  const duration = (open ? 0.42 : 0.075) * kit.decay;
  const raw = Array.from({ length: Math.floor(RATE * duration) }, () => random());
  const shaped = highpass(raw, 0.82).map((value, index) => {
    const t = index / RATE;
    return value * envelope(t, (open ? 0.14 : 0.02) * kit.decay, 0.001);
  });
  return normalize(shaped, 0.8);
}

function cymbal(kit, seed, open) {
  const random = noise(seed);
  const duration = (open ? 1.6 : 0.9) * kit.decay;
  const partials = [3140, 4870, 6210, 7930];
  const raw = Array.from({ length: Math.floor(RATE * duration) }, (_, index) => {
    const t = index / RATE;
    let value = random() * 0.55;
    partials.forEach((frequency, order) => {
      value += Math.sin(2 * Math.PI * frequency * kit.pitch * t) * (0.12 / (order + 1));
    });
    return value * envelope(t, (open ? 0.5 : 0.24) * kit.decay, 0.001);
  });
  return normalize(highpass(raw, 0.7 * kit.bright), 0.72);
}

function shaker(kit, seed) {
  const random = noise(seed);
  const duration = 0.16 * kit.decay;
  const raw = Array.from({ length: Math.floor(RATE * duration) }, (_, index) => {
    const t = index / RATE;
    return random() * envelope(t, 0.035 * kit.decay, 0.004);
  });
  return normalize(bandpass(raw, 0.75 * kit.bright), 0.7);
}

function build(lane, kit, seed) {
  switch (lane) {
    case 'kick':
      return kick(kit, seed);
    case 'snare':
      return snare(kit, seed);
    case 'rim':
      return rim(kit, seed);
    case 'clap':
      return clap(kit, seed);
    case 'chh':
      return hat(kit, seed, false);
    case 'ohh':
      return hat(kit, seed, true);
    case 'crash':
      return cymbal(kit, seed, true);
    case 'ride':
      return cymbal(kit, seed, false);
    case 'ltom':
      return tom(96, kit, seed);
    case 'mtom':
      return tom(140, kit, seed);
    case 'htom':
      return tom(196, kit, seed);
    case 'shaker':
      return shaker(kit, seed);
    default:
      return [0];
  }
}

function wav(samples) {
  const dataBytes = samples.length * 2;
  const buffer = Buffer.alloc(44 + dataBytes);
  buffer.write('RIFF', 0, 'ascii');
  buffer.writeUInt32LE(36 + dataBytes, 4);
  buffer.write('WAVE', 8, 'ascii');
  buffer.write('fmt ', 12, 'ascii');
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(RATE, 24);
  buffer.writeUInt32LE(RATE * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36, 'ascii');
  buffer.writeUInt32LE(dataBytes, 40);
  samples.forEach((sample, index) => {
    const clamped = Math.max(-1, Math.min(1, sample));
    buffer.writeInt16LE(Math.round(clamped * 32767), 44 + index * 2);
  });
  return buffer;
}

const root = join(process.cwd(), 'public', 'samples');
const force = process.argv.includes('--force');
let total = 0;

Object.entries(KITS).forEach(([kitId, kit], kitIndex) => {
  LANES.forEach((lane, laneIndex) => {
    const target = join(root, kitId, `${lane}.wav`);
    if (!force && existsSync(target)) {
      console.log(`${kitId}/${lane}.wav exists, skipped`);
      return;
    }
    const samples = build(lane, kit, 1000 + kitIndex * 97 + laneIndex);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, wav(samples));
    total += samples.length * 2;
    console.log(`${kitId}/${lane}.wav ${(samples.length / RATE).toFixed(2)}s`);
  });
});

console.log(`total ${(total / 1024 / 1024).toFixed(2)} MB`);
