import test from 'node:test';
import assert from 'node:assert/strict';
import {
  bytesToBase64,
  canPlaySoundWithCooldown,
  classifySoundTarget,
  encodePcmWavDataUri,
  generateClickSamples,
  generateHoverSamples,
  generateSuccessSamples,
  resolveInitialSoundEnabled,
} from './soundLogic';

test('resolveInitialSoundEnabled defaults to true and respects muted flags', () => {
  assert.equal(resolveInitialSoundEnabled(null), true);
  assert.equal(resolveInitialSoundEnabled(undefined), true);
  assert.equal(resolveInitialSoundEnabled('on'), true);
  assert.equal(resolveInitialSoundEnabled('true'), true);
  assert.equal(resolveInitialSoundEnabled('off'), false);
  assert.equal(resolveInitialSoundEnabled('FALSE'), false);
  assert.equal(resolveInitialSoundEnabled('0'), false);
});

test('canPlaySoundWithCooldown enforces minimum spacing between ticks', () => {
  assert.equal(canPlaySoundWithCooldown(0, 100, 75), true);
  assert.equal(canPlaySoundWithCooldown(100, 140, 75), false);
  assert.equal(canPlaySoundWithCooldown(100, 174, 75), false);
  assert.equal(canPlaySoundWithCooldown(100, 175, 75), true);
  assert.equal(canPlaySoundWithCooldown(100, 260, 75), true);
});

test('classifySoundTarget differentiates buttons, nav links, regular links, and disabled controls', () => {
  assert.equal(
    classifySoundTarget({ tagName: 'button' }),
    'button'
  );
  assert.equal(
    classifySoundTarget({ tagName: 'div', role: 'tab' }),
    'button'
  );
  assert.equal(
    classifySoundTarget({ tagName: 'a', hasHref: true, inNav: true }),
    'nav-link'
  );
  assert.equal(
    classifySoundTarget({ tagName: 'a', hasHref: true, inNav: false }),
    'link'
  );
  assert.equal(
    classifySoundTarget({ tagName: 'button', disabled: true }),
    'none'
  );
  assert.equal(
    classifySoundTarget({ tagName: 'button', soundMode: 'none' }),
    'none'
  );
  assert.equal(
    classifySoundTarget({ tagName: 'a', hasHref: false }),
    'none'
  );
});

test('PCM generators produce bounded non-silent haptic waveforms', () => {
  const hover = generateHoverSamples(22050);
  const click = generateClickSamples(22050);
  const success = generateSuccessSamples(22050);

  assert.ok(hover.length > 200 && hover.length < 500);
  assert.ok(click.length > 400 && click.length < 800);
  assert.ok(success.length > 3000 && success.length < 5000);

  for (const series of [hover, click, success]) {
    let peak = 0;
    for (const sample of series) {
      assert.ok(sample >= -1 && sample <= 1, 'sample must stay within [-1, 1]');
      peak = Math.max(peak, Math.abs(sample));
    }
    assert.ok(peak > 0.1, 'waveform must contain audible signal');
  }
});

test('encodePcmWavDataUri produces valid RIFF WAVE base64 data URI', () => {
  const samples = generateHoverSamples(22050);
  const uri = encodePcmWavDataUri(samples, 22050);
  assert.ok(uri.startsWith('data:audio/wav;base64,'));

  const base64Body = uri.slice('data:audio/wav;base64,'.length);
  const decoded = Buffer.from(base64Body, 'base64');
  assert.equal(decoded.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(decoded.subarray(8, 12).toString('ascii'), 'WAVE');
  assert.equal(decoded.subarray(12, 16).toString('ascii'), 'fmt ');
  assert.equal(decoded.subarray(36, 40).toString('ascii'), 'data');
  assert.equal(decoded.length, 44 + samples.length * 2);
});

test('bytesToBase64 matches standard base64 encoding', () => {
  const raw = new TextEncoder().encode('RIFF-WAVE');
  assert.equal(bytesToBase64(raw), Buffer.from('RIFF-WAVE').toString('base64'));
});
