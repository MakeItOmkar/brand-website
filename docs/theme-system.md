# MakeIT4u theme system

The theme system uses a single dark neo-noir theme. There is no light mode toggle.

## How it works

- A small script runs before React hydrates, applying the dark class to the document. This prevents flash during page load.
- `ThemeProvider` maintains the dark mode state and ensures the `.dark` class and `data-theme` attribute are always set on the root HTML element.
- The resolved theme is exposed as both the `.dark` class and `data-theme` attribute on the root HTML element for CSS and integrations.
- `ThemeToggle` displays the current theme as "Dark" (read-only).

## Component guidance

Always use semantic color roles from `src/app/globals.css`, including Tailwind utilities such as `bg-card`, `text-foreground`, `border-border`, and `bg-primary`. Do not add component-specific hex values; the tokens automatically resolve for the dark theme.

Key tokens:
- `--primary: #d0bcff` — Soft purple for main CTAs and interactive states
- `--secondary: #adc6ff` — Periwinkle blue for supporting actions
- `--accent-gradient: linear-gradient(135deg, #d0bcff, #adc6ff)` — Electric Pulse gradient
- `--glass-bg: rgba(19, 19, 22, 0.6)` — Glassmorphism background
- `--glass-border: rgba(255, 255, 255, 0.1)` — Glass edge border
- `--glass-blur: 16px` — Backdrop blur amount
- `--border: #494454` — Default border color (outline-variant)
