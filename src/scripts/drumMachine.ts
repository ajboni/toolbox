import { DRUM_KITS, sampleFile } from '../data/drumKits';
import {
  LANES,
  LANE_LABELS,
  PRESETS,
  type Cell,
  type Lane,
  type Pattern,
  type PatternLength,
  type TrackState,
  applyPreset,
  audibleLanes,
  cellAt,
  cellGain,
  clamp,
  clampBpm,
  clampSwing,
  clearPattern,
  clearStep,
  createPattern,
  decodePattern,
  encodePattern,
  DEFAULT_MASTER,
  MIN_PAN,
  MAX_PAN,
  paintCell,
  patternSeconds,
  randomPattern,
  ratchetOffsets,
  resizePattern,
  setCell,
  stepDuration,
  toneCutoff,
  toggleCell,
  toggleFlag,
  tuneRate,
  updateTrack,
} from '../lib/drumMachine';
import { readStoredJson, writeStoredJson } from '../lib/persistedState';
import { readUrlState, writeUrlState } from '../lib/urlState';
import { encodeWav } from '../lib/wav';
import { flash } from './ui';

const STORAGE_KEY = 'drum-machine:pattern';
const SCHEMA = { p: 'string' } as const;
const LOOKAHEAD_MS = 25;
const SCHEDULE_AHEAD = 0.12;

const LANE_INDEX = new Map<Lane, number>(LANES.map((lane, index) => [lane, index]));
const KEY_PADS: Record<string, Lane> = {
  q: 'kick',
  w: 'snare',
  e: 'rim',
  r: 'clap',
  t: 'cowbell',
  a: 'chh',
  s: 'ohh',
  d: 'crash',
  f: 'ride',
  z: 'ltom',
  x: 'mtom',
  c: 'htom',
  v: 'shaker',
};

type AudioContextCtor = typeof AudioContext;

function audioCtor(): AudioContextCtor | null {
  const scope = globalThis as typeof globalThis & {
    AudioContext?: AudioContextCtor;
    webkitAudioContext?: AudioContextCtor;
  };
  return scope.AudioContext ?? scope.webkitAudioContext ?? null;
}

interface Slot {
  source: AudioBufferSourceNode;
  gain: GainNode;
  start: number;
  end: number;
}

interface Renderer {
  master: GainNode;
  schedule: (pattern: Pattern, lane: Lane, cell: Cell, step: number, time: number) => void;
  updateTracks: (pattern: Pattern) => void;
  stop: () => void;
}

function createImpulse(ctx: BaseAudioContext, seconds: number, decay: number): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  let seed = 0x2f6e2b1;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0xffffffff;
  };
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let index = 0; index < length; index += 1) {
      const position = index / length;
      data[index] = (random() * 2 - 1) * (1 - position) ** decay;
    }
  }
  return impulse;
}

function createRenderer(ctx: BaseAudioContext, buffers: Map<string, AudioBuffer>, kitId: Pattern['kit']): Renderer {
  const master = ctx.createGain();
  master.gain.value = DEFAULT_MASTER / 100;
  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = -12;
  compressor.ratio.value = 4;
  master.connect(compressor).connect(ctx.destination);

  const delayIn = ctx.createGain();
  const delayFilter = ctx.createBiquadFilter();
  delayFilter.type = 'lowpass';
  delayFilter.frequency.value = 3200;
  const delay = ctx.createDelay(2);
  delay.delayTime.value = 0.375;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.35;
  const delayWet = ctx.createGain();
  delayWet.gain.value = 0.9;
  delayIn.connect(delayFilter).connect(delay);
  delay.connect(delayWet).connect(master);
  delay.connect(feedback).connect(delayFilter);

  const reverbIn = ctx.createGain();
  const convolver = ctx.createConvolver();
  convolver.buffer = createImpulse(ctx, 2.2, 2.8);
  const reverbWet = ctx.createGain();
  reverbWet.gain.value = 0.9;
  reverbIn.connect(convolver).connect(reverbWet).connect(master);

  const lanes = new Map<
    Lane,
    {
      gain: GainNode;
      filter: BiquadFilterNode;
      panner: StereoPannerNode;
      sendDelay: GainNode;
      sendReverb: GainNode;
    }
  >();
  for (const lane of LANES) {
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 20000;
    filter.Q.value = 0.6;
    const panner = ctx.createStereoPanner();
    const sendDelay = ctx.createGain();
    const sendReverb = ctx.createGain();
    sendDelay.gain.value = 0;
    sendReverb.gain.value = 0;
    filter.connect(gain).connect(panner);
    panner.connect(master);
    gain.connect(sendDelay).connect(delayIn);
    gain.connect(sendReverb).connect(reverbIn);
    lanes.set(lane, { gain, filter, panner, sendDelay, sendReverb });
  }

  const hats: Slot[] = [];
  const voices = new Set<Slot>();

  const choke = (time: number) => {
    for (const slot of hats) {
      if (slot.end <= time) continue;
      slot.end = time;
      slot.gain.gain.setTargetAtTime(0, Math.max(time - 0.004, 0), 0.001);
      try {
        slot.source.stop(time + 0.01);
      } catch {
        // already stopped
      }
    }
  };

  const schedule = (pattern: Pattern, lane: Lane, cell: Cell, step: number, time: number) => {
    const buffer = buffers.get(sampleFile(kitId, lane, pattern.tracks[lane].sample));
    const chain = lanes.get(lane);
    if (!buffer || !chain) return;
    const track = pattern.tracks[lane];
    const offsets = ratchetOffsets(pattern, step, cell);
    const slotLength = stepDuration(pattern.bpm) / Math.max(1, offsets.length);

    offsets.forEach((offset, index) => {
      const start = time + offset;
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.playbackRate.value = tuneRate(track.tune);
      const gain = ctx.createGain();
      const peak = cellGain(cell, track) * (index === 0 ? 1 : 0.86);
      const seconds = buffer.duration / source.playbackRate.value;
      const length = Math.max(0.03, Math.min(seconds, seconds * (track.decay / 100), slotLength * 1.6));
      gain.gain.setValueAtTime(peak, start);
      gain.gain.setValueAtTime(peak, start + Math.max(0.005, length - 0.015));
      gain.gain.linearRampToValueAtTime(0, start + length);
      source.connect(gain).connect(chain.filter);
      source.start(start);
      source.stop(start + length + 0.02);

      const slot: Slot = { source, gain, start, end: start + length };
      voices.add(slot);
      source.onended = () => {
        voices.delete(slot);
        const hatIndex = hats.indexOf(slot);
        if (hatIndex >= 0) hats.splice(hatIndex, 1);
        source.disconnect();
        gain.disconnect();
      };
      if (lane === 'chh' || lane === 'ohh') {
        if (lane === 'chh') choke(start);
        hats.push(slot);
      }
    });
  };

  const updateTracks = (pattern: Pattern) => {
    const audible = audibleLanes(pattern);
    for (const lane of LANES) {
      const chain = lanes.get(lane);
      if (!chain) continue;
      const track = pattern.tracks[lane];
      chain.filter.frequency.value = toneCutoff(track.tone);
      chain.gain.gain.value = audible.has(lane) ? track.level / 100 : 0;
      chain.panner.pan.value = clamp(track.pan, MIN_PAN, MAX_PAN) / MAX_PAN;
      chain.sendDelay.gain.value = clamp(track.delay, 0, 100) / 100;
      chain.sendReverb.gain.value = clamp(track.reverb, 0, 100) / 100;
    }
    master.gain.value = clamp(pattern.master, 0, 100) / 100;
    delay.delayTime.value = Math.min(2, (60 / clampBpm(pattern.bpm)) * 0.75);
  };

  const stop = () => {
    hats.length = 0;
    for (const slot of voices) {
      try {
        slot.source.stop();
      } catch {
        // already stopped
      }
    }
    voices.clear();
  };

  return { master, schedule, updateTracks, stop };
}

