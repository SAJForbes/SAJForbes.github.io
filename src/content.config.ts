import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Each post lives in src/content/posts/<slug>/index.md (images alongside it),
// or as a single file src/content/posts/<slug>.md. The slug becomes the URL:
// /posts/<slug>/
const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			// Used for search engines/social previews. If omitted, the first
			// paragraph of the post is used instead.
			description: z.string().optional(),
			date: z.coerce.date(),
			updated: z.coerce.date().optional(),
			category: z.string().optional(),
			tags: z.array(z.string()).default([]),
			// Cover image: shown on post lists and in social previews.
			image: image().optional(),
			// Drafts are visible in `npm run dev` but left out of real builds.
			draft: z.boolean().default(false),
		}),
});

export const collections = { posts };
