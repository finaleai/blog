import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    section: z.enum(['blog', 'notes']).default('blog'),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    category: z.string().optional(),
    tags: z.array(z.string()).default([]),
    tocDepth: z.union([z.literal(2), z.literal(3)]).default(3),
    showChapterCards: z.boolean().default(true),
    pinned: z.boolean().default(false),
    draft: z.boolean().default(false),
  }).transform(data => ({
    ...data,
    category: data.category?.trim() || (data.section === 'notes' ? '使用方法' : '随笔'),
  })),
});

export const collections = { posts };
