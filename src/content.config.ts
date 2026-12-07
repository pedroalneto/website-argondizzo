import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const cartao = z.object({ titulo: z.string(), texto: z.string() });

/** Textos da página inicial. A fonte é docs/conteudo-home.md (texto aprovado) + blueprint, seção 4.1. */
const paginas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/paginas' }),
  schema: z.object({
    titulo: z.string(),
    descricao: z.string(),
    hero: z.object({
      sobretitulo: z.string(),
      h1Linha1: z.string(),
      h1Linha2: z.string(),
      subtitulo: z.string(),
      confianca: z.array(z.string()),
    }),
    projetos: z.object({ sobretitulo: z.string(), titulo: z.string(), texto: z.string(), cartoes: z.array(cartao) }),
    porQueFomento: z.object({
      titulo: z.string(),
      cartoes: z.array(cartao),
      // TODO(Pedro): nota datada opcional (blueprint 4.1, item 3). Só publicar com link oficial da fonte.
      nota: z.object({ texto: z.string(), fonteUrl: z.url() }).optional(),
    }),
    servicos: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      cartoes: z.array(cartao),
      modalidadesTitulo: z.string(),
      modalidades: z.array(cartao.extend({ href: z.string() })),
      modalidadesNota: z.string(),
      botao: z.string(),
    }),
    diferenciais: z.object({ sobretitulo: z.string(), titulo: z.string(), itens: z.array(cartao) }),
    metodo: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      passos: z.array(cartao),
      exemplo: z.object({ titulo: z.string(), texto: z.string() }),
      link: z.string(),
    }),
    paraQuem: z.object({
      titulo: z.string(),
      segmentos: z.array(z.string()),
      fazSentidoTitulo: z.string(),
      fazSentido: z.array(z.string()),
      talvezNaoTitulo: z.string(),
      talvezNao: z.array(z.string()),
      talvezNaoNota: z.string(),
    }),
    sobre: z.object({
      sobretitulo: z.string(),
      titulo: z.string(),
      paragrafos: z.array(z.string()),
      linkLinkedin: z.string(),
      linkTrajetoria: z.string(),
    }),
    faq: z.object({ sobretitulo: z.string(), titulo: z.string() }),
    contato: z.object({ sobretitulo: z.string(), titulo: z.string(), texto: z.string() }),
  }),
});

/** Perguntas frequentes da página inicial (uma por arquivo; a resposta é o corpo). */
const faq = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faq' }),
  schema: z.object({ pergunta: z.string(), ordem: z.number() }),
});

/** Casos de clientes. Só aparecem com published: true, que depende de autorização escrita. */
const casos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/casos' }),
  schema: z.object({
    published: z.boolean().default(false),
    empresa: z.string(),
    desafio: z.string(),
    trabalho: z.string(),
    estagio: z.string(),
    resultado: z.string().optional(),
    autorizacao: z.string().describe('Referência do documento de autorização escrita'),
  }),
});

export const collections = { paginas, faq, casos };
