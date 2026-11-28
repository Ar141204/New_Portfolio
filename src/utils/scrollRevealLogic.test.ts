import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeStaggerDelay,
  hasIntersectionTriggered,
  isElementScrolledPast,
  isRectInOrAboveViewport,
  shouldRevealImmediately,
} from './scrollRevealLogic.ts';

test('shouldRevealImmediately returns true when reduced motion is preferred or IntersectionObserver is unavailable', () => {
  assert.equal(
    shouldRevealImmediately({
      hasIntersectionObserver: true,
      prefersReducedMotion: false,
    }),
    false
  );
  assert.equal(
    shouldRevealImmediately({
      hasIntersectionObserver: false,
      prefersReducedMotion: false,
    }),
    true
  );
  assert.equal(
    shouldRevealImmediately({
      hasIntersectionObserver: true,
      prefersReducedMotion: true,
    }),
    true
  );
});

test('computeStaggerDelay clamps negative indices and caps maximum delay', () => {
  assert.equal(computeStaggerDelay(-2), 0);
  assert.equal(computeStaggerDelay(0), 0);
  assert.equal(computeStaggerDelay(1, 75, 360), 75);
  assert.equal(computeStaggerDelay(3, 75, 360), 225);
  assert.equal(computeStaggerDelay(10, 75, 360), 360);
});

test('hasIntersectionTriggered detects intersecting or positive-ratio entries', () => {
  assert.equal(
    hasIntersectionTriggered([
      { isIntersecting: false, intersectionRatio: 0 },
    ]),
    false
  );
  assert.equal(
    hasIntersectionTriggered([
      { isIntersecting: false, intersectionRatio: 0 },
      { isIntersecting: true, intersectionRatio: 0.12 },
    ]),
    true
  );
  assert.equal(
    hasIntersectionTriggered([
      { isIntersecting: false, intersectionRatio: 0.05 },
    ]),
    true
  );
});

test('isElementScrolledPast returns true only when element bottom sits above viewport top', () => {
  assert.equal(isElementScrolledPast(-40), true);
  assert.equal(isElementScrolledPast(0), true);
  assert.equal(isElementScrolledPast(120), false);
});

test('isRectInOrAboveViewport detects scrolled-past and in-band rects while keeping below-fold hidden', () => {
  assert.equal(isRectInOrAboveViewport(-200, -40, 900), true);
  assert.equal(isRectInOrAboveViewport(850, 1100, 900), true);
  assert.equal(isRectInOrAboveViewport(890, 1100, 900, 36), false);
  assert.equal(isRectInOrAboveViewport(1200, 1450, 900), false);
});
