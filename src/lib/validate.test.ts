import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validate, type Control, type Position, type Technique } from './validate.ts';
import { normalize } from './text.ts';

// Minimal fixtures: only the fields validate() reads.
const pos = (id: string, pai?: string) =>
  ({ id, data: { papeis: { cima: {}, baixo: {} }, pai: pai ? { id: pai } : undefined, videos: [] } }) as unknown as Position;
const tech = (id: string, de: string, para: string, videos: { youtube: string; inicio: string; transicao?: string }[] = []) =>
  ({ id, data: { transicoes: [{ id: `${id}-1`, de, para, modalidade: 'ambos', exige: [] }], midia: { videos } } }) as unknown as Technique;
const none: Control[] = [];

test('valid content has no problems', () => {
  assert.deepEqual(validate([pos('a'), pos('b', 'a')], [tech('t', 'a/baixo', 'b/cima', [{ youtube: 'x', inicio: '0:01', transicao: 't-1' }])], none), []);
});

test('unknown state', () => {
  const p = validate([pos('a')], [tech('t', 'a/baixo', 'nada/cima')], none);
  assert.equal(p.length, 1);
  assert.match(p[0], /"nada" não existe/);
});

test('parent cycle A→B→A', () => {
  const p = validate([pos('a', 'b'), pos('b', 'a')], [], none);
  assert.ok(p.some((s) => s.includes('ciclo')), String(p));
});

test('video.transicao typo', () => {
  const p = validate([pos('a')], [tech('t', 'a/baixo', 'a/cima', [{ youtube: 'x', inicio: '0:01', transicao: 't-9' }])], none);
  assert.match(p.join(), /"t-9" não existe/);
});

test('normalize: accent- and case-insensitive', () => {
  assert.equal(normalize('Mata-Leão'), 'mata-leao');
  assert.equal(normalize('Chave de Braço'), 'chave de braco');
});
