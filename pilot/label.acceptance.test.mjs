import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeLabel } from './label.mjs';

test('trims leading and trailing whitespace', () => {
  assert.equal(normalizeLabel('\t  Example \n'), 'example');
});

test('collapses each run of internal whitespace to one ASCII space', () => {
  assert.equal(normalizeLabel('Alpha  \tBeta\n\u00A0Gamma'), 'alpha beta gamma');
});

test('returns an empty string for whitespace-only input', () => {
  assert.equal(normalizeLabel(' \t\n\u00A0 '), '');
});

test('rejects non-string input', () => {
  assert.throws(() => normalizeLabel(123), TypeError);
});
