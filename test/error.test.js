const assert = require('node:assert/strict');
const { once } = require('node:events');
const { test } = require('node:test');
const app = require('../app');
const profileModel = require('../models/profileModel');

test('an unexpected model error becomes a generic JSON 500', async (t) => {
  const failure = new Error('Simulated model failure');
  const log = t.mock.method(console, 'error', () => {});
  t.mock.method(profileModel, 'list', () => {
    throw failure;
  });

  const server = app.listen(0, '127.0.0.1');
  t.after(() => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  }));
  await once(server, 'listening');

  const { port } = server.address();
  const response = await fetch(`http://127.0.0.1:${port}/api/profiles`);
  assert.equal(response.status, 500);
  assert.deepEqual(await response.json(), {
    error: { code: 'INTERNAL_ERROR', message: 'An unexpected server error occurred.' },
  });
  assert.equal(log.mock.calls[0].arguments[0], failure);
});
