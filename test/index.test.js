'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { isoWeek } = require('../src/index.js');

test('mid-year week', () => {
  assert.strictEqual(isoWeek(new Date('2026-06-15T12:00:00Z')), 25);
});
