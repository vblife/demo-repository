import assert from 'node:assert/strict';
import test from 'node:test';

import { normalizeLabel } from './label.mjs';

test('trims outer whitespace', () => {
  assert.equal(normalizeLabel(' \tSaNdBoX\n '), 'sandbox');
});

test('collapses internal whitespace to one ASCII space', () => {
  assert.equal(normalizeLabel('SaNdBoX\t\n LaBeL\u00a0  ChEcK'), 'sandbox label check');
});

test('returns an empty string for whitespace-only input', () => {
  assert.equal(normalizeLabel(' \t\n\u00a0'), '');
});

test('rejects non-string input', () => {
  assert.throws(() => normalizeLabel(42), TypeError);
});
