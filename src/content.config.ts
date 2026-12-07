import { defineCollection, reference, z } from 'astro:content';
import { glob } from 'astro/loaders';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      fullTitle: z.string().optional(),
      category: z.string(),
      place: z.string(),
      period: z.string().optional(),
      summary: z.string(),
      funding: z.string().optional(),
      partners: z.array(z.string()).default([]),
      award: z.string().optional(),
      order: z.number(),
      cover: image(),
      coverAlt: z.string(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      publication: reference('publicaciones').optional(),
    }),
});

const publicaciones = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publicaciones' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      type: z.string(),
      territory: z.string(),
      year: z.number().optional(),
      summary: z.string(),
      funding: z.string().optional(),
      order: z.number(),
      cover: image(),
      coverAlt: z.string(),
      hero: image().optional(),
      heroAlt: z.string().optional(),
      url: z.string().url().optional(),
      project: reference('proyectos').optional(),
    }),
});

export const collections = { proyectos, publicaciones };
