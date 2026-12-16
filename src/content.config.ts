import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, docsSchema } from '@prosefly/astro-theme-lotus/content';
import { categorySlugs, tagSlugs } from './lib/categories';

const lotusSchema = docsSchema();

const docs = defineCollection({
  loader: docsLoader(),
  // Lotus's `extend` option returns only the base type. Extend the Zod schema
  // directly so Astro infers our frontmatter fields as well.
  schema: (context) =>
    lotusSchema(context).extend({
      /** Funnel stage. One per post. See src/lib/categories.ts. */
      category: z.enum(categorySlugs).optional(),
      /** Optional topics. Not used as primary navigation. */
      tags: z.array(z.enum(tagSlugs)).optional(),
      /**
       * Right-rail labels, keyed by heading text or heading slug.
       * Values should be questions. Headings in the article stay as written.
       */
      nav: z.record(z.string(), z.string()).optional(),
      /** Short Q&A rendered after the article, with FAQPage schema. */
      faq: z
        .array(
          z.object({
            question: z.string(),
            answer: z.string(),
          }),
        )
        .optional(),
      /** Extra links in the right rail (posts or product pages). */
      links: z
        .array(
          z.object({
            label: z.string(),
            href: z.string(),
          }),
        )
        .optional(),
      /**
       * Card cover in public/, e.g. /covers/my-post.svg.
       * Omitted covers keep the newspaper icon on listing cards.
       */
      cover: z.string().optional(),
      /** Optional raster OG image override (1200x630 PNG/JPG) in public/ or full https:// URL. */
      ogImage: z.string().optional(),
      /** Optional canonical URL override. */
      canonical: z.string().optional(),
      /** Optional publish / update dates for article metadata & sitemap lastmod. */
      pubDate: z.union([z.string(), z.date()]).optional(),
      updatedDate: z.union([z.string(), z.date()]).optional(),
    }),
});

export const collections = { docs };
