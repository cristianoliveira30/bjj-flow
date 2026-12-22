import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker, { pickLang } from './index.js';

test('pickLang: cookie beats country beats browser', () => {
  assert.equal(pickLang('x=1; lang=en', 'BR', 'pt-BR'), 'en');
  assert.equal(pickLang('', 'BR', 'en-US'), 'pt');
  assert.equal(pickLang('', 'US', 'pt-BR'), 'en');
  assert.equal(pickLang(null, undefined, 'pt-PT,pt;q=0.9'), 'pt');
  assert.equal(pickLang(null, undefined, 'de'), 'en');
});

test('worker: redirects only the root', async () => {
  const env = { ASSETS: { fetch: () => new Response('asset') } };
  const root = await worker.fetch(Object.assign(new Request('https://x.com/'), { cf: { country: 'AO' } }), env);
  assert.equal(root.headers.get('Location'), '/pt/');
  assert.equal(await (await worker.fetch(new Request('https://x.com/en/'), env)).text(), 'asset');
});
