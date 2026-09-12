# MakeIT4u component architecture

Components are grouped by their role and intentionally stay small. Prefer composition of these primitives over new generic wrappers.

| Directory | Responsibility |
| --- | --- |
| `components/ui` | Reusable visual controls and content primitives: Container, Heading, Button, Badge, Card, Icon, form controls, and accessibility helpers. |
| `components/layout` | Page-composition primitives: Section, Stack, and Grid. |
| `components/brand` | Brand-owned elements, beginning with Logo. |
| `components/navigation` | Semantic navigation structure and links. |
| `components/motion` | Explicit CSS-motion wrappers: Motion, Stagger, and StaggerItem. |
| `components/theme` | Theme provider, hook, and unplaced ThemeToggle. |

Each category has an `index.ts` for convenient imports, while the implementation files remain available for focused imports. `components/index.ts` is the optional top-level public surface.

## Composition rules

- Use `Section` + `Container` as the standard page framing, then compose `Stack` or `Grid` inside it.
- `Heading` separates visual scale from semantic heading level; always choose the level based on the document outline.
- Keep navigation semantic with `Navigation`, `NavigationList`, `NavigationItem`, and `NavigationLink`.
- Use `Motion` and `Stagger` only where transition or sequencing improves comprehension.
- Components accept `className` and native element props for local Tailwind customization. Extend an existing primitive when the behavior is shared; otherwise, implement a focused feature component near its feature.
