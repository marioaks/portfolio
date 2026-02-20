import { defineCollection, z } from 'astro:content';

/**
 * Base schema shared by all content types
 */
const baseContentSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  draft: z.boolean().default(false),
});

/**
 * Projects Collection
 * Case studies and portfolio pieces
 */
const projects = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    baseContentSchema.extend({
      // Display name (short title for cards)
      name: z.string(),
      // Longer subtitle for detail pages
      subtitle: z.string(),
      // Order for sorting (lower = first)
      order: z.number(),
      // Thumbnail image for cards
      thumbnail: image(),
      // Project type for display (Article, Product, Art Project, etc.)
      projectType: z.string().default('Project'),
      // Company/client name
      company: z.string().optional(),
      // Team members
      collaborators: z.array(z.string()).optional(),
      // Categories for filtering
      categories: z.array(z.string()),
      // Embedded images referenced in MDX
      embeddedImages: z.array(image()).optional(),
      // Hide from listings
      hidden: z.boolean().default(false),
    }),
});

/**
 * Blog Collection
 * Articles and writing (for future use)
 */
const blog = defineCollection({
  type: 'content',
  schema: ({ image }) =>
    baseContentSchema.extend({
      // Cover image
      cover: image().optional(),
      // Tags for categorization
      tags: z.array(z.string()).optional(),
      // Reading time (can be auto-calculated)
      readingTime: z.number().optional(),
    }),
});

export const collections = {
  projects,
  blog,
};
