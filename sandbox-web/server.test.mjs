import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderPage } from './server.mjs';

test('the home page links to the settings page', () => {
  const page = renderPage('/');
  assert.equal(page.status, 200);
  assert.match(page.body, /<h1>Home<\/h1>/);
  assert.match(page.body, /href="\/settings"/);
});

test('settings shows the workspace and marks its navigation link', () => {
  const page = renderPage('/settings');
  assert.equal(page.status, 200);
  assert.match(page.body, /<h1>Settings<\/h1>/);
  assert.match(page.body, /href="\/settings" aria-current="page"/);
  assert.match(page.body, /<dt>Name<\/dt><dd>Sandbox<\/dd><dt>Language<\/dt><dd>English<\/dd>/);
});

test('other paths have a 404 response', () => {
  assert.equal(renderPage('/missing').status, 404);
});
