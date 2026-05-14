# Blogger

A personal blog & portfolio site built with [Astro](https://astro.build) — formal, minimal, content‑first.

## Features

- 📝 Blog with MDX, code highlighting, tags & RSS
- 🗂  Portfolio / Projects collection with cover images
- 🌓 Dark mode with no FOUC
- ⚡ Static, zero‑JS by default — deployed via Cloudflare Pages
- 🔍 Sitemap & Open Graph meta out of the box

## Getting Started

```bash
# install deps (first time only)
npm install

# local dev at http://localhost:4321
npm run dev

# production build → dist/
npm run build

# preview the production build locally
npm run preview
```

> Requires Node.js **18.17+** or **20.3+**.

## Project Structure

```
src/
├── components/   shared .astro components
├── content/      content collections
│   ├── blog/     markdown / mdx posts
│   └── projects/ portfolio entries
├── layouts/      page layouts
├── pages/        file‑based routes
├── styles/       global tailwind entry
└── consts.ts     site‑wide constants
```

## Writing a Post

Create `src/content/blog/my-post.md` with the following frontmatter:

```md
---
title: "Hello, world"
description: "A short summary used for SEO and previews."
pubDate: 2026-05-14
tags: ["writing", "intro"]
draft: false
---

Your content here. **Markdown**, [links](https://example.com), and code blocks all work.
```

Set `draft: true` to hide a post from production builds.

## Adding a Project

Create `src/content/projects/my-project.md`:

```md
---
title: "Project Name"
summary: "One‑sentence pitch."
cover: "../../../public/og-default.png"
tags: ["typescript", "astro"]
link: "https://example.com"
repo: "https://github.com/you/repo"
order: 1
featured: true
---

Long‑form description, screenshots, and learnings.
```

## Deployment

See [`DEPLOY.md`](./DEPLOY.md) for the Cloudflare Pages setup.

## License

© 2026. All rights reserved.
