import posthog from 'posthog-js';

interface PageMetaPayload {
  site: 'blog';
  page_type: 'home' | 'post' | 'tag' | 'category' | 'about' | 'other';
  post_slug: string;
  post_title: string;
  post_category: string;
  post_tags: string[];
}

declare global {
  interface Window {
    __vectoreeBlogAnalyticsBound?: boolean;
    __vectoreeBlogPostHogReady?: boolean;
    __vectoreeBlogLastPageviewKey?: string;
    __vectoreeBlogReadCleanup?: () => void;
  }
}

const POSTHOG_KEY = import.meta.env.PUBLIC_POSTHOG_KEY || '';
const POSTHOG_HOST = import.meta.env.PUBLIC_POSTHOG_HOST || 'https://us.i.posthog.com';
const ENABLE_IN_DEV = import.meta.env.PUBLIC_POSTHOG_ENABLE_DEV === 'true';

function isTrackingEnabled(): boolean {
  if (!POSTHOG_KEY) return false;
  if (import.meta.env.DEV && !ENABLE_IN_DEV) return false;
  return true;
}

function initPostHogOnce(): boolean {
  if (!isTrackingEnabled()) return false;
  if (window.__vectoreeBlogPostHogReady) return true;

  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    cross_subdomain_cookie: true,
    persistence: 'localStorage+cookie',
    person_profiles: 'identified_only',
    capture_pageview: false,
    capture_pageleave: true,
    autocapture: false,
    disable_session_recording: true,
  });
  window.__vectoreeBlogPostHogReady = true;
  return true;
}

function readPageMeta(): PageMetaPayload {
  const el = document.getElementById('vt-analytics-meta');
  if (el?.textContent) {
    try {
      return JSON.parse(el.textContent) as PageMetaPayload;
    } catch {
      // fall back to pathname heuristic
    }
  }
  const pathname = window.location.pathname;
  const isPost = pathname.startsWith('/posts/') && pathname !== '/posts/' && pathname !== '/posts';
  return {
    site: 'blog',
    page_type: pathname === '/' ? 'home' : isPost ? 'post' : 'other',
    post_slug: isPost ? pathname.slice('/posts/'.length).replace(/\/+$/, '') : '',
    post_title: document.title,
    post_category: '',
    post_tags: [],
  };
}

function capturePageview(meta: PageMetaPayload): void {
  const navKey = `${window.location.pathname}${window.location.search}`;
  if (window.__vectoreeBlogLastPageviewKey === navKey) return;
  window.__vectoreeBlogLastPageviewKey = navKey;

  posthog.capture('$pageview', {
    $current_url: window.location.href,
    site: meta.site,
    page_type: meta.page_type,
    post_slug: meta.post_slug,
    post_title: meta.post_title,
    post_category: meta.post_category,
    post_tags: meta.post_tags,
  });
}

function setupPostReadTracker(meta: PageMetaPayload): void {
  if (window.__vectoreeBlogReadCleanup) {
    window.__vectoreeBlogReadCleanup();
    window.__vectoreeBlogReadCleanup = undefined;
  }

  if (meta.page_type !== 'post' || !meta.post_slug) return;

  const startedAt = Date.now();
  let fired = false;
  let reachedDepth = false;
  let reachedDwell = false;

  const maybeFire = () => {
    if (fired || !reachedDepth || !reachedDwell) return;
    fired = true;
    const readSeconds = Math.max(15, Math.round((Date.now() - startedAt) / 1000));
    posthog.capture('blog_post_read', {
      site: 'blog',
      post_slug: meta.post_slug,
      post_title: meta.post_title,
      post_category: meta.post_category,
      read_seconds: readSeconds,
    });
    cleanup();
  };

  const checkScroll = () => {
    const doc = document.documentElement;
    const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
    const ratio = (window.scrollY + window.innerHeight) / Math.max(1, doc.scrollHeight);
    const depth = doc.scrollHeight <= window.innerHeight ? 1 : Math.max(ratio, window.scrollY / scrollable);
    if (depth >= 0.75) {
      reachedDepth = true;
      maybeFire();
    }
  };

  const timer = window.setTimeout(() => {
    reachedDwell = true;
    checkScroll();
    maybeFire();
  }, 15_000);

  const onScroll = () => checkScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  checkScroll();

  const cleanup = () => {
    window.clearTimeout(timer);
    window.removeEventListener('scroll', onScroll);
  };

  window.__vectoreeBlogReadCleanup = cleanup;
}

