# Publishing and development

Operator notes for the Vectoree blog. The public catalog is the repository [README](../README.md) and https://blog.vectoree.ai.

## Publish a post

1. Copy `ops/post-template.mdx` → `src/content/docs/posts/<slug>.mdx`
2. Fill `title` / `description` / body
3. Open a PR; merge to `main` → GitHub Pages deploys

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
  index.mdx          Splash homepage
  about.mdx
  writing.mdx
  posts/             ← day-to-day publishing
theme.config.json    Nav, footer, search
astro.config.ts      site = https://blog.vectoree.ai
```
