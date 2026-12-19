# sajforbes.nz

Personal site of Simon Forbes, built with [Astro](https://astro.build) and hosted on
[Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) (static assets).
Migrated from Jekyll (Minimal Mistakes) in December 2026.

## Requirements

- Node.js 22.23+ (24 recommended; see `.node-version`)
- npm (comes with Node)

## Everyday commands

| Command           | What it does                                                                                  |
| ----------------- | --------------------------------------------------------------------------------------------- |
| `npm install`     | Install dependencies (exact versions from `package-lock.json`). Run after cloning or pulling. |
| `npm run dev`     | Local dev server at http://localhost:4321 with live reload. Shows drafts.                     |
| `npm run check`   | Type-check pages, components and post front matter.                                           |
| `npm run build`   | Check, then build the production site into `dist/`. This is what Cloudflare runs.            |
| `npm run preview` | Build, then serve `dist/` with Cloudflare's own runtime at http://localhost:8787.             |
| `npm run deploy`  | Manual deploy from your machine (normally not needed; pushing to GitHub deploys).             |

`npm run dev` is for writing. `npm run preview` is the final check before pushing: it uses the same
runtime as production, so `_redirects`, `_headers` and the 404 page behave exactly as they will live.

## Writing a post

Create a folder in `src/content/posts/` named after the URL you want, with an `index.md` inside and
any images next to it:

```
src/content/posts/my-new-post/
  index.md
  chart.png
```

```markdown
---
title: "My new post"
date: 2026-12-20
description: "One sentence for search engines and social previews (optional)."
tags: ["Language learning", "Data"]
image: "./chart.png" # optional cover image
draft: true # optional: hidden from the live site until removed
---

Text here. Images: ![Alt text](./chart.png)
```

It will appear at `/posts/my-new-post/`. Images are resized and converted to WebP automatically.

## Deploying

Pushing to `main` on GitHub triggers a Cloudflare Workers Build (`npm run build`, then
`npx wrangler deploy`). Pushing any other branch creates a preview URL instead of changing the
live site.

## Project layout

```
public/            Copied as-is: favicon, robots.txt, _redirects, _headers
src/consts.ts      Site title, navigation, social links, analytics ID
src/content/posts/ Blog posts
src/pages/         One file per page (about.md, contact.astro, …)
src/layouts/       Page templates
src/components/    Header, footer, post list, etc.
src/styles/        Global CSS
wrangler.jsonc     Cloudflare configuration
```
