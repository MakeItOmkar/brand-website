# MakeIT4u brand website

Production-ready marketing site for the MakeIT4u agency, built with Next.js App Router, TypeScript, and Tailwind CSS 4 in a synthetic neo-noir visual language.

## Structure

- `src/app` — routes (home, services, work, about, process, contact, legal), plus `loading.tsx`, `error.tsx`, `not-found.tsx`, `sitemap.ts`, `robots.ts`
- `src/app/services/[slug]` — dynamic service detail pages
- `src/app/work/[slug]` — dynamic project case-study pages
- `src/app/legal/[slug]` — dynamic privacy / terms pages
- `src/components/ui` — small, reusable, accessible UI primitives
- `src/components/layout` — shared site header/footer and layout primitives
- `src/components/sections` — composed page sections (e.g. filterable project gallery)
- `src/components/forms` — client-side form components
- `src/content` — typed, UI-independent content data (services, projects, navigation, etc.)
- `src/types` — shared domain and integration contracts
- `src/config` — site-wide configuration and metadata
- `src/lib` — framework-agnostic utilities
- `src/services` — future CMS/API adapters
- `docs` — design system documentation (color, typography, layout, motion, components)

## Commands

```bash
npm install
npm run dev        # local development
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run build      # production build
npm start          # serve the production build
```

## Environment variables

Copy `.env.example` to `.env.local` and adjust as needed:

- `NEXT_PUBLIC_SITE_URL` — public base URL used for canonical URLs, Open Graph metadata, sitemap, and robots.
- `MONGODB_URI`, `MONGODB_DB` — server-only MongoDB Atlas connection and database used for visitor events and rate limits.
- `RATE_LIMIT_SECRET` — long random server-only secret used to pseudonymize request identities for short-lived rate-limit keys.
- `ANALYTICS_RETENTION_DAYS` — visitor-event TTL from 30 to 730 days (default 395).
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, `SMTP_TO` — server-side inquiry notification settings.
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEETS_SPREADSHEET_ID`, `GOOGLE_SHEETS_SHEET_NAME` — service-account credentials and destination spreadsheet. Share the spreadsheet with the service-account email and store private-key newlines as `\n` in `.env.local`.

Create `.env.local` from `.env.example`; never commit credentials. The contact route sends inquiries to Sheets and SMTP in parallel. If either integration accepts an inquiry, the form is acknowledged and the user is told which delivery was incomplete; if both fail, the form retains its values and allows a retry. Contact data is not written to MongoDB. Ensure the deployment proxy overwrites `x-forwarded-for` or provides `x-real-ip`, since those headers are used only to create HMAC-protected rate-limit buckets.

Analytics are opt-in and can be declined or changed from the persistent **Privacy choices** control. Only page paths, origin-only referrers, allowlisted UTM fields, coarse browser/OS/device categories, selected CTA IDs, timestamps, and session-scoped random IDs are sent. Events expire automatically according to `ANALYTICS_RETENTION_DAYS`; rate-limit records contain only short-lived HMAC keys.

## Architecture notes

- Pages are React Server Components by default; only the contact form and project gallery filter are client components.
- All page content (services, projects, team, navigation, FAQs, legal copy) lives in typed files under `src/content`, ready to be swapped for a CMS/API adapter via the `ContentRepository` contract in `src/types/cms.ts`.
- The visual design system (semantic color tokens, typography scale, motion utilities) is documented in `docs/` and implemented in `src/app/globals.css`.
- Social preview (OG/Twitter) images are generated at build time via `next/og`: one branded card per route, rendered from the shared helper in `src/lib/og.tsx` using the OFL-licensed brand fonts in `src/fonts`.
