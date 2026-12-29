import test from 'node:test';
import assert from 'node:assert/strict';
import { setVibration, vibrateLanding } from '../js/core/haptics.js';

test('getaran hanya berjalan bila didukung, diaktifkan, dan gerak tidak dibatasi', () => {
  const calls = [];
  const device = { vibrate: (ms) => { calls.push(ms); return true; } };
  setVibration(true);
  assert.equal(vibrateLanding(device, false), true);
  assert.equal(calls.length, 1);
  assert.equal(vibrateLanding(device, true), false);
  assert.equal(vibrateLanding({}, false), false);
  setVibration(false);
  assert.equal(vibrateLanding(device, false), false);
  assert.equal(calls.length, 1);
  setVibration(true);
});