function inferCtaPosition(anchor: HTMLAnchorElement): string {
  const explicit = anchor.getAttribute('data-vt-cta-position');
  if (explicit) return explicit;
  if (anchor.classList.contains('vt-header-cta') || anchor.closest('.vt-header-cta, .vt-header-nav')) {
    return 'header';
  }
  if (anchor.closest('.vt-rail-cta')) return 'post_rail';
  if (anchor.closest('header, nav[aria-label*="site" i], .lotus-header')) return 'header';
  if (anchor.closest('footer, .lotus-footer')) return 'footer';
  if (anchor.closest('.vt-home')) return 'home_resources';
  if (anchor.closest('.vt-cta, .vt-cta-row, .vt-pm, .vt-aside')) return 'post_bottom_cta';
  return 'post_inline';
}

function bindGlobalClickListenersOnce(): void {
  if (window.__vectoreeBlogAnalyticsBound) return;
  window.__vectoreeBlogAnalyticsBound = true;

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    const meta = readPageMeta();

    // 1. Share button clicks
    const shareEl = target.closest<HTMLElement>('[data-vt-share-channel]');
    if (shareEl) {
      const channel = shareEl.getAttribute('data-vt-share-channel') || '';
      if (channel) {
        posthog.capture('blog_share_clicked', {
          site: 'blog',
          channel,
          post_slug: shareEl.getAttribute('data-vt-share-slug') || meta.post_slug,
          post_title: shareEl.getAttribute('data-vt-share-title') || meta.post_title,
          post_category: shareEl.getAttribute('data-vt-share-category') || meta.post_category,
        });
      }
      return;
    }

    const anchor = target.closest<HTMLAnchorElement>('a[href]');
    if (!anchor) return;

    // Distinguish editorial placements without copying query strings or link text.
    if (meta.page_type === 'home' && anchor.dataset.home) {
      posthog.capture('blog_home_link_clicked', {
        site: 'blog',
        placement: anchor.dataset.home,
        destination: anchor.hostname + anchor.pathname,
      });
    }

    // Outbound CTA clicks to vectoree.ai
    let parsed: URL;
    try {
      parsed = new URL(anchor.href, window.location.origin);
    } catch {
      return;
    }

    if (parsed.hostname !== 'vectoree.ai' && parsed.hostname !== 'www.vectoree.ai') {
      return;
    }
    if (/^\/(privacy|terms)(\/|$)/i.test(parsed.pathname)) {
      return;
    }

    const ctaLabel = (anchor.textContent || anchor.getAttribute('aria-label') || '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 120);

    posthog.capture('blog_cta_clicked', {
      site: 'blog',
      cta_position: inferCtaPosition(anchor),
      cta_label: ctaLabel,
      target_url: parsed.toString(),
      post_slug: meta.post_slug,
    });
  });

  document.addEventListener('astro:page-load', () => {
    if (!initPostHogOnce()) return;
    const meta = readPageMeta();
    capturePageview(meta);
    setupPostReadTracker(meta);
  });
}

export function bootBlogAnalytics(): void {
  if (!initPostHogOnce()) return;
  bindGlobalClickListenersOnce();
  const meta = readPageMeta();
  capturePageview(meta);
  setupPostReadTracker(meta);
}

bootBlogAnalytics();
