# Publishing and development

Operator notes for the Vectoree blog. The public catalog is the repository [README](../README.md) and https://blog.vectoree.ai.

## Publish a post

1. Copy `ops/post-template.mdx` → `src/content/docs/posts/<slug>.mdx`
2. Fill `title` / `description` / body
3. Open a PR; merge to `main` → GitHub Pages deploys
4. After the post is live, publish a GitHub Release on [VectoreeAI/blog](https://github.com/VectoreeAI/blog/releases) so Watch → Custom → Releases notifies subscribers:
   - **Title:** the post `title`
   - **Tag:** the post slug. Git tags cannot contain spaces or characters such as `:`, `?`, or `*`, so the slug is the tag and the release title carries the post title.
   - **Body:** the live URL `https://blog.vectoree.ai/posts/<slug>/` and the frontmatter `description`

Deep essays prefer postmortems, architecture comparisons, and multi-model routing pain over empty concepts or pure announcements; new posts should link the [agent templates](https://github.com/VectoreeAI/awesome-ai-agents-templates), https://vectoree.ai, and https://docs.vectoree.ai.

The RSS feed at https://blog.vectoree.ai/rss.xml is built from `src/content/docs/posts/*.mdx` on that deploy. `posts/index.mdx` is the listing page and is not an item. There is no feed file to edit, and CI does not create the Release.

After a post lands on `main`, `scripts/sync-readme.mjs` refreshes the published-post count and the follow-along tutorials table in the repository README. Run `node scripts/sync-readme.mjs` locally, or `node scripts/sync-readme.mjs --check` to fail when those blocks are stale.

Do not edit theme or CI for a normal article. The on-site guide is https://blog.vectoree.ai/writing/.

## Develop

```sh
pnpm install
pnpm dev
```

```sh
pnpm build
pnpm preview
```

## Deploy

GitHub Actions (`.github/workflows/site.yml`) builds with pnpm and publishes to
GitHub Pages. Enable Pages → Source: **GitHub Actions**, then set custom domain
`blog.vectoree.ai` (CNAME file is already in `public/`).

`https://vectoree.ai/blog` should 301 to https://blog.vectoree.ai (Cloudflare on the app zone).

DNS, certificates, brand files, and the path redirect are in [DEPLOY.md](DEPLOY.md).

Source theme: [Astro Theme Lotus](https://astro.build/themes/details/lotus/).

## Layout

```text
src/content/docs/
  index.mdx          Splash homepage (curated StartPaths; full list on /posts/)
  about.mdx
  writing.mdx
  posts/             ← day-to-day publishing
theme.config.json    Nav, footer, search
astro.config.ts      site = https://blog.vectoree.ai
```

`docs/github-social-preview.jpg` is the intended GitHub repository Social preview (Settings → General → Social preview); AliceYu68 Maintain cannot upload it via API.
