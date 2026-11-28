import test from 'node:test';
import assert from 'node:assert/strict';
import { getNextTheme, isThemeMode, resolveInitialTheme } from './themeLogic';

test('isThemeMode accepts only light and dark strings', () => {
  assert.equal(isThemeMode('light'), true);
  assert.equal(isThemeMode('dark'), true);
  assert.equal(isThemeMode('system'), false);
  assert.equal(isThemeMode(null), false);
});

test('resolveInitialTheme prioritizes persisted storage over OS preference', () => {
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('LIGHT', true), 'light');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(undefined, false), 'light');
  assert.equal(resolveInitialTheme('invalid', true), 'dark');
});

test('getNextTheme alternates cleanly between light and dark', () => {
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
});
