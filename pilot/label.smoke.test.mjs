import assert from 'node:assert/strict';
import { test } from 'node:test';

import { normalizeLabel } from './label.mjs';

test('lowercases a mixed-case label', () => {
  assert.equal(normalizeLabel('SaNdBoX LaBeL'), 'sandbox label');
});
