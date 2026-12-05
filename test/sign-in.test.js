const test = require('node:test');
const assert = require('node:assert');

const { validateSignIn } = require('../src/sign-in');

test('empty email returns ["Enter your email address."]', () => {
  assert.deepStrictEqual(validateSignIn({ email: '', password: '12345678' }), [
    'Enter your email address.',
  ]);
});

test('email without @ returns ["Enter a valid email address."]', () => {
  assert.deepStrictEqual(
    validateSignIn({ email: 'userexample.com', password: '12345678' }),
    ['Enter a valid email address.']
  );
});

test('password shorter than 8 returns ["Use at least 8 characters."]', () => {
  assert.deepStrictEqual(
    validateSignIn({ email: 'user@example.com', password: '1234567' }),
    ['Use at least 8 characters.']
  );
});

test('valid email and exactly 8-character password returns []', () => {
  assert.deepStrictEqual(
    validateSignIn({ email: 'user@example.com', password: '12345678' }),
    []
  );
});
