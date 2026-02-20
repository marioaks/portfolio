# Mario Aksiyote's Portfolio

A modern, performant portfolio website built with **Astro 5**, **TypeScript**, and **vanilla CSS**.

## 🚀 Features

- **Zero JavaScript by default** — Pure Astro components for lightning-fast page loads
- **Type-safe content** — MDX content collections with TypeScript schemas
- **Modern CSS** — CSS custom properties, `@layer`, and no framework dependencies
- **Dark mode** — System preference detection with manual toggle
- **SEO optimized** — JSON-LD structured data, sitemap, and meta tags
- **Accessible** — Semantic HTML, focus states, and reduced motion support
- **Optimized images** — Automatic WebP conversion and responsive sizing

## 📁 Project Structure

```
src/
├── components/
│   ├── content/       # Project cards, grids
│   ├── layout/        # Navbar, Footer, ThemeToggle
│   ├── mdx/           # MDX components (Img, Video, etc.)
│   ├── ui/            # Reusable UI components
│   └── SEO.astro      # SEO meta tags and JSON-LD
├── content/
│   ├── projects/      # Project case studies (MDX)
│   └── blog/          # Blog posts (MDX)
├── layouts/
│   ├── Base.astro     # HTML shell with head tags
│   ├── Page.astro     # Standard page with nav/footer
│   └── Post.astro     # Project/blog post layout
├── lib/
│   ├── constants.ts   # Site metadata
│   └── utils.ts       # Helper functions
├── pages/
│   ├── index.astro    # Home page
│   ├── work.astro     # Projects list
│   ├── about.astro    # About page
│   ├── contact.astro  # Contact page
│   ├── 404.astro      # Not found page
│   └── [slug].astro   # Dynamic project pages
└── styles/
    ├── global.css     # CSS imports
    ├── reset.css      # CSS reset
    ├── tokens.css     # Design tokens (colors, spacing, etc.)
    ├── fonts.css      # @font-face declarations
    ├── typography.css # Type styles
    └── utilities.css  # Utility classes
```

## 🛠️ Development

### Prerequisites

- Node.js 20+
- npm 10+

### Commands

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:4321)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run all checks (typecheck, lint, format)
npm run check

# Individual checks
npm run typecheck    # TypeScript type checking
npm run lint         # ESLint
npm run lint:fix     # ESLint with auto-fix
npm run format       # Prettier formatting
npm run format:check # Check formatting

# Clean build artifacts
npm run clean
```

## 📝 Adding Content

### New Project

1. Create a folder in `src/content/projects/`
2. Add `index.mdx` with frontmatter:

```mdx
---
name: 'Project Name'
description: 'Brief description for cards'
title: 'Full Title'
subtitle: 'Longer description'
date: 2024-01-15
order: 1
thumbnail: ./media/thumbnail.png
company: 'Company Name'
collaborators:
  - Person 1
  - Person 2
categories:
  - product-design
  - data-visualization
---

import Img from '@/components/mdx/Img.astro';
import myImage from './media/image.png';

<Img src={myImage} alt="Description" />

Your content here...
```

### MDX Components

- `<Img src={} alt="" caption="" />` — Optimized image
- `<Video src="" title="" />` — YouTube/Vimeo embed
- `<FlexImages>` — Side-by-side images
- `<Wrap>` — Text wrapping around image
- `<Divider />` — Horizontal rule

## 🎨 Styling

Design tokens are in `src/styles/tokens.css`:

```css
:root {
  --color-primary: #0051f2;
  --color-text: #1a1a1a;
  --font-body-sans: 'Sohne', system-ui, sans-serif;
  --space-md: 3rem;
  /* ... */
}
```

Dark mode overrides use `[data-theme="dark"]` selector.

## 🚀 Deployment

Build the static site:

```bash
npm run build
```

Output is in `dist/`. Deploy to any static host:

- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages

## 📄 License

MIT © Mario Aksiyote
