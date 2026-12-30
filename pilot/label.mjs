export function normalizeLabel(text) {
  if (typeof text !== 'string') {
    throw new TypeError('Expected a string label');
  }

  return text.trim().replace(/\s+/g, ' ').toLowerCase();
}
