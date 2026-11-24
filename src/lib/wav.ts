export const WAV_HEADER_BYTES = 44;

function writeAscii(view: DataView, offset: number, text: string): void {
  for (let index = 0; index < text.length; index += 1) {
    view.setUint8(offset + index, text.charCodeAt(index));
  }
}

function toInt16(value: number): number {
  const sample = Math.max(-1, Math.min(1, Number.isFinite(value) ? value : 0));
  return sample < 0 ? Math.round(sample * 0x8000) : Math.round(sample * 0x7fff);
}

export function encodeWav(channels: Float32Array[], sampleRate = 44100): ArrayBuffer {
  const list = channels.length > 0 ? channels : [new Float32Array(0)];
  const frameCount = Math.max(...list.map((channel) => channel.length));
  const channelCount = list.length;
  const dataBytes = frameCount * channelCount * 2;
  const buffer = new ArrayBuffer(WAV_HEADER_BYTES + dataBytes);
  const view = new DataView(buffer);

  writeAscii(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeAscii(view, 8, 'WAVE');
  writeAscii(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channelCount, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * channelCount * 2, true);
  view.setUint16(32, channelCount * 2, true);
  view.setUint16(34, 16, true);
  writeAscii(view, 36, 'data');
  view.setUint32(40, dataBytes, true);

  let offset = WAV_HEADER_BYTES;
  for (let frame = 0; frame < frameCount; frame += 1) {
    for (let channel = 0; channel < channelCount; channel += 1) {
      view.setInt16(offset, toInt16(list[channel][frame] ?? 0), true);
      offset += 2;
    }
  }

  return buffer;
}

export function wavBytesPerSecond(sampleRate = 44100, channels = 1): number {
  return sampleRate * channels * 2;
}