function initRoot(root: HTMLElement): void {
  const q = <T extends HTMLElement>(selector: string) => root.querySelector<T>(selector);
  const grid = q<HTMLElement>('[data-dm-grid]');
  if (!grid) return;

  const playButton = q<HTMLButtonElement>('[data-dm-play]');
  const recButton = q<HTMLButtonElement>('[data-dm-rec]');
  const kitSelect = q<HTMLSelectElement>('[data-dm-kit]');
  const bpmInput = q<HTMLInputElement>('[data-dm-bpm]');
  const swingInput = q<HTMLInputElement>('[data-dm-swing]');
  const swingLabel = q<HTMLElement>('[data-dm-swing-label]');
  const presetSelect = q<HTMLSelectElement>('[data-dm-preset]');
  const randomButton = q<HTMLButtonElement>('[data-dm-random]');
  const clearButton = q<HTMLButtonElement>('[data-dm-clear]');
  const pasteButton = q<HTMLButtonElement>('[data-dm-paste]');
  const pasteDialog = q<HTMLDialogElement>('[data-dm-paste-dialog]');
  const pasteInput = q<HTMLTextAreaElement>('[data-dm-paste-input]');
  const pasteLoad = q<HTMLButtonElement>('[data-dm-paste-load]');
  const pasteError = q<HTMLElement>('[data-dm-paste-error]');
  const lengthSelect = q<HTMLSelectElement>('[data-dm-length]');
  const copyButton = q<HTMLButtonElement>('[data-dm-copy]');
  const exportButton = q<HTMLButtonElement>('[data-dm-export]');
  const status = q<HTMLElement>('[data-dm-status]');
  const pageWrap = q<HTMLElement>('[data-dm-pages]');
  const pageButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-dm-page]'));
  const cellLabel = q<HTMLElement>('[data-dm-cell-label]');
  const sampleSelect = q<HTMLSelectElement>('[data-dm-sample]');
  const sampleRow = q<HTMLElement>('[data-dm-sample-row]');
  const levelInput = q<HTMLInputElement>('[data-dm-level]');
  const tuneInput = q<HTMLInputElement>('[data-dm-tune]');
  const decayInput = q<HTMLInputElement>('[data-dm-decay]');
  const toneInput = q<HTMLInputElement>('[data-dm-tone]');
  const levelLabel = q<HTMLElement>('[data-dm-level-label]');
  const tuneLabel = q<HTMLElement>('[data-dm-tune-label]');
  const decayLabel = q<HTMLElement>('[data-dm-decay-label]');
  const toneLabel = q<HTMLElement>('[data-dm-tone-label]');
  const nudgeInput = q<HTMLInputElement>('[data-dm-nudge]');
  const nudgeLabel = q<HTMLElement>('[data-dm-nudge-label]');
  const velocityButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-dm-velocity]'));
  const ratchetButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-dm-ratchet]'));
  const stepGroup = q<HTMLElement>('[data-dm-step-group]');
  const viewButtons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-dm-view]'));
  const gridScroll = q<HTMLElement>('[data-dm-scroll]');
  const mixerEl = q<HTMLElement>('[data-dm-mixer]');
  const mixerGrid = q<HTMLElement>('[data-dm-mixer-grid]');
  const masterInput = q<HTMLInputElement>('[data-dm-master]');
  const masterLabel = q<HTMLElement>('[data-dm-master-label]');

  if (!playButton) return;

  const AudioCtor = audioCtor();

  let pattern = createPattern();
  let page = 0;
  let cursor: { lane: Lane; column: number } = { lane: 'kick', column: 0 };
  let painting: 'on' | 'off' | null = null;
  let playing = false;
  let starting = false;
  let recording = false;
  let playingStep = 0;
  let view: 'grid' | 'mixer' = 'grid';
  const mixerControls = new Map<
    Lane,
    { level: HTMLInputElement; pan: HTMLInputElement; delay: HTMLInputElement; reverb: HTMLInputElement }
  >();

  let context: AudioContext | null = null;
  let renderer: Renderer | null = null;
  let timer: number | null = null;
  let nextStepTime = 0;
  let nextStepIndex = 0;
  let activeStep = -1;
  const visualTimers: number[] = [];
  const buffersByKit = new Map<string, Map<string, AudioBuffer>>();
  let loadingKit: string | null = null;
  let saveTimer: number | null = null;
  let longPress: number | null = null;

  const cellButtons = new Map<string, HTMLButtonElement>();
  const rowLabels = new Map<Lane, HTMLButtonElement>();

  const cellKey = (lane: Lane, column: number) => `${lane}:${column}`;

  const visibleStep = (column: number) => page * 16 + column;

  const ensureContext = (): AudioContext | null => {
    if (!AudioCtor) return null;
    if (!context) {
      try {
        context = new AudioCtor();
      } catch {
        return null;
      }
    }
    return context;
  };

  const setStatus = (text: string) => {
    if (status) status.textContent = text;
  };

  const loadKit = async (kitId: Pattern['kit']): Promise<Map<string, AudioBuffer> | null> => {
    const cached = buffersByKit.get(kitId);
    if (cached) return cached;
    const ctx = ensureContext();
    if (!ctx) return null;
    if (loadingKit === kitId) return null;
    loadingKit = kitId;
    setStatus(`Loading ${kitId} kit…`);
    try {
      const kit = DRUM_KITS[kitId];
      const files = LANES.flatMap((lane) => kit.lanes[lane]);
      const unique = [...new Map(files.map((item) => [item.file, item])).values()];
      const decoded = await Promise.all(
        unique.map(async (item) => {
          const response = await fetch(item.file);
          if (!response.ok) throw new Error(item.file);
          const data = await response.arrayBuffer();
          return [item.file, await ctx.decodeAudioData(data)] as const;
        }),
      );
      const buffers = new Map(decoded);
      buffersByKit.set(kitId, buffers);
      setStatus('');
      return buffers;
    } catch {
      setStatus('Kit failed to load');
      return null;
    } finally {
      loadingKit = null;
    }
  };

  const ensureRenderer = async (): Promise<Renderer | null> => {
    const ctx = ensureContext();
    if (!ctx) return null;
    const buffers = await loadKit(pattern.kit);
    if (!buffers) return null;
    if (!renderer) renderer = createRenderer(ctx, buffers, pattern.kit);
    renderer.updateTracks(pattern);
    return renderer;
  };

  const paintCellButton = (lane: Lane, column: number) => {
    const button = cellButtons.get(cellKey(lane, column));
    if (!button) return;
    const step = visibleStep(column);
    const cell = cellAt(pattern, lane, step);
    const inRange = step < pattern.steps;
    button.disabled = !inRange;
    button.setAttribute('aria-pressed', cell?.on ? 'true' : 'false');

    const on = Boolean(cell?.on);
    const accent = on && Boolean(cell?.accent);
    button.classList.toggle('bg-fuchsia-500', on);
    button.classList.toggle('dark:bg-fuchsia-500', on);
    button.classList.toggle('bg-fuchsia-700', accent);
    button.classList.toggle('dark:bg-fuchsia-300', accent);
    button.classList.toggle('border-fuchsia-700', on);
    button.classList.toggle('dark:border-fuchsia-200', on);
    button.classList.toggle('bg-zinc-100', !on);
    button.classList.toggle('dark:bg-zinc-800', !on);
    button.classList.toggle('opacity-40', !inRange);
    button.classList.toggle('ring-2', step === activeStep);
    button.classList.toggle('ring-zinc-900/30', step === activeStep);
    button.classList.toggle('dark:ring-zinc-100/30', step === activeStep);

    const flags: string[] = [];
    if (cell?.accent) flags.push('accent');
    if (cell?.ratchet && cell.ratchet > 1) flags.push(`x${cell.ratchet}`);
    if (cell?.nudge) flags.push(cell.nudge > 0 ? 'late' : 'early');
    button.title = `${LANE_LABELS[lane]} · step ${step + 1}${flags.length ? ` · ${flags.join(' · ')}` : ''}`;
  };

  const paintRowLabel = (lane: Lane) => {
    const button = rowLabels.get(lane);
    if (!button) return;
    const track = pattern.tracks[lane];
    button.classList.toggle('text-fuchsia-600', cursor.lane === lane);
    button.classList.toggle('dark:text-fuchsia-400', cursor.lane === lane);
    button.classList.toggle('opacity-40', track.mute);
    button.setAttribute('aria-pressed', track.mute ? 'true' : 'false');
    for (const buttonMute of root.querySelectorAll<HTMLElement>(`[data-dm-mute="${lane}"]`)) {
      buttonMute.dataset.on = track.mute ? 'true' : 'false';
      buttonMute.setAttribute('aria-pressed', track.mute ? 'true' : 'false');
    }
    for (const buttonSolo of root.querySelectorAll<HTMLElement>(`[data-dm-solo="${lane}"]`)) {
      buttonSolo.dataset.on = track.solo ? 'true' : 'false';
      buttonSolo.setAttribute('aria-pressed', track.solo ? 'true' : 'false');
    }
  };

  const paintCursor = () => {
    for (const [key, button] of cellButtons) {
      const [row, column] = key.split(':');
      const isCursor = row === cursor.lane && Number(column) === cursor.column;
      button.classList.toggle('outline-2', isCursor);
      button.classList.toggle('outline-fuchsia-500', isCursor);
      button.classList.toggle('outline-offset-[-2px]', isCursor);
    }
    grid.querySelectorAll<HTMLElement>('[data-step-label]').forEach((label) => {
      const isCursor = Number(label.dataset.stepLabel) === cursor.column;
      label.classList.toggle('rounded-sm', isCursor);
      label.classList.toggle('bg-fuchsia-100', isCursor);
      label.classList.toggle('dark:bg-fuchsia-900/40', isCursor);
    });
    for (const lane of LANES) paintRowLabel(lane);
  };

  const paintGrid = () => {
    for (const lane of LANES) {
      for (let column = 0; column < 16; column += 1) paintCellButton(lane, column);
    }
    paintCursor();
  };

  const paintTransport = () => {
    playButton.textContent = playing ? 'Stop' : 'Play';
    playButton.setAttribute('aria-pressed', playing ? 'true' : 'false');
    playButton.classList.toggle('bg-fuchsia-600', !playing);
    playButton.classList.toggle('bg-rose-600', playing);
    if (recButton) {
      recButton.setAttribute('aria-pressed', recording ? 'true' : 'false');
      recButton.classList.toggle('bg-rose-600', recording);
      recButton.classList.toggle('text-white', recording);
    }
    if (bpmInput) bpmInput.value = String(pattern.bpm);
    if (swingInput) swingInput.value = String(pattern.swing);
    if (swingLabel) swingLabel.textContent = `${pattern.swing}%`;
    if (kitSelect) kitSelect.value = pattern.kit;
    if (lengthSelect) lengthSelect.value = String(pattern.steps);
    if (pageWrap) pageWrap.hidden = pattern.steps <= 16;
    pageButtons.forEach((button) => {
      const target = Number(button.dataset.dmPage);
      button.setAttribute('aria-pressed', target === page ? 'true' : 'false');
      button.classList.toggle('bg-zinc-900', target === page);
      button.classList.toggle('text-white', target === page);
      button.classList.toggle('dark:bg-zinc-100', target === page);
      button.classList.toggle('dark:text-zinc-900', target === page);
    });
    if (cellLabel) {
      cellLabel.textContent = `${LANE_LABELS[cursor.lane]} · step ${visibleStep(cursor.column) + 1}`;
    }
  };

  const paintInspector = () => {
    const track = pattern.tracks[cursor.lane];
    const cell = cellAt(pattern, cursor.lane, visibleStep(cursor.column));
    if (sampleSelect) {
      const samples = DRUM_KITS[pattern.kit].lanes[cursor.lane];
      sampleSelect.replaceChildren(
        ...samples.map((sample, index) => {
          const option = document.createElement('option');
          option.value = String(index);
          option.textContent = sample.label;
          option.selected = index === track.sample;
          return option;
        }),
      );
      sampleSelect.disabled = samples.length < 2;
    }
    if (sampleRow) sampleRow.hidden = DRUM_KITS[pattern.kit].lanes[cursor.lane].length < 2;
    if (levelInput) levelInput.value = String(track.level);
    if (tuneInput) tuneInput.value = String(track.tune);
    if (decayInput) decayInput.value = String(track.decay);
    if (toneInput) toneInput.value = String(track.tone);
    if (levelLabel) levelLabel.textContent = `${track.level}%`;
    if (tuneLabel) tuneLabel.textContent = `${track.tune > 0 ? '+' : ''}${track.tune} st`;
    if (decayLabel) decayLabel.textContent = `${track.decay}%`;
    if (toneLabel) toneLabel.textContent = `${track.tone}%`;
    if (nudgeInput) nudgeInput.value = String(cell?.nudge ?? 0);
    if (nudgeLabel) {
      const nudge = cell?.nudge ?? 0;
      nudgeLabel.textContent = nudge === 0 ? 'On time' : `${nudge > 0 ? 'Late' : 'Early'} ${Math.abs(nudge) * 12.5}%`;
    }
    velocityButtons.forEach((button) => {
      const value = button.dataset.dmVelocity;
      const active = value === 'off' ? !cell?.on : cell?.on && (value === 'accent') === Boolean(cell?.accent);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
      button.classList.toggle('bg-zinc-900', active);
      button.classList.toggle('text-white', active);
      button.classList.toggle('dark:bg-zinc-100', active);
      button.classList.toggle('dark:text-zinc-900', active);
    });
    ratchetButtons.forEach((button) => {
      const value = Number(button.dataset.dmRatchet);
      const active = value === (cell?.ratchet ?? 1);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
      button.classList.toggle('bg-zinc-900', active);
      button.classList.toggle('text-white', active);
      button.classList.toggle('dark:bg-zinc-100', active);
      button.classList.toggle('dark:text-zinc-900', active);
    });
    if (stepGroup) stepGroup.classList.toggle('opacity-40', !cell?.on);
  };

  const paintMixer = () => {
    if (masterInput) masterInput.value = String(pattern.master);
    if (masterLabel) masterLabel.textContent = `${pattern.master}%`;
    for (const [lane, controls] of mixerControls) {
      const track = pattern.tracks[lane];
      if (document.activeElement !== controls.level) controls.level.value = String(track.level);
      if (document.activeElement !== controls.pan) controls.pan.value = String(track.pan);
      if (document.activeElement !== controls.delay) controls.delay.value = String(track.delay);
      if (document.activeElement !== controls.reverb) controls.reverb.value = String(track.reverb);
    }
    for (const button of viewButtons) {
      button.dataset.active = button.dataset.dmView === view ? 'true' : 'false';
    }
  };

  const paint = () => {
    paintGrid();
    paintTransport();
    paintInspector();
    paintMixer();
  };

  const persist = (immediate = false) => {
    const encoded = encodePattern(pattern);
    writeStoredJson(STORAGE_KEY, encoded);
    if (saveTimer !== null) window.clearTimeout(saveTimer);
    if (immediate) {
      writeUrlState(SCHEMA, { p: encoded });
      return;
    }
    saveTimer = window.setTimeout(() => {
      saveTimer = null;
      writeUrlState(SCHEMA, { p: encoded });
    }, 200);
  };

  const applyPattern = (next: Pattern, options: { save?: boolean } = {}) => {
    const kitChanged = next.kit !== pattern.kit;
    pattern = next;
    if (kitChanged) {
      renderer = null;
      if (context) void loadKit(pattern.kit);
    }
    if (pattern.steps <= 16 && page !== 0) {
      page = 0;
      updateStepLabels();
    }
    renderer?.updateTracks(pattern);
    paint();
    if (options.save) persist();
  };

  const setActiveStep = (step: number) => {
    activeStep = step;
    for (const lane of LANES) {
      for (let column = 0; column < 16; column += 1) {
        paintCellButton(lane, column);
      }
    }
    ensureVisible(step);
  };

  const ensureVisible = (step: number) => {
    const scroller = q<HTMLElement>('[data-dm-scroll]');
    if (!scroller || scroller.scrollWidth <= scroller.clientWidth) return;
    const column = step - page * 16;
    const target = cellButtons.get(cellKey('kick', column));
    if (!target) return;
    const left = target.offsetLeft - 88;
    const right = target.offsetLeft + target.offsetWidth;
    if (left < scroller.scrollLeft) scroller.scrollLeft = Math.max(0, left - 8);
    else if (right > scroller.scrollLeft + scroller.clientWidth) {
      scroller.scrollLeft = right - scroller.clientWidth + 8;
    }
  };

  const schedule = () => {
    if (!playing || !context || !renderer) return;
    const audible = audibleLanes(pattern);
    while (nextStepTime < context.currentTime + SCHEDULE_AHEAD) {
      const step = nextStepIndex;
      const time = nextStepTime;
      for (const lane of LANES) {
        if (!audible.has(lane)) continue;
        const cell = cellAt(pattern, lane, step);
        if (cell?.on) renderer.schedule(pattern, lane, cell, step, time);
      }
      const delay = Math.max(0, (time - context.currentTime) * 1000);
      const id = window.setTimeout(() => {
        const index = visualTimers.indexOf(id);
        if (index >= 0) visualTimers.splice(index, 1);
        if (!playing) return;
        playingStep = step;
        setActiveStep(step);
      }, delay);
      visualTimers.push(id);
      nextStepTime += stepDuration(pattern.bpm);
      nextStepIndex = (nextStepIndex + 1) % pattern.steps;
    }
  };

  const start = async () => {
    if (playing || starting) return;
    starting = true;
    const active = await ensureRenderer();
    const ctx = context;
    if (!active || !ctx) {
      starting = false;
      return;
    }
    void ctx.resume();
    playing = true;
    starting = false;
    nextStepTime = ctx.currentTime + 0.08;
    nextStepIndex = 0;
    playingStep = 0;
    activeStep = -1;
    paintTransport();
    schedule();
    timer = window.setInterval(schedule, LOOKAHEAD_MS);
  };

  const stop = () => {
    playing = false;
    starting = false;
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
    visualTimers.forEach((id) => window.clearTimeout(id));
    visualTimers.length = 0;
    renderer?.stop();
    activeStep = -1;
    paint();
  };

  const togglePlay = () => {
    if (playing) stop();
    else void start();
  };

  const writeAt = (lane: Lane, column: number, accent: boolean) => {
    const step = visibleStep(column);
    const cell = cellAt(pattern, lane, step);
    if (!cell) return;
    let next = toggleCell(pattern, lane, step);
    if (!cell.on && accent) next = setCell(next, lane, step, { accent: true });
    applyPattern(next, { save: true });
  };

  const pressPad = (lane: Lane, accent: boolean) => {
    cursor = { lane, column: cursor.column };
    if (recording && playing) {
      const step = playingStep;
      const cell = cellAt(pattern, lane, step);
      if (!cell) return;
      let next = toggleCell(pattern, lane, step);
      if (!cell.on && accent) next = setCell(next, lane, step, { accent: true });
      applyPattern(next, { save: true });
      return;
    }
    writeAt(lane, cursor.column, accent);
  };

  const moveCursor = (deltaLane: number, deltaColumn: number) => {
    let laneIndex = LANE_INDEX.get(cursor.lane) ?? 0;
    laneIndex = (laneIndex + deltaLane + LANES.length) % LANES.length;
    let column = cursor.column + deltaColumn;
    if (column < 0) {
      column = 15;
      if (pattern.steps > 16) {
        page = page === 0 ? 1 : 0;
      }
    } else if (column > 15) {
      column = 0;
      if (pattern.steps > 16) page = page === 0 ? 1 : 0;
    }
    cursor = { lane: LANES[laneIndex], column };
    paint();
  };

  const makeFlagButton = (lane: Lane, field: 'mute' | 'solo', extra = '') => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `grid h-6 w-6 place-items-center self-center rounded text-[10px] font-semibold text-zinc-400 transition hover:bg-zinc-100 dark:hover:bg-zinc-800 ${extra}`.trim();
    button.textContent = field === 'mute' ? 'M' : 'S';
    if (field === 'mute') button.dataset.dmMute = lane;
    else button.dataset.dmSolo = lane;
    button.title = `${field === 'mute' ? 'Mute' : 'Solo'} ${LANE_LABELS[lane]}`;
    button.addEventListener('click', () => {
      applyPattern(toggleFlag(pattern, lane, field), { save: true });
      renderer?.updateTracks(pattern);
    });
    return button;
  };

  const buildGrid = () => {
    grid.replaceChildren();
    cellButtons.clear();
    rowLabels.clear();

    const head = document.createElement('div');
    head.className = 'contents';
    const spacer = document.createElement('div');
    spacer.className = 'col-span-3 dm-sticky-1';
    head.append(spacer);
    for (let column = 0; column < 16; column += 1) {
      const label = document.createElement('button');
      label.type = 'button';
      label.className =
        'w-full cursor-pointer rounded-sm pb-1 text-center text-[10px] font-medium tabular-nums text-zinc-400 transition-colors hover:text-zinc-700 dark:text-zinc-500 dark:hover:text-zinc-200';
      label.dataset.stepLabel = String(column);
      label.title = `Select step ${column + 1}`;
      label.addEventListener('click', () => {
        cursor = { lane: cursor.lane, column };
        paint();
      });
      head.append(label);
    }
    grid.append(head);

    for (const lane of LANES) {
      const label = document.createElement('button');
      label.type = 'button';
      label.className =
        'dm-sticky-1 truncate self-center pr-2 text-left text-xs font-medium text-zinc-600 dark:text-zinc-300';
      label.textContent = LANE_LABELS[lane];
      label.dataset.dmLane = lane;
      label.title = `Select ${LANE_LABELS[lane]}`;
      label.addEventListener('click', () => {
        cursor = { lane, column: cursor.column };
        paint();
        void audition(lane);
      });
      rowLabels.set(lane, label);
      grid.append(label);

      const mute = makeFlagButton(lane, 'mute', 'dm-sticky-2');
      grid.append(mute);

      const solo = makeFlagButton(lane, 'solo', 'dm-sticky-3');
      grid.append(solo);

      for (let column = 0; column < 16; column += 1) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className =
          'rounded-sm border border-zinc-200 transition-colors dark:border-zinc-700';
        button.dataset.dmCell = `${lane}:${column}`;
        button.addEventListener('pointerdown', (event) => {
          event.preventDefault();
          cursor = { lane, column };
          if (event.altKey || event.button === 2) {
            paintInspector();
            paintCursor();
            paintTransport();
            return;
          }
          const step = visibleStep(column);
          const cell = cellAt(pattern, lane, step);
          if (!cell) return;
          const accent = event.shiftKey;
          painting = cell.on ? 'off' : 'on';
          if (event.pointerType === 'touch' && !cell.on) {
            const timerId = window.setTimeout(() => {
              longPress = null;
              applyPattern(setCell(pattern, lane, step, { on: true, accent: true }), { save: true });
              painting = null;
            }, 380);
            longPress = timerId;
          }
          writeAt(lane, column, accent);
          paintInspector();
          paintCursor();
        });
        button.addEventListener('contextmenu', (event) => {
          event.preventDefault();
          cursor = { lane, column };
          paint();
        });
        button.addEventListener('pointerup', () => {
          if (longPress !== null) {
            window.clearTimeout(longPress);
            longPress = null;
          }
          painting = null;
        });
        button.addEventListener('pointerenter', (event) => {
          if (painting === null || event.pointerType === 'touch') return;
          if (event.buttons === 0) return;
          const step = visibleStep(column);
          const next = paintCell(pattern, lane, step, painting === 'on');
          if (next !== pattern) applyPattern(next, { save: true });
        });
        cellButtons.set(cellKey(lane, column), button);
        grid.append(button);
      }
    }
  };

  const buildMixer = () => {
    if (!mixerGrid) return;
    mixerGrid.replaceChildren();
    mixerControls.clear();

    const head = document.createElement('div');
    head.className = 'contents';
    ['', 'M', 'S', 'Level', 'Pan', 'Delay', 'Reverb'].forEach((text, index) => {
      const cell = document.createElement('div');
      cell.className =
        'pb-1 text-[10px] font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500';
      if (index > 0) cell.classList.add('text-center');
      cell.textContent = text;
      head.append(cell);
    });
    mixerGrid.append(head);

    for (const lane of LANES) {
      const label = document.createElement('button');
      label.type = 'button';
      label.className =
        'dm-sticky-1 truncate self-center pr-2 text-left text-xs font-medium text-zinc-600 dark:text-zinc-300';
      label.textContent = LANE_LABELS[lane];
      label.dataset.dmLane = lane;
      label.addEventListener('click', () => {
        cursor = { lane, column: cursor.column };
        paint();
        void audition(lane);
      });
      mixerGrid.append(label);
      mixerGrid.append(makeFlagButton(lane, 'mute'));
      mixerGrid.append(makeFlagButton(lane, 'solo'));

      const makeRange = (key: 'level' | 'pan' | 'delay' | 'reverb', min: number, max: number) => {
        const input = document.createElement('input');
        input.type = 'range';
        input.min = String(min);
        input.max = String(max);
        input.step = '1';
        input.value = String(pattern.tracks[lane][key]);
        input.className = 'w-full min-w-0 accent-fuchsia-600 dark:accent-fuchsia-400';
        input.setAttribute('aria-label', `${LANE_LABELS[lane]} ${key}`);
        input.addEventListener('input', () => {
          pattern = updateTrack(pattern, lane, { [key]: Number(input.value) });
          renderer?.updateTracks(pattern);
          paintInspector();
        });
        input.addEventListener('change', () => persist(true));
        mixerGrid.append(input);
        return input;
      };

      mixerControls.set(lane, {
        level: makeRange('level', 0, 100),
        pan: makeRange('pan', MIN_PAN, MAX_PAN),
        delay: makeRange('delay', 0, 100),
        reverb: makeRange('reverb', 0, 100),
      });
    }
  };

  const setView = (next: 'grid' | 'mixer') => {
    view = next;
    if (gridScroll) gridScroll.hidden = next !== 'grid';
    if (mixerEl) mixerEl.hidden = next !== 'mixer';
    paintMixer();
  };

  const audition = async (lane: Lane) => {
    const active = await ensureRenderer();
    const ctx = context;
    if (!active || !ctx) return;
    void ctx.resume();
    active.schedule(pattern, lane, { on: true, accent: false, nudge: 0, ratchet: 1 }, 0, ctx.currentTime + 0.02);
  };

  const updateStepLabels = () => {
    grid.querySelectorAll<HTMLElement>('[data-step-label]').forEach((label) => {
      const column = Number(label.dataset.stepLabel);
      label.textContent = String(page * 16 + column + 1);
      const beat = (page * 16 + column) % 4 === 0;
      label.classList.toggle('text-zinc-600', beat);
      label.classList.toggle('dark:text-zinc-300', beat);
    });
  };

  const setPage = (next: number) => {
    page = next;
    updateStepLabels();
    paint();
  };

  playButton.addEventListener('click', togglePlay);

  viewButtons.forEach((button) => {
    button.addEventListener('click', () => {
      setView(button.dataset.dmView === 'mixer' ? 'mixer' : 'grid');
    });
  });

  masterInput?.addEventListener('input', () => {
    pattern = { ...pattern, master: clamp(Number(masterInput.value), 0, 100) };
    if (masterLabel) masterLabel.textContent = `${pattern.master}%`;
    renderer?.updateTracks(pattern);
  });
  masterInput?.addEventListener('change', () => persist(true));
  recButton?.addEventListener('click', () => {
    recording = !recording;
    paintTransport();
  });

  kitSelect?.addEventListener('change', () => {
    if (playing) stop();
    pattern = { ...pattern, kit: kitSelect.value as Pattern['kit'] };
    renderer = null;
    if (context) void loadKit(pattern.kit);
    paint();
    persist(true);
  });

  bpmInput?.addEventListener('change', () => {
    applyPattern({ ...pattern, bpm: clampBpm(Number(bpmInput.value)) }, { save: true });
  });

  swingInput?.addEventListener('input', () => {
    applyPattern({ ...pattern, swing: clampSwing(Number(swingInput.value)) });
    if (swingLabel) swingLabel.textContent = `${pattern.swing}%`;
  });
  swingInput?.addEventListener('change', () => persist(true));

  presetSelect?.addEventListener('change', () => {
    const preset = PRESETS.find((item) => item.id === presetSelect.value);
    if (!preset) return;
    applyPattern(applyPreset(pattern, preset), { save: true });
    presetSelect.value = '';
  });

  randomButton?.addEventListener('click', () => {
    const style = PRESETS[Math.floor(Math.random() * PRESETS.length)].id;
    applyPattern(randomPattern(pattern, style, Date.now()), { save: true });
    setStatus('Random beat');
  });

  clearButton?.addEventListener('click', () => {
    applyPattern(clearPattern(pattern), { save: true });
    setStatus('Cleared');
  });

  const closePasteDialog = () => {
    pasteDialog?.close();
  };

  const applyPasted = () => {
    const decoded = decodePattern(pasteInput?.value.trim() ?? '');
    if (!decoded) {
      if (pasteError) {
        pasteError.hidden = false;
        pasteError.textContent = 'That pattern code is not valid.';
      }
      return;
    }
    applyPattern(decoded, { save: true });
    closePasteDialog();
    setStatus('Pattern pasted');
  };

  pasteButton?.addEventListener('click', () => {
    if (!pasteDialog) return;
    if (pasteInput) pasteInput.value = '';
    if (pasteError) {
      pasteError.hidden = true;
      pasteError.textContent = '';
    }
    pasteDialog.showModal();
    pasteInput?.focus();
  });

  pasteLoad?.addEventListener('click', applyPasted);

  pasteDialog?.querySelectorAll<HTMLElement>('[data-dm-paste-close]').forEach((button) => {
    button.addEventListener('click', closePasteDialog);
  });

  pasteDialog?.addEventListener('click', (event) => {
    if (event.target === pasteDialog) closePasteDialog();
  });

  pasteInput?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      applyPasted();
    }
  });

  lengthSelect?.addEventListener('change', () => {
    const length = Number(lengthSelect.value) === 32 ? 32 : 16;
    pattern = resizePattern(pattern, length as PatternLength);
    if (length === 16) page = 0;
    updateStepLabels();
    paint();
    persist(true);
  });

  pageButtons.forEach((button) => {
    button.addEventListener('click', () => setPage(Number(button.dataset.dmPage) ?? 0));
  });

  copyButton?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(encodePattern(pattern));
      await flash(copyButton, 'Copied');
    } catch {
      await flash(copyButton, 'Copy failed');
    }
  });

  exportButton?.addEventListener('click', async () => {
    const ctx = ensureContext();
    if (!ctx) return;
    const buffers = await loadKit(pattern.kit);
    if (!buffers) return;
    setStatus('Rendering…');
    const bars = 2;
    const seconds = patternSeconds(pattern) * bars + 2.2;
    const rate = 44100;
    const offline = new OfflineAudioContext(2, Math.ceil(seconds * rate), rate);
    const render = createRenderer(offline, buffers, pattern.kit);
    render.updateTracks(pattern);
    const audible = audibleLanes(pattern);
    for (let bar = 0; bar < bars; bar += 1) {
      const base = bar * patternSeconds(pattern);
      for (let step = 0; step < pattern.steps; step += 1) {
        const time = base + step * stepDuration(pattern.bpm);
        for (const lane of LANES) {
          if (!audible.has(lane)) continue;
          const cell = cellAt(pattern, lane, step);
          if (cell?.on) render.schedule(pattern, lane, cell, step, time);
        }
      }
    }
    const rendered = await offline.startRendering();
    const wav = encodeWav([rendered.getChannelData(0), rendered.getChannelData(1)], rate);
    const blob = new Blob([wav], { type: 'audio/wav' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `beat-${pattern.kit}-${pattern.bpm}bpm.wav`;
    link.click();
    URL.revokeObjectURL(url);
    setStatus(`Exported ${bars} bars`);
  });

  sampleSelect?.addEventListener('change', () => {
    const sample = Number(sampleSelect.value);
    applyPattern(updateTrack(pattern, cursor.lane, { sample }), { save: true });
  });

  const bindTrack = (input: HTMLInputElement | null, patch: (value: number) => Partial<TrackState>) => {
    input?.addEventListener('input', () => {
      applyPattern(updateTrack(pattern, cursor.lane, patch(Number(input.value))));
      paintInspector();
      renderer?.updateTracks(pattern);
    });
    input?.addEventListener('change', () => persist(true));
  };

  bindTrack(levelInput, (value) => ({ level: value }));
  bindTrack(tuneInput, (value) => ({ tune: value }));
  bindTrack(decayInput, (value) => ({ decay: value }));
  bindTrack(toneInput, (value) => ({ tone: value }));

  nudgeInput?.addEventListener('input', () => {
    const step = visibleStep(cursor.column);
    applyPattern(setCell(pattern, cursor.lane, step, { nudge: Number(nudgeInput.value) }));
    paintInspector();
    paint();
  });
  nudgeInput?.addEventListener('change', () => persist(true));

  velocityButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const step = visibleStep(cursor.column);
      const value = button.dataset.dmVelocity;
      const next =
        value === 'off'
          ? setCell(pattern, cursor.lane, step, { on: false, accent: false })
          : setCell(pattern, cursor.lane, step, { on: true, accent: value === 'accent' });
      applyPattern(next, { save: true });
    });
  });

  ratchetButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const step = visibleStep(cursor.column);
      const ratchet = Number(button.dataset.dmRatchet);
      applyPattern(setCell(pattern, cursor.lane, step, { ratchet: ratchet as 1 | 2 | 3 | 4 }), {
        save: true,
      });
    });
  });

  document.addEventListener('keydown', (event) => {
    const target = event.target as HTMLElement | null;
    if (
      target?.tagName === 'INPUT' ||
      target?.tagName === 'TEXTAREA' ||
      target?.tagName === 'SELECT' ||
      target?.isContentEditable
    ) {
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    const key = event.key.toLowerCase();
    if (event.key === ' ' || event.code === 'Space') {
      event.preventDefault();
      togglePlay();
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveCursor(0, -1);
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveCursor(0, 1);
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveCursor(-1, 0);
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveCursor(1, 0);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      writeAt(cursor.lane, cursor.column, event.shiftKey);
      return;
    }
    if (event.key === 'Backspace') {
      event.preventDefault();
      applyPattern(clearStep(pattern, visibleStep(cursor.column)), { save: true });
      return;
    }
    if (key === 'm') {
      event.preventDefault();
      applyPattern(toggleFlag(pattern, cursor.lane, event.shiftKey ? 'solo' : 'mute'), { save: true });
      renderer?.updateTracks(pattern);
      return;
    }
    const pad = KEY_PADS[key];
    if (pad) {
      event.preventDefault();
      pressPad(pad, event.shiftKey);
    }
  });

  const endPointerAction = () => {
    if (longPress !== null) {
      window.clearTimeout(longPress);
      longPress = null;
    }
    painting = null;
  };

  window.addEventListener('pointerup', endPointerAction);
  window.addEventListener('pointercancel', endPointerAction);

  window.addEventListener('popstate', () => {
    const state = readUrlState(SCHEMA);
    const decoded = decodePattern(typeof state.p === 'string' ? state.p : null);
    if (decoded) applyPattern(decoded);
  });

  window.addEventListener('pagehide', stop);

  buildGrid();
  buildMixer();
  updateStepLabels();
  setView('grid');

  const stored = readStoredJson<string>(STORAGE_KEY, (value) => (typeof value === 'string' ? value : null));
  const fromUrl = readUrlState(SCHEMA);
  const initial =
    decodePattern(typeof fromUrl.p === 'string' ? fromUrl.p : null) ?? decodePattern(stored) ?? createPattern();
  pattern = initial;
  paint();

  if (!AudioCtor) {
    playButton.disabled = true;
    playButton.textContent = 'Audio unavailable';
  } else {
    void loadKit(pattern.kit);
  }
}

document.querySelectorAll<HTMLElement>('[data-drum-machine]').forEach(initRoot);
