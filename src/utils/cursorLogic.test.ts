import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyCursorTarget,
  shouldEnableCustomCursor,
} from './cursorLogic';

test('classifyCursorTarget identifies buttons, tabs, links, text inputs, and default elements', () => {
  assert.equal(classifyCursorTarget(null), 'default');
  assert.equal(classifyCursorTarget({ tagName: 'DIV' }), 'default');
  assert.equal(classifyCursorTarget({ tagName: 'BUTTON' }), 'button');
  assert.equal(classifyCursorTarget({ tagName: 'SPAN', role: 'tab' }), 'button');
  assert.equal(classifyCursorTarget({ tagName: 'A' }), 'link');
  assert.equal(classifyCursorTarget({ tagName: 'TEXTAREA' }), 'text');
  assert.equal(
    classifyCursorTarget({ tagName: 'INPUT', type: 'email' }),
    'text'
  );
  assert.equal(
    classifyCursorTarget({ tagName: 'SPAN', hasInteractiveAncestor: 'link' }),
    'link'
  );
  assert.equal(
    classifyCursorTarget({ tagName: 'SVG', hasInteractiveAncestor: 'button' }),
    'button'
  );
});

test('classifyCursorTarget honors explicit data-cursor hint overrides', () => {
  assert.equal(
    classifyCursorTarget({ tagName: 'DIV', cursorHint: 'button' }),
    'button'
  );
  assert.equal(
    classifyCursorTarget({ tagName: 'BUTTON', cursorHint: 'default' }),
    'default'
  );
});

test('shouldEnableCustomCursor only enables on fine pointer environments', () => {
  assert.equal(shouldEnableCustomCursor(true, false), true);
  assert.equal(shouldEnableCustomCursor(false, false), false);
  assert.equal(shouldEnableCustomCursor(true, true), false);
});
