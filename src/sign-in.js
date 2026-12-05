function validateSignIn({ email, password }) {
  const errors = [];

  if (email === '') {
    errors.push('Enter your email address.');
  } else if (!email.includes('@')) {
    errors.push('Enter a valid email address.');
  }

  if (password.length < 8) {
    errors.push('Use at least 8 characters.');
  }

  return errors;
}

module.exports = {
  validateSignIn,
};
