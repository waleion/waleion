# Waleion

Global Software Studio. Waleion’s Next.js website runs on Cloudflare Workers using OpenNext.

[Production setup and form configuration](docs/CLOUDFLARE.md) · [SEO audit and route inventory](docs/SEO.md)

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
| `RESEND_API_KEY` | Apps Script project property | Sending-only key for `notify.waleion.com`. |
| `SPREADSHEET_ID` | Apps Script project property | Identifies the private spreadsheet used by the form receiver. |
| `GOOGLE_SITE_VERIFICATION` | Optional GitHub Actions repository variable | Search Console HTML verification value. |
| `NEXT_PUBLIC_GTM_CONTAINER_ID` | Optional build override | Defaults to the Waleion production container. Preview builds disable collection. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional build override | Defaults to the Waleion web stream. Used when a visitor withdraws analytics consent. |

The production Worker serves [waleion.com](https://waleion.com). The www hostname redirects to the root domain and preserves the path and query. Website routing is defined in [wrangler.jsonc](wrangler.jsonc). Form submissions use the [Google Apps Script receiver](scripts/google-apps-script.js). To rotate a private value, update its secret store and the corresponding receiver property.


### Project enquiry notifications

Install the repository’s `scripts/google-apps-script.js` in the existing Waleion receiver. Set its `RESEND_API_KEY` Script Property and run `installEnquiryNotifications` as the owner. Update the existing web app deployment to the saved version. The time trigger runs the current saved script once a minute.

Each new enquiry is saved to the Leads sheet with a notification ID. The trigger emails hello.waleion@gmail.com from enquiries@notify.waleion.com. Reply goes to the enquirer. The contact form requires a name, work email, company, phone, project budget and project message. The phone calling code determines the budget currency. India (+91) uses INR and all other codes use USD. The receiver saves the selected range in the trailing **Budget** column of **Leads** and includes it in both the HTML and plain-text notifications. Historical dollar ranges retain their original values. Existing leads and data-rights requests are excluded.

The Leads tab records the send status and Resend email ID. An accepted receipt means Resend accepted the message. Use the ID in Resend to check delivery or bounces. Temporary failures retry with the same idempotency key. For rows marked **needs review**, inspect the failure detail and Resend logs before requeuing to avoid duplicate mail.

Run `node --test scripts/test-enquiry-email.mjs` for isolated receiver, rendering and retry tests.


For a live localhost contact-form test, set `WALEION_DEV_LIVE_ENQUIRIES=true` in `.env.development.local` and run `npm run dev`. With the private form settings unset, a valid submission from localhost is sent through the production contact endpoint. It creates a real lead labelled **Local contact form** and emails the Waleion team. The confirmation stays on localhost. For isolated testing with a separate Sheets receiver, configure the private form settings instead.

### Post-meeting feedback

Use `https://waleion.com/meeting-thank-you` in meeting follow-ups or as a booking provider’s post-meeting link. The contact form keeps its own `/thank-you` destination. The public feedback link accepts a rating alone. Attendees may add a comment, name, or email.

For individual invitations, pass the booking system’s **per-attendee, per-meeting UUID** as `invitee_uuid` in the fragment or query. Retries and repeat visits with the same UUID share one submission. Do not use a shared event UUID for multiple attendees. On the generic link a browser remembers its submission for twelve hours. “Rate another meeting” starts a separate response. To prefill optional details, pass URL-encoded `name` and `email` in the URL fragment, alongside the UUID, so identity fields stay out of server request URLs.

The existing Apps Script receiver stores feedback in **Leads**, with source **Meeting Feedback**, the comment in **Message**, and a numeric **Meeting rating** column. Its existing Resend queue notifies the studio. Deploy the matching Apps Script version on the existing web app when updating the receiver. The meeting page uses the same private settings and optional local forwarding as the contact form.
