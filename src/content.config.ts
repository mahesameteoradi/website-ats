import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const berita = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/berita' }),
  schema: z.object({
    judul: z.string(),
    tanggal: z.string(),
    kategori: z.string(),
    ringkasan: z.string(),
    contoh: z.boolean().default(true),
  }),
});

export const collections = { berita };
