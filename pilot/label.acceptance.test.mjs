import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeLabel } from './label.mjs';

test('trims outer whitespace', () => {
  assert.equal(normalizeLabel('\t sandbox label \n'), 'sandbox label');
});

test('collapses internal whitespace to single ASCII spaces', () => {
  assert.equal(normalizeLabel('sandbox  label\t\nwith\u00a0spaces'), 'sandbox label with spaces');
});

test('returns an empty label for whitespace-only and empty inputs', () => {
  assert.equal(normalizeLabel(' \t\n'), '');
  assert.equal(normalizeLabel(''), '');
});

test('rejects non-string inputs', () => {
  assert.throws(() => normalizeLabel(42), TypeError);
});
