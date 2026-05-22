import assert from 'node:assert/strict';
import test from 'node:test';

import { buildGreeting } from './server.js';

test('builds a friendly response', () => {
  assert.deepEqual(buildGreeting('Sahil'), {
    service: 'devsecops-starter-lab',
    message: 'hello, Sahil'
  });
});

test('falls back to friend when the name is blank', () => {
  assert.equal(buildGreeting('   ').message, 'hello, friend');
});

test('limits long names before returning them', () => {
  const result = buildGreeting('a'.repeat(80));

  assert.equal(result.message, `hello, ${'a'.repeat(40)}`);
});
