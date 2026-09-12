# MakeIT4u UI primitives

The reusable primitives in `src/components/ui` provide the baseline interaction language for future pages. They use semantic color, radius, shadow, and typography tokens exclusively.

| Primitive | Guidance |
| --- | --- |
| `Button` | Use `primary` for the main action, `secondary` for a supporting action, and `outline` or `ghost` for low-emphasis actions. Set `isLoading` while an action is pending. |
| `TextLink` | Use for inline links. Navigation-specific links can add the `type-navigation` class. |
| `Input`, `Textarea`, `Select` | Pair every control with a visible `label`; validation messaging must use the semantic status colors. |
| `Card` | Use `interactive` only when the full card is actionable. Cards default to a subtle border and shadow. |
| `Badge` | Use status variants only to communicate a meaningful classification or state. |
| `Tooltip` | Use for brief supplementary clarification, never as the only label or instruction. |
| `Separator` | Use sparingly to clarify a grouping when whitespace alone is insufficient. |
| `Spinner` | Use inside a button or alongside an accessible loading message. The spinner itself is decorative. |

Focus treatment comes from the global `:focus-visible` rule. Components should not remove it. All hover changes are restrained to token-based color, border, shadow, or small positional changes.
