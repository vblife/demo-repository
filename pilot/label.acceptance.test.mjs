import assert from 'node:assert/strict';
import { test } from 'node:test';
import { normalizeLabel } from './label.mjs';

test('trims outer whitespace', () => {
  assert.equal(normalizeLabel(' \tAlpha Beta\n '), 'alpha beta');
});

test('collapses runs of internal whitespace into single ASCII spaces', () => {
  assert.equal(normalizeLabel('Alpha\t \nBeta\u00a0Gamma'), 'alpha beta gamma');
});

test('returns an empty string for whitespace-only input', () => {
  assert.equal(normalizeLabel(' \t\n '), '');
});

test('throws a TypeError for non-string input', () => {
  assert.throws(() => normalizeLabel(42), TypeError);
});
