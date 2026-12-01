import { defineMiddleware } from 'astro:middleware';
import { getCollection, type CollectionEntry } from 'astro:content';
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_ORIGIN,
  buildVectoreeAppUrl,
  classifyPathname,
  findContentFileForPathname,
  getGitCommitDateForFile,
  isVectoreeMainHost,
  normalizeCanonicalUrl,
  resolveOgImageUrl,
} from './lib/seo';

interface ExtendedDocData {
  title?: string;
  description?: string;
  cover?: string;
  ogImage?: string;
  canonical?: string;
  pubDate?: string | Date;
  updatedDate?: string | Date;
  category?: string;
  tags?: string[];
}

let docsByPathPromise: Promise<Map<string, CollectionEntry<'docs'>>> | undefined;

function getDocsByPath(): Promise<Map<string, CollectionEntry<'docs'>>> {
  if (!docsByPathPromise) {
    docsByPathPromise = getCollection('docs').then((entries) => {
      const map = new Map<string, CollectionEntry<'docs'>>();
      for (const entry of entries) {
        const rawId = entry.id.replace(/\.(md|mdx)$/i, '');
        const clean = rawId === 'index' ? '/' : `/${rawId.replace(/\/index$/, '')}/`;
        map.set(clean, entry);
      }
      return map;
    });
  }
  return docsByPathPromise;
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatDateIso(value: string | Date | undefined): string | undefined {
  if (!value) return undefined;
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  const str = String(value).trim();
  return str || undefined;
}

function rewriteVectoreeLinks(html: string, contentTag: string): string {
  return html.replace(/<a\b([^>]*?)>/gi, (fullMatch, rawAttrs: string) => {
    const hrefMatch = rawAttrs.match(/\bhref=(["'])([^"']+)\1/i);
    if (!hrefMatch) return fullMatch;

    const quote = hrefMatch[1];
    const href = hrefMatch[2];
    if (!isVectoreeMainHost(href)) return fullMatch;

    const updatedHref = buildVectoreeAppUrl(href, contentTag);
    let attrs = rawAttrs.replace(hrefMatch[0], `href=${quote}${escapeAttr(updatedHref)}${quote}`);

    // Strip noreferrer while preserving noopener so document.referrer reaches vectoree.ai
    const relMatch = attrs.match(/\brel=(["'])([^"']*)\1/i);
    if (relMatch) {
      const tokens = relMatch[2]
        .split(/\s+/)
        .map((t) => t.trim())
        .filter((t) => t && t.toLowerCase() !== 'noreferrer');
      if (!tokens.some((t) => t.toLowerCase() === 'noopener')) {
        tokens.unshift('noopener');
      }
      attrs = attrs.replace(relMatch[0], `rel=${relMatch[1]}${tokens.join(' ')}${relMatch[1]}`);
    }

    return `<a${attrs}>`;
  });
}

function fixBreadcrumbBlogItem(html: string, siteOrigin: string): string {
  // Lotus currently emits the first post URL as the "Blog" breadcrumb item.
  // Normalize any {"@type":"ListItem","position":2,"name":"Blog","item":".../posts/<slug>/"} to ".../posts/".
  const escapedOrigin = siteOrigin.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    `("name"\\s*:\\s*"Blog"\\s*,\\s*"item"\\s*:\\s*")${escapedOrigin}/posts/[^"]+(")`,
    'g',
  );
  return html.replace(pattern, `$1${siteOrigin}/posts/$2`);
}

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const contentType = response.headers.get('content-type') ?? '';
  if (!contentType.includes('text/html')) {
    return response;
  }

  const pathname = context.url.pathname;
  if (pathname.startsWith('/games/') || pathname === '/404' || pathname === '/404.html') {
    return response;
  }

  const html = await response.text();
  if (!html.includes('</head>')) {
    return new Response(html, { status: response.status, headers: response.headers });
  }

  const siteOrigin = (context.site ? String(context.site) : SITE_ORIGIN).replace(/\/+$/, '');
  const normalizedPath =
    pathname === '/' ? '/' : `/${pathname.replace(/^\/+|\/+$/g, '')}/`;

  const docsMap = await getDocsByPath();
  const entry = docsMap.get(normalizedPath);
  const entryData = entry?.data as ExtendedDocData | undefined;
  const { page_type, post_slug } = classifyPathname(normalizedPath);

  const canonicalUrl = normalizeCanonicalUrl(
    normalizedPath,
    siteOrigin,
    entryData?.canonical,
  );
  const title = entryData?.title ? `${entry.data.title} | ${SITE_NAME}` : SITE_NAME;
  const ogTitle = entryData?.title ?? SITE_NAME;
  const description = entryData?.description ?? SITE_DESCRIPTION;
  const ogType = page_type === 'post' ? 'article' : 'website';
  const ogImage = resolveOgImageUrl(
    { ogImage: entryData?.ogImage, cover: entryData?.cover },
    siteOrigin,
  );

  let publishedTime = formatDateIso(entryData?.pubDate);
  if (!publishedTime && page_type === 'post') {
    const contentFile = findContentFileForPathname(normalizedPath);
    if (contentFile) {
      publishedTime = getGitCommitDateForFile(contentFile);
    }
  }

  const headTags: string[] = [];
  if (!/<link\b[^>]*\brel=["']canonical["']/i.test(html)) {
    headTags.push(`<link rel="canonical" href="${escapeAttr(canonicalUrl)}">`);
  }
  if (!/<meta\b[^>]*\bproperty=["']og:type["']/i.test(html)) {
    headTags.push(`<meta property="og:type" content="${escapeAttr(ogType)}">`);
  }
  if (!/<meta\b[^>]*\bproperty=["']og:site_name["']/i.test(html)) {
    headTags.push(`<meta property="og:site_name" content="${escapeAttr(SITE_NAME)}">`);
  }
  if (!/<meta\b[^>]*\bproperty=["']og:title["']/i.test(html)) {
    headTags.push(`<meta property="og:title" content="${escapeAttr(ogTitle)}">`);
  }
  if (!/<meta\b[^>]*\bproperty=["']og:description["']/i.test(html)) {
    headTags.push(`<meta property="og:description" content="${escapeAttr(description)}">`);
  }
  if (!/<meta\b[^>]*\bproperty=["']og:url["']/i.test(html)) {
    headTags.push(`<meta property="og:url" content="${escapeAttr(canonicalUrl)}">`);
  }
  if (!/<meta\b[^>]*\bproperty=["']og:image["']/i.test(html)) {
    headTags.push(`<meta property="og:image" content="${escapeAttr(ogImage)}">`);
    headTags.push(`<meta property="og:image:width" content="1200">`);
    headTags.push(`<meta property="og:image:height" content="630">`);
  }
  if (
    page_type === 'post' &&
    publishedTime &&
    !/<meta\b[^>]*\bproperty=["']article:published_time["']/i.test(html)
  ) {
    headTags.push(
      `<meta property="article:published_time" content="${escapeAttr(publishedTime)}">`,
    );
  }
  if (!/<meta\b[^>]*\bname=["']twitter:card["']/i.test(html)) {
    headTags.push(`<meta name="twitter:card" content="summary_large_image">`);
  }
  if (!/<meta\b[^>]*\bname=["']twitter:title["']/i.test(html)) {
    headTags.push(`<meta name="twitter:title" content="${escapeAttr(title)}">`);
  }
  if (!/<meta\b[^>]*\bname=["']twitter:description["']/i.test(html)) {
    headTags.push(`<meta name="twitter:description" content="${escapeAttr(description)}">`);
  }
  if (!/<meta\b[^>]*\bname=["']twitter:image["']/i.test(html)) {
    headTags.push(`<meta name="twitter:image" content="${escapeAttr(ogImage)}">`);
  }

  let out = html;
  if (headTags.length > 0) {
    out = out.replace('</head>', `${headTags.join('\n')}\n</head>`);
  }

  out = fixBreadcrumbBlogItem(out, siteOrigin);
  out = rewriteVectoreeLinks(out, post_slug || page_type);

  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(out, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
