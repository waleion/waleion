# Waleion

Global Software Studio. Waleion’s Next.js website runs on Cloudflare Workers using OpenNext.


## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4 + CSS Variables + shadcn/ui
- Framer Motion · GSAP · Lenis
- React Three Fiber · Drei
- React Hook Form · Zod
- Geist Sans / Geist Mono

## Getting started

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/           # Routes, metadata, SEO
  components/
    ui/          # Design-system primitives (shadcn + custom)
    layout/      # Shell, container, section, providers
    sections/    # Page sections
    cards/       # Card compositions
    buttons/     # Composite buttons
    navigation/  # Nav primitives
    animations/  # Motion wrappers
    icons/       # Brand / product icons
  lib/           # Utils, SEO, fonts, animations, validations
  hooks/         # Lenis, media query, mounted
  styles/        # Design tokens
  constants/     # Site + navigation config
  types/         # Shared TypeScript types
  data/          # Structured content
public/          # Static assets
```

## Scripts

| Command         | Description            |
| --------------- | ---------------------- |
| `npm run dev`   | Dev server (Turbopack) |
| `npm run build` | Production build       |
| `npm run start` | Start production server|
| `npm run lint`  | ESLint                 |
| `npm run typecheck` | TypeScript checks |
| `npm run seo:check` | Validate built pages, links, metadata, sitemap and icons |
| `npm run cf:build` | Build the production Worker and static assets |
| `npm run cf:dry-run` | Package locally with Wrangler |
| `npm run cf:test` | Run packaged route, asset and form checks in workerd |
| `npm run cf:preview` | Start the local Wrangler preview |
| `npm run cf:check` | Check the running local preview over HTTP |
| `npm run cf:deploy` | Deploy the verified artifact after authorization |
