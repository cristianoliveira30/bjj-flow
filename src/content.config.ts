import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Data ids and values are Portuguese on purpose: BJJ's technical language is Portuguese.
const texto = z.object({ pt: z.string().min(1), en: z.string().min(1) });

export const papel = z.enum(['cima', 'baixo', 'atacante', 'defensor', 'neutro']);
export const modalidade = z.enum(['kimono', 'sem-kimono', 'ambos']);

const controls = defineCollection({
  loader: file('src/content/controls.yaml'),
  schema: z.object({
    tipo: z.enum(['pegada', 'gancho', 'trava', 'underhook', 'overhook', 'pressao', 'amarracao']),
    modalidade,
    nome: texto,
  }),
});

const positions = defineCollection({
  loader: glob({ pattern: '*.yaml', base: 'src/content/positions' }),
  schema: z.object({
    nome: texto,
    pai: reference('positions').optional(),
    categoria: z.enum(['em-pe', 'guarda', 'meia-guarda', 'entrelacamento', 'tartaruga', 'controle', 'costas']),
    modalidade: modalidade.default('ambos'),
    apelidos: z.array(z.string()).default([]),
    // dominancia: 0 (perdendo) a 10 (finalizando), drives the "dominance ladder" visuals
    papeis: z.partialRecord(papel, z.object({ dominancia: z.number().int().min(0).max(10) })),
    controles_definidores: z.array(reference('controls')).default([]),
    descricao: texto.optional(),
  }),
});

// "posicao/papel", e.g. "guarda-fechada/baixo"; existence is checked in src/lib/graph.ts
const estado = z.string().regex(/^[a-z0-9-]+\/[a-z]+$/, 'use "posicao/papel"');

const passo = z.object({ texto, detalhe: texto.optional(), erro: texto.optional() });

const techniques = defineCollection({
  loader: glob({ pattern: '*.yaml', base: 'src/content/techniques' }),
  schema: z
    .object({
      nome: texto,
      tipo: z.enum([
        'raspagem', 'passagem', 'finalizacao', 'fuga', 'queda', 'puxada',
        'transicao', 'pegada-costas', 'reposicao', 'inversao',
      ]),
      faixa_minima: z.enum(['branca', 'azul', 'roxa', 'marrom', 'preta']).default('branca'),
      apelidos: z.array(z.string()).default([]),
      finalizacao: z
        .object({
          tipo: z.enum(['estrangulamento', 'chave', 'compressao']),
          alvo: z.enum(['pescoco', 'ombro', 'cotovelo', 'punho', 'joelho', 'tornozelo', 'calcanhar', 'panturrilha']),
        })
        .optional(),
      transicoes: z
        .array(
          z.object({
            id: z.string(),
            modalidade: modalidade.default('ambos'),
            de: estado,
            para: estado.nullable(), // null = luta acaba (finalização)
            pontos: z.number().int().min(0).default(0),
            exige: z.array(reference('controls')).default([]),
            passos: z.array(passo).optional(), // overrides the technique's passos
          }),
        )
        .min(1),
      passos: z.array(passo).default([]),
      contras: z.array(reference('techniques')).default([]),
      encadeia: z.array(reference('techniques')).default([]),
      midia: z.object({ video: z.string().optional(), animacao: z.string().optional() }).default({}),
      descricao: texto.optional(),
    })
    .superRefine((t, ctx) => {
      const isSub = t.tipo === 'finalizacao';
      if (isSub !== !!t.finalizacao)
        ctx.addIssue({ code: 'custom', message: '"finalizacao" is required only (and always) for tipo finalizacao' });
      for (const tr of t.transicoes)
        if ((tr.para === null) !== isSub)
          ctx.addIssue({ code: 'custom', message: `transicao ${tr.id}: "para: null" only for finalizacao` });
    }),
});

export const collections = { controls, positions, techniques };
