import { test } from 'node:test';
import assert from 'node:assert/strict';
import { escapesAgainst, opponentStates } from './defense.ts';

test('opponentStates: other role, or itself when alone', () => {
  assert.deepEqual(opponentStates('montada/cima', ['cima', 'baixo']), ['montada/baixo']);
  assert.deepEqual(opponentStates('em-pe/neutro', ['neutro']), ['em-pe/neutro']);
});

test('escapesAgainst: escape, sweep and pass exits of the defender, unique', () => {
  const tr = [
    { de: 'montada/baixo', tecnica: 'upa' },
    { de: 'montada/baixo', tecnica: 'upa' },
    { de: 'montada/baixo', tecnica: 'fuga-cotovelo-joelho' },
    { de: 'montada/baixo', tecnica: 'algum-ataque' }, // not an escape type
    { de: 'montada/baixo', tecnica: 'raspagem-y' }, // a sweep also gets you out
    { de: 'montada/cima', tecnica: 'reposicao-x' }, // attacker's side
  ];
  const tipo = (id: string) => ({ upa: 'fuga', 'fuga-cotovelo-joelho': 'fuga', 'reposicao-x': 'reposicao', 'raspagem-y': 'raspagem' })[id] ?? 'finalizacao';
  assert.deepEqual(escapesAgainst('armlock', [{ de: 'montada/cima' }], tr, () => ['cima', 'baixo'], tipo), ['upa', 'fuga-cotovelo-joelho', 'raspagem-y']);
});
