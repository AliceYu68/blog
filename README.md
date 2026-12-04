# Vectoree Blog

Opinionated writing on AI models, agents, and gateways.

https://blog.vectoree.ai

- Product: https://vectoree.ai
- Docs: https://docs.vectoree.ai

## Latest posts

- [Don't Treat an MCP Gateway as a Security Boundary by Default](https://blog.vectoree.ai/posts/dont-treat-an-mcp-gateway-as-a-security-boundary/)
- [Don't Treat Gemini 4 Live's 0.39-Second Greeting as a Finished Ticket](https://blog.vectoree.ai/posts/gemini-4-live-greeting-is-not-the-ticket/)
- [Don't Hand the Whole Agent to Ergo Just Because the Weights Are Open](https://blog.vectoree.ai/posts/dont-hand-the-whole-agent-to-ergo/)
- [Your Default Model Has a Shutdown Date](https://blog.vectoree.ai/posts/your-default-model-has-a-shutdown-date/)

## Operators: publish a post

1. Copy `ops/post-template.mdx` → `src/content/docs/posts/<slug>.mdx`
2. Fill `title` / `description` / body
3. Open a PR; merge to `main` → GitHub Pages deploys

Do not edit theme or CI for a normal article. See `/writing/` on the site.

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
