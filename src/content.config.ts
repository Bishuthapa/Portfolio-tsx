import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

// One file per project with a detail page at /projects/<file-name>.
// Home-page rows link here when config.ts PROJECTS has href '/projects/<file-name>'.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    stack: z.array(z.string()).default([]),
    status: z.string().optional(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
    private: z.boolean().default(false),
  }),
});

export const collections = { blog, projects };
