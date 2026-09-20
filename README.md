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

## Architecture notes

- Pages are React Server Components by default; only the contact form and project gallery filter are client components.
- All page content (services, projects, team, navigation, FAQs, legal copy) lives in typed files under `src/content`, ready to be swapped for a CMS/API adapter via the `ContentRepository` contract in `src/types/cms.ts`.
- The visual design system (semantic color tokens, typography scale, motion utilities) is documented in `docs/` and implemented in `src/app/globals.css`.
- Social preview (OG/Twitter) images are generated at build time via `next/og`: one branded card per route, rendered from the shared helper in `src/lib/og.tsx` using the OFL-licensed brand fonts in `src/fonts`.
