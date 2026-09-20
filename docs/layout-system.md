# MakeIT4u layout system

The layout system employs a **Fluid Grid** logic within a fixed-width container. Vertical rhythm follows a strict **8px base unit**. Larger sections favor generous spacing to allow content to breathe, mimicking the "infinite void" brand concept.

## Containers

| Token | Width | Use |
| --- | --- | --- |
| `--container-narrow` | 42rem / 672px | Focused reading, forms, and concise statements. |
| `--container-content` | 64rem / 1024px | Default page content. |
| `--container-wide` | 80rem / 1280px | Editorial compositions and wide visual content. |

`Container` applies the shared fluid `--page-gutter` (20-64px) and defaults to the content width.

## Grid

- **Desktop:** 12-column grid with 24px gutters. Outer margins are generous (64px) to emphasize the minimalist, premium feel.
- **Mobile:** 4-column grid with 20px margins.

## Spacing

- Page sections use `--section-space-compact`, `--section-space`, or `--section-space-generous` (48-128px, responsive).
- Stack XL (80px) is the preferred section spacing to create breathing room.
- Components use the `--space-*` rhythm scale from 4px through 48px (8px base unit).
- Elements are grouped using tight internal padding (Stack-sm: 12px) but separated by significant external margins.
- Grids use `--grid-gap-tight`, `--grid-gap`, or `--grid-gap-relaxed`.

## Shape and elevation

Use `--radius-xs` through `--radius-xl` for consistent corners. Cards use 24px radius. Buttons use 12px radius. Geometric accents remain sharp (0px) or perfectly circular.

Elevation is communicated through **Tonal Luminosity** and **Backdrop Blurs**, not traditional shadows:

| Level | Treatment |
| --- | --- |
| 0 (Floor) | Base background `#050505` |
| 1 (Surface) | `#131316` at 60% opacity + 20px backdrop blur + 1px border at 10% white |
| 2 (Active/Floating) | Level 1 + purple glow (`#d0bcff` at 15%, 40px blur) |

## Breakpoints

| Name | Minimum width |
| --- | --- |
| `xs` | 480px / 30rem |
| `sm` | 640px / 40rem |
| `md` | 768px / 48rem |
| `lg` | 1024px / 64rem |
| `xl` | 1280px / 80rem |
| `2xl` | 1440px / 90rem |

Build from the smallest layout upward. Change a layout at a breakpoint only when its content needs a different composition.
