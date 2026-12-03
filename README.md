# Spr1te76's Blog

Personal blog of **Spr1te76 (RRz.)**, built with [Astro](https://astro.build) in a clean Cactus / AstroPaper minimalist style and hosted on GitHub Pages.

- **Site**: https://spr1te76.github.io

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start local dev server (http://localhost:4321)
npm run build    # Build static site into ./dist
npm run preview  # Preview built site locally
```

## Adding Posts

Create a Markdown (`.md` or `.mdx`) file in `src/content/blog/`:

```markdown
---
title: "Post Title"
description: "Short summary"
pubDate: 2026-12-03
tags: ["Web-Security", "Code-Audit"]
featured: false
draft: false
---
```

Push to `main` to trigger automatic GitHub Pages deployment via GitHub Actions.
