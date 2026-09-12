# MakeIT4u motion system

Motion is an opt-in communication tool. It should clarify hierarchy, confirm an interaction, or ease a transition; it should never be added simply to make an interface feel active.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--duration-fast` | 160ms | Hover and button feedback. |
| `--duration-normal` | 240ms | Reveals and small state changes. |
| `--duration-slow` | 420ms | A single page-level entrance. |
| `--ease-standard` | controlled ease-out | UI interactions. |
| `--ease-emphasized` | expressive ease-out | Content entrances. |

## Opt-in patterns

| Class | Use |
| --- | --- |
| `motion-fade-in` | Small, unobtrusive content reveal. |
| `motion-slide-up` | Introduce a content group with a subtle 12px rise. |
| `motion-scale-in` | Compact overlays or status surfaces. |
| `motion-page-enter` | Apply once to an intentional page-level entry container. |
| `motion-hover` | Lightweight elevation feedback for a custom interactive surface. |
| `motion-button` | Shared button feedback; included by `Button`. |
| `motion-card` | Shared interactive-card feedback; included by `Card interactive`. |

For staggered content, add `motion-stagger` to a parent and set the `--stagger-index` custom property on each direct child (cast the style object to `CSSProperties` in TypeScript). The default step is 70ms; keep groups short and avoid multiple staggered regions on a screen.

All animation is disabled and transformed content is made visible when `prefers-reduced-motion` is enabled. Do not override this behavior in components.
