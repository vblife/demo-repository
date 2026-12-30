import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeLabel } from './label.mjs';

test('trims outer whitespace', () => {
  assert.equal(normalizeLabel('\t  sandbox label \n'), 'sandbox label');
});

test('collapses internal whitespace to one ASCII space', () => {
  assert.equal(normalizeLabel('sandbox \t\n\u00a0 label'), 'sandbox label');
});

test('returns an empty string for a whitespace-only label', () => {
  assert.equal(normalizeLabel(' \t\n\u00a0 '), '');
});

test('rejects non-string input', () => {
  assert.throws(() => normalizeLabel(123), TypeError);
});
