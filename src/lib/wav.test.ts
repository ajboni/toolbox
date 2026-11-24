import { describe, expect, it } from 'vitest';
import { WAV_HEADER_BYTES, encodeWav, wavBytesPerSecond } from './wav';

function ascii(view: DataView, offset: number, length: number): string {
  let text = '';
  for (let index = 0; index < length; index += 1) {
    text += String.fromCharCode(view.getUint8(offset + index));
  }
  return text;
}

describe('encodeWav', () => {
  it('writes a valid mono PCM header', () => {
    const buffer = encodeWav([new Float32Array(4)], 44100);
    const view = new DataView(buffer);

    expect(ascii(view, 0, 4)).toBe('RIFF');
    expect(ascii(view, 8, 4)).toBe('WAVE');
    expect(ascii(view, 12, 4)).toBe('fmt ');
    expect(ascii(view, 36, 4)).toBe('data');
    expect(view.getUint32(16, true)).toBe(16);
    expect(view.getUint16(20, true)).toBe(1);
    expect(view.getUint16(22, true)).toBe(1);
    expect(view.getUint32(24, true)).toBe(44100);
    expect(view.getUint16(34, true)).toBe(16);
    expect(view.getUint32(40, true)).toBe(8);
    expect(buffer.byteLength).toBe(WAV_HEADER_BYTES + 8);
    expect(view.getUint32(4, true)).toBe(buffer.byteLength - 8);
  });

  it('interleaves stereo channels', () => {
    const left = new Float32Array([1, 0.5]);
    const right = new Float32Array([-1, 0]);
    const view = new DataView(encodeWav([left, right], 48000));

    expect(view.getUint16(22, true)).toBe(2);
    expect(view.getUint32(24, true)).toBe(48000);
    expect(view.getUint16(32, true)).toBe(4);
    expect(view.getInt16(WAV_HEADER_BYTES, true)).toBe(32767);
    expect(view.getInt16(WAV_HEADER_BYTES + 2, true)).toBe(-32768);
    expect(view.getInt16(WAV_HEADER_BYTES + 4, true)).toBe(Math.round(0.5 * 0x7fff));
    expect(view.getInt16(WAV_HEADER_BYTES + 6, true)).toBe(0);
  });

  it('clamps samples outside the audio range', () => {
    const view = new DataView(encodeWav([new Float32Array([2, -2, Number.NaN])]));
    expect(view.getInt16(WAV_HEADER_BYTES, true)).toBe(32767);
    expect(view.getInt16(WAV_HEADER_BYTES + 2, true)).toBe(-32768);
    expect(view.getInt16(WAV_HEADER_BYTES + 4, true)).toBe(0);
  });

  it('pads the shorter channel with silence', () => {
    const view = new DataView(encodeWav([new Float32Array([1, 1, 1]), new Float32Array([1])]));
    expect(view.getUint32(40, true)).toBe(12);
    expect(view.getInt16(WAV_HEADER_BYTES + 2, true)).toBe(32767);
    expect(view.getInt16(WAV_HEADER_BYTES + 6, true)).toBe(0);
    expect(view.getInt16(WAV_HEADER_BYTES + 10, true)).toBe(0);
  });

  it('writes a header only when there is no audio', () => {
    const buffer = encodeWav([]);
    expect(buffer.byteLength).toBe(WAV_HEADER_BYTES);
    expect(new DataView(buffer).getUint16(22, true)).toBe(1);
  });
});

describe('wavBytesPerSecond', () => {
  it('matches the PCM bitrate', () => {
    expect(wavBytesPerSecond()).toBe(88200);
    expect(wavBytesPerSecond(22050, 2)).toBe(88200);
  });
});
