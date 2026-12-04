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

## Production deployment

Pushes to `main` in `waleion/waleion` run the [deployment workflow](.github/workflows/deploy.yml). It installs the lockfile, runs lint, builds the OpenNext Worker, checks TypeScript and SEO, and tests the packaged site in workerd before publishing. The same workflow can be run manually on `main` from GitHub Actions.

| Setting | Location | Purpose |
| --- | --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | GitHub Actions repository variable | Identifies the Waleion Cloudflare account. |
| `CLOUDFLARE_API_TOKEN` | GitHub Actions repository secret | Grants Workers Scripts edit on the Waleion account and Workers Routes edit and Zone read on `waleion.com`. Only the publish step receives it. |
| `GOOGLE_APPS_SCRIPT_URL` | Production Worker secret | The deployed Apps Script web app URL ending in `/exec`. |
| `CONTACT_WEBHOOK_SECRET` | Production Worker secret and Apps Script project property | Authenticates form writes. Set the same random value in both places. |
| `SPREADSHEET_ID` | Apps Script project property | Identifies the private spreadsheet used by the form receiver. |
| `GOOGLE_SITE_VERIFICATION` | Optional GitHub Actions repository variable | Search Console HTML verification value. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional GitHub Actions repository variable | GA4 web stream ID for consented analytics. |

The production Worker serves [waleion.com](https://waleion.com). The www hostname redirects to the root domain and preserves the path and query. Website routing is defined in [wrangler.jsonc](wrangler.jsonc). Form submissions use the [Google Apps Script receiver](scripts/google-apps-script.js). To rotate a private value, update its secret store and the corresponding receiver property.
