# MakeIT4u theme system

The theme system has three settings: `light`, `dark`, and `system`. `system` is the default and follows the operating-system preference.

## How it works

- A small script runs before React hydrates, applying the saved setting (or system preference) to the document. This prevents a light/dark flash during page load.
- `ThemeProvider` maintains the selected setting, persists it in local storage, and listens for operating-system changes while `system` is selected.
- The resolved theme is exposed as both the `.dark` class and `data-theme` attribute on the root HTML element for CSS and future integrations.
- `ThemeToggle` cycles Light -> Dark -> System and has an accessible label that reports the current setting. It is intentionally not rendered by a site layout yet.

## Component guidance

Always use semantic color roles from `src/app/globals.css`, including Tailwind utilities such as `bg-card`, `text-foreground`, `border-border`, and `bg-primary`. Do not add component-specific light/dark hex values or `dark:` color replacements; the tokens automatically resolve for the active theme.

To add a second theme control later, use `useTheme()` from `src/components/theme/theme-provider.tsx`. It exposes `theme`, `resolvedTheme`, and `setTheme()`.
