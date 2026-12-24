# BJJ Flow

**[Português](#português) · [English](#english)**

---

## Português

**O jiu-jitsu é mais lógico do que parece.** O BJJ Flow mostra a arte suave como um mapa: as **posições são estados** (guarda fechada por baixo, montada por cima, costas…) e as **técnicas são os caminhos** entre eles. Uma raspagem leva da guarda para a montada, uma passagem leva da guarda para o 100kg, e uma finalização encerra a luta.

Com isso, dá para responder perguntas que todo faixa branca faz: *"estou na meia-guarda por baixo, o que eu posso fazer daqui?"* ou *"como eu chego nas costas partindo da guarda?"*

### O que tem no site

- **27 posições e 83 técnicas**, com e sem kimono, cada uma com passo a passo, detalhes que fazem a diferença e erros comuns.
- **Ataque e defesa lado a lado:** cada técnica mostra como fazer e como se defender, incluindo as fugas, raspagens e passagens que tiram você da posição.
- **Mais de 230 trechos de vídeo** de professores brasileiros e estrangeiros, cortados no minuto exato da técnica (com legenda em inglês na versão em inglês).
- **Explorador interativo:** escolha uma posição e "jogue" a luta, transição por transição.
- **Fundamentos:** a teoria por trás do jogo, faixas e idades da IBJJF, tipos de pegada, boas práticas, o que não fazer e a história do jiu-jitsu.
- **Bilíngue:** português e inglês. Os nomes das técnicas ficam em português, a língua do jiu-jitsu.

### Contribua

Falta alguma técnica, algum detalhe está errado ou você conhece um vídeo melhor? [Abra uma issue](https://github.com/cristianoliveira30/bjj-flow/issues/new) contando o que é (o minuto do vídeo ajuda muito). Não precisa saber programar.

Quem programa: o conteúdo fica em `src/content/` em arquivos YAML, um por técnica e por posição, e é validado no build (uma referência quebrada ou um minuto de vídeo inválido impede o deploy).

### Apoie

O projeto é gratuito e sem anúncios. Uma ⭐ no repositório já ajuda bastante a ele chegar a mais gente.

---

## English

**Jiu-jitsu is more logical than it looks.** BJJ Flow shows the gentle art as a map: **positions are states** (closed guard bottom, mount top, back control…) and **techniques are the paths** between them. A sweep takes you from guard to mount, a pass from guard to side control, and a submission ends the fight.

That makes it possible to answer the questions every white belt asks: *"I'm on the bottom of half guard, what can I do from here?"* or *"how do I get to the back from closed guard?"*

### What's on the site

- **27 positions and 83 techniques**, gi and no-gi, each with step-by-step instructions, the details that matter and common mistakes.
- **Offense and defense side by side:** every technique shows how to do it and how to defend it, including the escapes, sweeps and passes that get you out of the position.
- **Over 230 video clips** from Brazilian and international instructors, cut to the exact minute of the technique (with English captions on the English site).
- **Interactive explorer:** pick a position and "play" the fight, one transition at a time.
- **Fundamentals:** the theory behind the game, IBJJF belts and ages, grip types, good practices, what never to do, and the history of jiu-jitsu.
- **Bilingual:** English and Portuguese. Technique names stay in Portuguese, the language of jiu-jitsu.

### Contribute

Is a technique missing, a detail wrong, or do you know a better video? [Open an issue](https://github.com/cristianoliveira30/bjj-flow/issues/new) and describe it (the video timestamp helps a lot). No coding needed.

For developers: content lives in `src/content/` as YAML files, one per technique and per position, and is validated at build time (a broken reference or an invalid video timestamp blocks the deploy).

### Support

The project is free and ad-free. A ⭐ on the repository already helps it reach more people.

---

## Development

Astro (static output), GSAP + Lenis, TypeScript. Content data in Portuguese, code in English.

```sh
pnpm install
pnpm dev      # local server
pnpm test     # unit tests (graph rules, video times, root language redirect)
pnpm check    # types and missing translations
pnpm build    # static site in dist/ (fails on invalid content)
```

**Deploy**
- **Cloudflare Workers** (`wrangler.jsonc`): serves `dist/` and runs `worker/index.js` only on `/`, which redirects to `/pt/` or `/en/` by saved choice, country, then browser language. Build command `pnpm test && pnpm check && pnpm build`, deploy command `npx wrangler deploy`.
- **Docker** (any static host): `docker build -t bjj-flow . && docker run -p 8080:80 bjj-flow` (nginx; the root picks the language in the browser).

Pending content decisions are tracked in [docs/PENDENCIAS.md](docs/PENDENCIAS.md).
