# MakeIT4u brand website

Production-ready foundation for the MakeIT4u agency site. Page implementation is intentionally deferred.

The visual principles for future components are documented in [`docs/design-direction.md`](docs/design-direction.md).
The semantic color roles are documented in [`docs/color-system.md`](docs/color-system.md).
The typography system is documented in [`docs/typography-system.md`](docs/typography-system.md).
The spacing and layout system is documented in [`docs/layout-system.md`](docs/layout-system.md).
The theme system is documented in [`docs/theme-system.md`](docs/theme-system.md).
The base component rules are documented in [`docs/ui-primitives.md`](docs/ui-primitives.md).
The motion system is documented in [`docs/motion-system.md`](docs/motion-system.md).
The iconography system is documented in [`docs/iconography-system.md`](docs/iconography-system.md).
The component architecture is documented in [`docs/component-architecture.md`](docs/component-architecture.md).
The service content architecture is documented in [`docs/service-architecture.md`](docs/service-architecture.md).

## Structure

- `src/app` — Next.js application shell and global styles
- `src/components/ui` — small, reusable, accessible UI primitives
- `src/components/layout` — future shared site layout components
- `src/config` — site-wide configuration and metadata
- `src/lib` — framework-agnostic utilities
- `src/services` — future CMS/API adapters
- `src/types` — shared domain and integration contracts

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

Global styles contain the design-token layer, dark-mode token overrides, focus treatment, and reduced-motion support. Tailwind utility classes consume the semantic color and radius tokens.
