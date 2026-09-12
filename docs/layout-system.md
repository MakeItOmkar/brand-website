# MakeIT4u layout system

The layout system favors deliberate whitespace and a strong reading rhythm. Use its tokens and primitives rather than introducing one-off widths, gaps, or elevation values.

## Containers

| Token | Width | Use |
| --- | --- | --- |
| `--container-narrow` | 42rem / 672px | Focused reading, forms, and concise statements. |
| `--container-content` | 70rem / 1120px | Default page content. |
| `--container-wide` | 80rem / 1280px | Editorial compositions and wide visual content. |

`Container` applies the shared fluid `--page-gutter` (20-40px) and defaults to the content width. Select its `narrow` or `wide` size only when content needs it.

## Spacing

- Page sections use `--section-space-compact`, `--section-space`, or `--section-space-generous` (56-160px, responsive).
- Components use the `--space-*` rhythm scale from 4px through 48px.
- Grids use `--grid-gap-tight`, `--grid-gap`, or `--grid-gap-relaxed`; default and relaxed gaps respond to viewport size.
- Use `Section`, `Stack`, and `Grid` for these recurring patterns. Their defaults are deliberately spacious.

## Shape and elevation

Use `--radius-xs` through `--radius-xl` for consistent corners. Shadows (`--shadow-sm`, `--shadow-md`, `--shadow-lg`) are restrained depth cues, not a default card treatment. Prefer surface tone, border, and whitespace before adding elevation.

## Breakpoints

| Name | Minimum width |
| --- | --- |
| `xs` | 480px / 30rem |
| `sm` | 640px / 40rem |
| `md` | 768px / 48rem |
| `lg` | 1024px / 64rem |
| `xl` | 1280px / 80rem |
| `2xl` | 1440px / 90rem |

Build from the smallest layout upward. Change a layout at a breakpoint only when its content needs a different composition, not simply because a breakpoint exists.
