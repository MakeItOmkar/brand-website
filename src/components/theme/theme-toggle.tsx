"use client";

import { cn } from "@/lib/cn";

interface ThemeToggleProps {
  className?: string;
}

export function ThemeToggle({ className }: ThemeToggleProps) {
  return (
    <span
      className={cn(
        "type-button inline-flex min-h-10 items-center rounded-md border border-border bg-card px-3 text-card-foreground",
        className,
      )}
      aria-label="Dark theme active"
    >
      Theme: Dark
    </span>
  );
}
