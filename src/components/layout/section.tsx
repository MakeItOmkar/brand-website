import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

type SectionSpacing = "compact" | "default" | "generous";

const spacingClasses: Record<SectionSpacing, string> = {
  compact: "py-[var(--section-space-compact)]",
  default: "py-[var(--section-space)]",
  generous: "py-[var(--section-space-generous)]",
};

interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  spacing?: SectionSpacing;
}

export function Section({ className, spacing = "default", ...props }: SectionProps) {
  return <section className={cn(spacingClasses[spacing], className)} {...props} />;
}
