import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/articles' }),
  schema: () =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.string(),
      category: z.string(),
      emoji: z.string().optional().default('📘'),
      readTime: z.string().optional(),
      author: z.string().optional().default('Md. Merajul Islam'),
      keywords: z.union([z.string(), z.array(z.string())]).optional(),
      image: z.string().optional(),
      dateModified: z.string().optional(),
      authorRole: z.string().optional().default('Internal Audit Professional'),
      authorUrl: z.string().optional().default('https://quickfincalc.com/about'),
      canonical: z.string().optional(),
      calculatorSlug: z.string().optional(),
      relatedCalculators: z.array(z.string()).optional(),
    }),
});

export const collections = { articles };
