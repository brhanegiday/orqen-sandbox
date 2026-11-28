const test = require('node:test');
const assert = require('node:assert');
const { greet } = require('../src/greet');

test('sandbox works', () => assert.strictEqual(1 + 1, 2));

test('greet returns expected greeting', () => {
  assert.strictEqual(greet('Sam'), 'Hello, Sam!');
});
