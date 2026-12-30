import { defineConfig } from 'astro/config';
import lotus from '@prosefly/astro-theme-lotus';
import sitemap from '@astrojs/sitemap';
import {
  findContentFileForPathname,
  getGitCommitDateForFile,
  getLatestPostGitDate,
} from './src/lib/seo';

// Custom domain blog.vectoree.ai → base must be '/'
export default defineConfig({
  site: 'https://blog.vectoree.ai',
  base: '/',
  integrations: [
    lotus({
      components: {
        Assistant: './src/components/lotus/Analytics.astro',
        HeaderNavbar: './src/components/lotus/HeaderNavbar.astro',
        PageAside: './src/components/lotus/PageAside.astro',
        PageMeta: './src/components/lotus/PageMeta.astro',
      },
    }),
    sitemap({
      filter: (page) => !page.endsWith('/rss.xml'),
      serialize(item) {
        try {
          const { pathname } = new URL(item.url);
          const clean = pathname.replace(/\/+$/, '') || '/';
          let lastmod: string | undefined;

          if (clean === '/' || clean === '/posts') {
            lastmod = getLatestPostGitDate();
          } else {
            const contentFile = findContentFileForPathname(pathname);
            if (contentFile) {
              lastmod = getGitCommitDateForFile(contentFile);
            }
          }

          if (lastmod) {
            return { ...item, lastmod };
          }
        } catch {
          // leave lastmod unset when URL cannot be mapped to a real content date
        }
        return item;
      },
    }),
  ],
});
