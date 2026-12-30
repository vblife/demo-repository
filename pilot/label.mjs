export function normalizeLabel(text) {
  if (typeof text !== 'string') {
    throw new TypeError('Label must be a string');
  }

  return text.trim().replace(/\s+/g, ' ').toLowerCase();
}
