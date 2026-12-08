import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { categoryBySlug, type CategorySlug } from '../lib/categories';
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  findContentFileForPathname,
  getGitCommitDateForFile,
} from '../lib/seo';

interface PostFields {
  title?: string;
  description?: string;
  draft?: boolean;
  category?: string;
  pubDate?: string | Date;
  sidebar?: { order?: number };
  order?: number;
}

function contentId(id: string): string {
  return id.replace(/\\/g, '/').replace(/\.(md|mdx)$/i, '');
}

function toDate(value: string | Date | undefined): Date | undefined {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return value;
  if (typeof value === 'string' && value.trim()) {
    const parsed = new Date(value.trim());
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return undefined;
}

/** Git commit day for a post, the same source the sitemap uses. Never "now". */
function gitPubDate(pathname: string): Date | undefined {
  const file = findContentFileForPathname(pathname);
  const day = file ? getGitCommitDateForFile(file) : undefined;
  if (!day) return undefined;
  const parsed = new Date(`${day}T00:00:00.000Z`);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export async function GET(context: APIContext) {
  if (!context.site) {
    throw new Error('astro.config.ts site is required to build the RSS feed.');
  }

  const posts = (await getCollection('docs'))
    .flatMap((entry) => {
      const id = contentId(entry.id);
      if (!id.startsWith('posts/') || id === 'posts/index') return [];
      const data = entry.data as PostFields;
      if (data.draft && import.meta.env.PROD) return [];

      const slug = id.slice('posts/'.length);
      const link = `/posts/${slug}/`;
      const category = categoryBySlug(data.category as CategorySlug | undefined);
      return [
        {
          title: data.title ?? slug,
          description: data.description,
          link,
          pubDate: toDate(data.pubDate) ?? gitPubDate(link),
          categories: category ? [category.label] : undefined,
          order: data.sidebar?.order ?? data.order ?? Number.POSITIVE_INFINITY,
        },
      ];
    })
    .sort((a, b) => {
      const aTime = a.pubDate?.getTime() ?? 0;
      const bTime = b.pubDate?.getTime() ?? 0;
      if (aTime !== bTime) return bTime - aTime;
      if (a.order !== b.order) return a.order - b.order;
      return a.title.localeCompare(b.title);
    });

  return rss({
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    site: context.site,
    trailingSlash: true,
    customData: '<language>en</language>',
    items: posts.map(({ title, description, link, pubDate, categories }) => ({
      title,
      link,
      ...(description ? { description } : {}),
      ...(pubDate ? { pubDate } : {}),
      ...(categories ? { categories } : {}),
    })),
  });
}
