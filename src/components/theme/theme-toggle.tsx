"use client";

import { cn } from "@/lib/cn";

import { useTheme } from "./theme-provider";

const nextTheme = {
  light: "dark",
  dark: "system",
  system: "light",
} as const;

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const settingLabel = theme.charAt(0).toUpperCase() + theme.slice(1);

  return (
    <button
      type="button"
      className={cn(
        "type-button inline-flex min-h-10 items-center rounded-md border border-border bg-card px-3 text-card-foreground transition-colors hover:bg-muted",
        className,
      )}
      aria-label={`Change color theme. Current setting: ${settingLabel}.`}
      onClick={() => setTheme(nextTheme[theme])}
    >
      Theme: {settingLabel}
    </button>
  );
}
