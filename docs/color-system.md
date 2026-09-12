# MakeIT4u color system

Use semantic roles, never literal color values, in component code. The source of truth is `src/app/globals.css`; Tailwind exposes each role as utilities such as `bg-primary`, `text-muted-foreground`, and `border-border`.

| Role | Intended use |
| --- | --- |
| `background` / `foreground` | Application canvas and default text. |
| `card` / `card-foreground` | Elevated content and its text. |
| `surface` / `surface-strong` | Subtle grouping and stronger neutral emphasis. |
| `primary` | Main calls to action and important interactive states. |
| `secondary` | Supporting actions and confident, technical emphasis. |
| `accent` | Selective highlights, connected-capability moments, and positive distinction. |
| `muted` / `muted-foreground` | Low-emphasis containers and supporting text. |
| `border` / `input` / `ring` | Boundaries, controls, and keyboard focus. |
| `success`, `warning`, `error`, `info` | Status communication only; pair with their matching `*-foreground` token. |

The palette uses a deep blue foundation, a composed teal accent, and restrained neutral surfaces. Dark mode is a deliberate navy environment rather than a simple inversion.
