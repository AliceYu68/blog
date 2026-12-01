import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export const SITE_ORIGIN = 'https://blog.vectoree.ai';
export const DEFAULT_OG_IMAGE_PATH = '/og-default.png';
export const SITE_NAME = 'Vectoree Blog';
export const SITE_DESCRIPTION =
  'Product updates, guides, and notes from Vectoree — model gateway, CLI, and agent-native cloud.';

export type BlogPageType = 'home' | 'post' | 'tag' | 'category' | 'about' | 'other';

export interface PageClassification {
  page_type: BlogPageType;
  post_slug: string;
}

export function classifyPathname(pathname: string): PageClassification {
  const clean = pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
  if (clean === '/') {
    return { page_type: 'home', post_slug: '' };
  }
  if (clean.startsWith('/posts/') && clean !== '/posts') {
    const slug = clean.slice('/posts/'.length).replace(/\/+$/, '');
    return { page_type: 'post', post_slug: slug };
  }
  if (clean === '/posts') {
    return { page_type: 'category', post_slug: '' };
  }
  if (clean.startsWith('/tags/')) {
    return { page_type: 'tag', post_slug: '' };
  }
  if (clean === '/about') {
    return { page_type: 'about', post_slug: '' };
  }
  return { page_type: 'other', post_slug: '' };
}

/**
 * Always returns an https:// canonical URL with trailing slash and no query/hash.
 */
export function normalizeCanonicalUrl(
  pathname: string,
  site?: URL | string,
  override?: string,
): string {
  const base = (site ? String(site) : SITE_ORIGIN).replace(/\/+$/, '');
  if (override) {
    try {
      const parsed = new URL(override, `${base}/`);
      parsed.search = '';
      parsed.hash = '';
      if (!parsed.pathname.endsWith('/')) {
        parsed.pathname += '/';
      }
      return parsed.toString();
    } catch {
      // fall through to pathname
    }
  }
  let cleanPath = pathname.replace(/\/index\.html$/, '/');
  if (!cleanPath.startsWith('/')) cleanPath = `/${cleanPath}`;
  if (!cleanPath.endsWith('/')) cleanPath = `${cleanPath}/`;
  return `${base}${cleanPath}`;
}

/**
 * Resolves a raster OG image URL (never .svg). Falls back to /og-default.png.
 */
export function resolveOgImageUrl(
  options: { ogImage?: string; cover?: string },
  site?: URL | string,
): string {
  const base = (site ? String(site) : SITE_ORIGIN).replace(/\/+$/, '');
  const isRaster = (value: string) => /\.(png|jpe?g|webp)$/i.test(value.split('?')[0] ?? '');

  const candidate =
    options.ogImage && isRaster(options.ogImage)
      ? options.ogImage
      : options.cover && isRaster(options.cover)
        ? options.cover
        : DEFAULT_OG_IMAGE_PATH;

  if (/^https?:\/\//i.test(candidate)) {
    return candidate;
  }
  return `${base}${candidate.startsWith('/') ? candidate : `/${candidate}`}`;
}

export type ShareChannel = 'x' | 'linkedin' | 'copy_link';

export function buildShareUrl(pageUrl: string, channel: ShareChannel, postSlug: string): string {
  try {
    const parsed = new URL(pageUrl);
    const sourceMap: Record<ShareChannel, string> = {
      x: 'x',
      linkedin: 'linkedin',
      copy_link: 'share_copy',
    };
    const mediumMap: Record<ShareChannel, string> = {
      x: 'social_share',
      linkedin: 'social_share',
      copy_link: 'copy_link',
    };
    parsed.searchParams.set('utm_source', sourceMap[channel]);
    parsed.searchParams.set('utm_medium', mediumMap[channel]);
    parsed.searchParams.set('utm_campaign', 'blog_share');
    if (postSlug) {
      parsed.searchParams.set('utm_content', postSlug);
    }
    return parsed.toString();
  } catch {
    return pageUrl;
  }
}

export function isVectoreeMainHost(href: string): boolean {
  try {
    const parsed = new URL(href);
    return parsed.hostname === 'vectoree.ai' || parsed.hostname === 'www.vectoree.ai';
  } catch {
    return false;
  }
}

export function buildVectoreeAppUrl(href: string, contentTag: string): string {
  if (!isVectoreeMainHost(href)) return href;
  try {
    const parsed = new URL(href);
    if (/^\/(privacy|terms)(\/|$)/i.test(parsed.pathname)) {
      return href;
    }
    if (!parsed.searchParams.has('utm_source')) {
      parsed.searchParams.set('utm_source', 'blog');
    }
    if (!parsed.searchParams.has('utm_medium')) {
      parsed.searchParams.set('utm_medium', 'referral');
    }
    if (!parsed.searchParams.has('utm_campaign')) {
      parsed.searchParams.set('utm_campaign', 'blog_to_app');
    }
    if (!parsed.searchParams.has('utm_content') && contentTag) {
      parsed.searchParams.set('utm_content', contentTag);
    }
    return parsed.toString();
  } catch {
    return href;
  }
}

const gitDateCache = new Map<string, string | undefined>();

/**
 * Returns the real git commit date (YYYY-MM-DD) for a content file, or undefined.
 * Never fabricates build time.
 */
export function getGitCommitDateForFile(relPath: string, repoRoot = process.cwd()): string | undefined {
  const key = `${repoRoot}::${relPath}`;
  if (gitDateCache.has(key)) return gitDateCache.get(key);

  const abs = path.join(repoRoot, relPath);
  if (!fs.existsSync(abs)) {
    gitDateCache.set(key, undefined);
    return undefined;
  }

  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', relPath], {
      cwd: repoRoot,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    const valid = /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : undefined;
    gitDateCache.set(key, valid);
    return valid;
  } catch {
    gitDateCache.set(key, undefined);
    return undefined;
  }
}

export function findContentFileForPathname(
  pathname: string,
  repoRoot = process.cwd(),
): string | undefined {
  const clean = pathname.replace(/\/index\.html$/, '/').replace(/^\/+|\/+$/g, '');
  const candidates =
    clean === ''
      ? ['src/content/docs/index.mdx', 'src/content/docs/index.md']
      : [
          `src/content/docs/${clean}.mdx`,
          `src/content/docs/${clean}.md`,
          `src/content/docs/${clean}/index.mdx`,
          `src/content/docs/${clean}/index.md`,
        ];

  for (const rel of candidates) {
    if (fs.existsSync(path.join(repoRoot, rel))) {
      return rel;
    }
  }
  return undefined;
}

export function getLatestPostGitDate(repoRoot = process.cwd()): string | undefined {
  const cacheKey = `${repoRoot}::__latest_post__`;
  if (gitDateCache.has(cacheKey)) return gitDateCache.get(cacheKey);
  try {
    const out = execFileSync(
      'git',
      ['log', '-1', '--format=%cs', '--', 'src/content/docs/posts'],
      {
        cwd: repoRoot,
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'ignore'],
      },
    ).trim();
    const valid = /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : undefined;
    gitDateCache.set(cacheKey, valid);
    return valid;
  } catch {
    gitDateCache.set(cacheKey, undefined);
    return undefined;
  }
}
