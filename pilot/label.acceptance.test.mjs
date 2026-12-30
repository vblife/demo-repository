import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeLabel } from './label.mjs';

test('trims whitespace from both ends', () => {
  assert.equal(normalizeLabel('\t Mixed Case \n'), 'mixed case');
});

test('collapses runs of internal whitespace into one ASCII space', () => {
  assert.equal(normalizeLabel('One  Two\t\nThree\u00a0Four'), 'one two three four');
});

test('returns an empty string for a whitespace-only label', () => {
  assert.equal(normalizeLabel(' \t\n\u00a0 '), '');
});

test('rejects non-string labels', () => {
  assert.throws(() => normalizeLabel(42), TypeError);
});
