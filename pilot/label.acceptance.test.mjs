import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeLabel } from './label.mjs';

test('trims outer whitespace', () => {
  assert.equal(normalizeLabel('\t Sandbox Label \n'), 'sandbox label');
});

test('collapses runs of internal whitespace into a single space', () => {
  assert.equal(normalizeLabel('Sandbox   Label'), 'sandbox label');
});

test('collapses a tab and newline between words into a single space', () => {
  assert.equal(normalizeLabel('Sandbox\t\nLabel'), 'sandbox label');
});

test('returns an empty string for a whitespace-only label', () => {
  assert.equal(normalizeLabel('   '), '');
});

test('rejects non-string input', () => {
  assert.throws(() => normalizeLabel(42), TypeError);
});
