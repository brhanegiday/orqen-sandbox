const test = require('node:test');
const assert = require('node:assert');

const { formatDuration } = require('../src/duration');

test('formats zero seconds', () => {
  assert.strictEqual(formatDuration(0), '0s');
});

test('formats minutes and seconds', () => {
  assert.strictEqual(formatDuration(65), '1m 5s');
});

test('formats exact hours and omits zero parts', () => {
  assert.strictEqual(formatDuration(3600), '1h');
});

test('formats hours, minutes, and seconds', () => {
  assert.strictEqual(formatDuration(3725), '1h 2m 5s');
});

test('does not convert hours to days', () => {
  assert.strictEqual(formatDuration(90000), '25h');
});

test('floors decimal seconds', () => {
  assert.strictEqual(formatDuration(59.9), '59s');
});

test('throws RangeError for negative, NaN, and infinities', () => {
  assert.throws(() => formatDuration(-1), RangeError);
  assert.throws(() => formatDuration(NaN), RangeError);
  assert.throws(() => formatDuration(Infinity), RangeError);
  assert.throws(() => formatDuration(-Infinity), RangeError);
});

test('throws TypeError for non-number inputs', () => {
  assert.throws(() => formatDuration('1'), TypeError);
  assert.throws(() => formatDuration(null), TypeError);
  assert.throws(() => formatDuration(undefined), TypeError);
  assert.throws(() => formatDuration({}), TypeError);
});
