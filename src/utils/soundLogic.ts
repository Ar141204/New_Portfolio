export const SOUND_STORAGE_KEY = 'ar_portfolio_sound';

export type SoundKind = 'hover' | 'click' | 'success';
export type SoundTargetKind = 'button' | 'nav-link' | 'link' | 'none';

export interface SoundTargetDescriptor {
  tagName: string;
  role?: string | null;
  hasHref?: boolean;
  disabled?: boolean;
  ariaDisabled?: boolean;
  soundMode?: string | null;
  inNav?: boolean;
}

const INTERACTIVE_ROLES = new Set([
  'button',
  'tab',
  'option',
  'menuitem',
  'switch',
]);

export function resolveInitialSoundEnabled(
  storedValue: string | null | undefined
): boolean {
  if (!storedValue) return true;
  const normalized = storedValue.trim().toLowerCase();
  if (normalized === 'off' || normalized === 'false' || normalized === '0') {
    return false;
  }
  return true;
}

export function canPlaySoundWithCooldown(
  lastPlayedAt: number,
  now: number,
  cooldownMs: number
): boolean {
  if (cooldownMs <= 0) return true;
  if (lastPlayedAt <= 0) return true;
  return now - lastPlayedAt >= cooldownMs;
}

export function classifySoundTarget(
  descriptor: SoundTargetDescriptor
): SoundTargetKind {
  if (
    descriptor.disabled ||
    descriptor.ariaDisabled ||
    descriptor.soundMode === 'none'
  ) {
    return 'none';
  }

  const tag = descriptor.tagName.trim().toUpperCase();
  const role = descriptor.role?.trim().toLowerCase() ?? '';

  if (tag === 'A' && descriptor.hasHref) {
    return descriptor.inNav ? 'nav-link' : 'link';
  }

  if (tag === 'BUTTON' || INTERACTIVE_ROLES.has(role)) {
    return 'button';
  }

  return 'none';
}

/**
 * Generates a 14ms ultra-subtle, damped woody haptic tick for hover feedback.
 */
export function generateHoverSamples(sampleRate = 22050): number[] {
  const durationSec = 0.015;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const samples: number[] = new Array(length);

  let phase = 0;
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const progress = i / length;
    const freq = 1480 - 520 * progress;
    phase += (2 * Math.PI * freq) / sampleRate;

    const attack = Math.min(1, t / 0.0018);
    const decay = Math.exp(-t * 240);
    const value = Math.sin(phase) * attack * decay * 0.36;
    samples[i] = Math.max(-1, Math.min(1, value));
  }

  return samples;
}

/**
 * Generates a 26ms crisp mechanical keycap click for tactile button/link presses.
 */
export function generateClickSamples(sampleRate = 22050): number[] {
  const durationSec = 0.028;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const samples: number[] = new Array(length);

  let bodyPhase = 0;
  let transientPhase = 0;
  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const progress = i / length;
    const bodyFreq = 580 - 380 * progress;
    const transientFreq = 2450 - 950 * progress;

    bodyPhase += (2 * Math.PI * bodyFreq) / sampleRate;
    transientPhase += (2 * Math.PI * transientFreq) / sampleRate;

    const attack = Math.min(1, t / 0.0012);
    const bodyEnv = Math.exp(-t * 145);
    const transientEnv = Math.exp(-t * 420);

    const value =
      (Math.sin(bodyPhase) * bodyEnv * 0.56 +
        Math.sin(transientPhase) * transientEnv * 0.24) *
      attack;
    samples[i] = Math.max(-1, Math.min(1, value));
  }

  return samples;
}

/**
 * Generates a 180ms warm two-note harmonic fifth chime for confirmation states.
 */
export function generateSuccessSamples(sampleRate = 22050): number[] {
  const durationSec = 0.19;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const samples: number[] = new Array(length);

  const note1Freq = 523.25; // C5
  const note2Freq = 783.99; // G5
  const note2StartSec = 0.048;

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;

    const env1 = Math.min(1, t / 0.004) * Math.exp(-t * 19);
    let signal = Math.sin(2 * Math.PI * note1Freq * t) * env1 * 0.34;

    if (t >= note2StartSec) {
      const t2 = t - note2StartSec;
      const env2 = Math.min(1, t2 / 0.004) * Math.exp(-t2 * 18);
      signal += Math.sin(2 * Math.PI * note2Freq * t2) * env2 * 0.36;
    }

    samples[i] = Math.max(-1, Math.min(1, signal));
  }

  return samples;
}

const BASE64_CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

export function bytesToBase64(bytes: Uint8Array): string {
  let output = '';
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i];
    const hasB1 = i + 1 < bytes.length;
    const hasB2 = i + 2 < bytes.length;
    const b1 = hasB1 ? bytes[i + 1] : 0;
    const b2 = hasB2 ? bytes[i + 2] : 0;

    const triple = (b0 << 16) | (b1 << 8) | b2;
    output += BASE64_CHARS[(triple >> 18) & 0x3f];
    output += BASE64_CHARS[(triple >> 12) & 0x3f];
    output += hasB1 ? BASE64_CHARS[(triple >> 6) & 0x3f] : '=';
    output += hasB2 ? BASE64_CHARS[triple & 0x3f] : '=';
  }
  return output;
}

/**
 * Encodes normalized PCM samples [-1, 1] into a canonical 16-bit mono WAV data URI.
 */
export function encodePcmWavDataUri(
  samples: readonly number[],
  sampleRate = 22050
): string {
  const numChannels = 1;
  const bitsPerSample = 16;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const byteRate = sampleRate * blockAlign;
  const dataByteLength = samples.length * blockAlign;
  const buffer = new ArrayBuffer(44 + dataByteLength);
  const view = new DataView(buffer);

  const writeAscii = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i++) {
      view.setUint8(offset + i, text.charCodeAt(i));
    }
  };

  writeAscii(0, 'RIFF');
  view.setUint32(4, 36 + dataByteLength, true);
  writeAscii(8, 'WAVE');
  writeAscii(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // AudioFormat = PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeAscii(36, 'data');
  view.setUint32(40, dataByteLength, true);

  for (let i = 0; i < samples.length; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    const int16 =
      clamped < 0 ? Math.round(clamped * 0x8000) : Math.round(clamped * 0x7fff);
    view.setInt16(44 + i * 2, int16, true);
  }

  return `data:audio/wav;base64,${bytesToBase64(new Uint8Array(buffer))}`;
}
