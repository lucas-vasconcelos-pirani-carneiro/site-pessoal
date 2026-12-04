import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';

const cNotes = defineCollection({
  loader: glob({
    base: './src/content/c/anotacoes',
    pattern: '*.md',
    generateId: ({ entry }: { entry: string }) => entry
      .replace(/\.md$/i, '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase(),
  }),
});

export const collections = { cNotes };
