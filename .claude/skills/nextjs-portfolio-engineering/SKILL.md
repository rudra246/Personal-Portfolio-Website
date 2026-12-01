---
name: nextjs-portfolio-engineering
description: Engineering conventions for the portfolio's Next.js App Router + TypeScript + Tailwind codebase — component boundaries, data files, images, fonts, metadata and build checks. Use when creating files, structuring components or verifying the build.
---

# Next.js portfolio engineering

## Architecture
- `app/page.tsx` only composes section components. Each section lives in `components/sections/`.
- Server components by default. `"use client"` only for interactive islands (ID card, nav menu, mascot reactions, reveal wrappers).
- All copy and personal facts live in typed files under `data/`. Unknown facts are typed placeholders (e.g. `email: null`) and the UI hides anything null — never render a broken link or button.
- `projects` stays an empty typed array until real projects exist.
- Sections use stable ids (`home`, `about`, `experience`, `skills`, `work`, `side-quests`, `contact`) so they can become routes later.

## Assets
- `next/image` for every raster image with explicit sizes; only the hero image gets `priority`.
- Fonts via `next/font/google` (Fredoka, DM Sans, Space Mono) exposed as CSS variables. No CSS `@import` fonts.
- Never upload personal images to external services.

## Metadata
Metadata API in `app/layout.tsx`: title, description, Open Graph, theme colour, `lang="en"`. No fake structured data.

## Dependencies
Allowed: next, react, tailwindcss, motion, lucide-react, React Bits components copied as source. Anything else needs a stated reason.

## Before reporting a stage done
- [ ] `npm run lint` passes
- [ ] `npm run build` passes (includes type check)
- [ ] Page renders with no console errors
- [ ] Checked at 375px, 768px, 1280px, 1600px widths
