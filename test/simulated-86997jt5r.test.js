const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');

test('change note exists and is labelled as simulated', () => {
  const note = fs.readFileSync("docs/changes/86997jt5r.md", 'utf8');
  assert.match(note, /SIMULATED/);
});
