import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sideScore } from './score.ts';

test('sideScore: each fighter keeps their own points across switches', () => {
  const start = { via: null };
  const sw = { via: null, switched: true };
  const pts = (n: number) => ({ via: { pts: n } });
  assert.equal(sideScore([start]), 0);
  assert.equal(sideScore([start, pts(6), pts(4)]), 10);
  assert.equal(sideScore([start, pts(6), sw]), 0);
  assert.equal(sideScore([start, pts(6), sw, pts(2)]), 2);
  assert.equal(sideScore([start, pts(6), sw, pts(2), sw]), 6);
});
