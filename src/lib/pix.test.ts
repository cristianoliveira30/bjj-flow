import { test } from 'node:test';
import assert from 'node:assert/strict';
import { brCode, crc16 } from './pix.ts';

test('crc16 matches a code issued by a bank', () => {
  // public sample from the BCB manual (key 123e4567-e12b-12d1-a456-426655440000, "Fulano de Tal", BRASILIA)
  const s = '00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-4266554400005204000053039865802BR5913Fulano de Tal6008BRASILIA62070503***6304';
  assert.equal(crc16(s), '1D3D');
});

test('brCode: fields, lengths and CRC', () => {
  const c = brCode('+5591981270277', 'The BJJ Flow', 'São Paulo');
  assert.match(c, /^000201/);
  assert.ok(c.includes('0114+5591981270277'));
  assert.ok(c.includes('5912The BJJ Flow6009Sao Paulo'));
  assert.equal(c.slice(-4), crc16(c.slice(0, -4)));
});
