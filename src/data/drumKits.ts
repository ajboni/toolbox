import type { Kit, KitId, KitLane, Lane } from '../lib/drumMachine';

const LANE_FILES: Record<Lane, [file: string, label: string]> = {
  kick: ['kick', 'Kick'],
  snare: ['snare', 'Snare'],
  rim: ['rim', 'Rim'],
  clap: ['clap', 'Clap'],
  cowbell: ['cowbell', 'Cowbell'],
  chh: ['chh', 'Closed hat'],
  ohh: ['ohh', 'Open hat'],
  crash: ['crash', 'Crash'],
  ride: ['ride', 'Ride'],
  ltom: ['ltom', 'Low tom'],
  mtom: ['mtom', 'Mid tom'],
  htom: ['htom', 'High tom'],
  shaker: ['shaker', 'Shaker'],
};

function kit(id: KitId, name: string): Kit {
  const lanes = {} as Record<Lane, KitLane[]>;
  for (const [lane, [file, label]] of Object.entries(LANE_FILES) as Array<
    [Lane, [string, string]]
  >) {
    lanes[lane] = [{ file: `/samples/${id}/${file}.wav`, label }];
  }
  return { id, name, lanes };
}

export const DRUM_KITS: Record<KitId, Kit> = {
  '808': kit('808', '808'),
  '909': kit('909', '909'),
};

export function kitSamples(kitId: KitId, lane: Lane): KitLane[] {
  return DRUM_KITS[kitId].lanes[lane];
}

export function sampleFile(kitId: KitId, lane: Lane, index: number): string {
  const samples = kitSamples(kitId, lane);
  return (samples[index] ?? samples[0]).file;
}
