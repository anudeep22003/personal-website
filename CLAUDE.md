# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A static personal website built with React + TypeScript + Vite and deployed to Cloudflare:
- **Core Stack**: React 19, TypeScript, Vite 7, React Router v7, Tailwind CSS v4, shadcn/ui
- **Blog Content**: Static Markdown files with YAML frontmatter in `src/content/blog/`, bundled at build time via `import.meta.glob` and `front-matter`
- **Deployment**: Static site output in `./dist` deployed to Cloudflare (`wrangler.toml`)

## Development Commands

```bash
npm install        # Install dependencies
npm run dev        # Start development server with HMR
npm run build      # TypeScript compilation + Vite production build
npm run lint       # ESLint with TypeScript support
npm run preview    # Preview production build locally
```

## Architecture Overview

- **Router-based SPA**: Uses React Router v7 (`createBrowserRouter`) with nested layouts in `src/router.tsx`
- **Layout System**: `RootLayout` in `src/Layout.tsx` provides consistent navigation
- **Routes**: `/`, `/resume`, `/about`, `/history`, `/blog`, `/blog/:slug`
- **Path Alias**: `@/` maps to `src/` (configured in `vite.config.ts` and `tsconfig.app.json`)
- **Blog Loader**: `src/lib/blog.ts` parses `src/content/blog/*.md` at build time and exports `getAllPosts()` and `getPostBySlug(slug)`
- **Markdown Rendering**: `src/components/MarkdownRenderer.tsx` handles GFM, syntax highlighting, and Mermaid diagrams

## Adding a New Blog Post

Create a `.md` file in `src/content/blog/<slug>.md` with YAML frontmatter:

```markdown
---
title: "Post Title"
publish_date: 2025-08-16
description: "Short summary"
tags:
  - ai
  - engineering
draft: false
---

Post content here...
```

Posts with `draft: true` are hidden from the `/blog` listing.

## Code Quality Standards

- ESLint with TypeScript, React Hooks, and React Refresh rules
- Strict TypeScript configuration split between `tsconfig.app.json` and `tsconfig.node.json`
- Run `npm run lint` and `npm run build` before committing changes
