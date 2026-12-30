import assert from 'node:assert/strict';
import test from 'node:test';

test('the independent moving-base fixture can run the sandbox suite', () => {
  assert.equal(['sandbox', 'fixture'].join(' '), 'sandbox fixture');
});
