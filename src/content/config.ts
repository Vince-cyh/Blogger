import { defineCollection, z } from 'astro:content';

/**
 * Blog post collection.
 * Files live under src/content/blog/*.{md,mdx}
 */
const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** Optional path to a cover image (under /public or relative). */
    cover: z.string().optional(),
  }),
});

/**
 * Portfolio / projects collection.
 * Files live under src/content/projects/*.{md,mdx}
 */
const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    /** Path under /public, e.g. "/covers/foo.svg" */
    cover: z.string(),
    tags: z.array(z.string()).default([]),
    link: z.string().url().optional(),
    repo: z.string().url().optional(),
    /** Lower numbers come first; ties broken by title. */
    order: z.number().default(0),
    featured: z.boolean().default(false),
    /** When the project was completed / published. */
    date: z.coerce.date().optional(),
  }),
});

export const collections = { blog, projects };
