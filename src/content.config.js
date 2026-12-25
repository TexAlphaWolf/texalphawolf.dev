// Raccolta "notes": gli articoli del blog, in Markdown.
// Un file per lingua: src/content/notes/<it|en|de>/<slug>.md
// I file che iniziano con "_" (come _template.md) vengono ignorati.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string().min(3).max(110),
    description: z.string().min(20).max(200),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // stessa chiave nelle traduzioni dello stesso articolo (per il selettore di lingua)
    translationKey: z.string().optional(),
    draft: z.boolean().default(false)
  })
});

export const collections = { notes };
