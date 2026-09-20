# MakeIT4u color system

Use semantic roles, never literal color values, in component code. The source of truth is `src/app/globals.css`; Tailwind exposes each role as utilities such as `bg-primary`, `text-muted-foreground`, and `border-border`.

## Core palette (Material Design 3 inspired)

| Role | Hex | Use |
| --- | --- |---|
| `background` | `#050505` | Application canvas — near-black, no pure black OLED smearing |
| `foreground` | `#e4e1e6` | Default text on dark backgrounds |
| `surface` | `#131316` | Base surface for elevated content |
| `surface-strong` | `#1b1b1e` | Stronger surface emphasis (surface-container-low) |
| `muted` | `#1f1f22` | Low-emphasis containers (surface-container) |
| `muted-foreground` | `#cbc3d7` | Supporting text (on-surface-variant) |
| `border` | `#494454` | Boundaries and dividers (outline-variant) |
| `input` | `#494454` | Form control borders |

## Brand roles

| Role | Hex | Use |
| --- | --- |---|
| `primary` | `#d0bcff` | Main CTAs, interactive states, accent color |
| `primary-foreground` | `#3c0091` | Text on primary-colored surfaces |
| `secondary` | `#adc6ff` | Supporting actions, gradient partner |
| `secondary-foreground` | `#002e6a` | Text on secondary-colored surfaces |
| `accent` | `#d0bcff` | Selective highlights and emphasis |
| `ring` | `#d0bcff` | Focus ring and keyboard navigation |

## Status roles

| Role | Hex | Use |
| --- | --- |---|
| `error` | `#ffb4ab` | Error states (muted crimson) |
| `error-foreground` | `#690005` | Text on error surfaces |
| `success` | `#d0bcff` | Success states (primary purple) |
| `info` | `#adc6ff` | Info states (secondary blue) |
| `warning` | `#f59e0b` | Warning states (amber) |

## Extended tokens

| Token | Hex | Use |
| --- | ---|---|
| `surface-tint` | `#d0bcff` | Tinted surface overlays |
| `primary-container` | `#a078ff` | Filled primary containers |
| `secondary-container` | `#0566d9` | Filled secondary containers |
| `error-container` | `#93000a` | Filled error containers |
| `outline` | `#958ea0` | Standard outlines |
| `outline-variant` | `#494454` | Subtle outlines (used as default border) |

## Special tokens

| Token | Value | Use |
| --- | --- |---|
| `--accent-gradient` | `linear-gradient(135deg, #d0bcff, #adc6ff)` | Primary CTAs, accent text, hero highlights |
| `--glass-bg` | `rgba(19, 19, 22, 0.6)` | Card and navigation backgrounds |
| `--glass-border` | `rgba(255, 255, 255, 0.1)` | Glass edge borders |
| `--glass-blur` | `16px` | Backdrop blur for glassmorphism |

The palette uses a deep obsidian foundation (`#050505`) with the soft purple-blue gradient (`#d0bcff → #adc6ff`) as the primary accent. All surfaces use semi-transparent overlays on the dark base to create depth through tonal luminosity rather than traditional shadows.
