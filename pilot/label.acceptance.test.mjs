import assert from 'node:assert/strict';
import { test } from 'node:test';

import { normalizeLabel } from './label.mjs';

test('trims outer whitespace', () => {
  assert.equal(normalizeLabel('\t sandbox label \n'), 'sandbox label');
});

test('collapses each run of internal whitespace into one ASCII space', () => {
  assert.equal(normalizeLabel('sandbox  \tlabel\n\u00a0example'), 'sandbox label example');
});

test('returns an empty string for whitespace-only input', () => {
  assert.equal(normalizeLabel(' \t\n'), '');
});

test('rejects non-string input', () => {
  assert.throws(() => normalizeLabel(123), TypeError);
});
