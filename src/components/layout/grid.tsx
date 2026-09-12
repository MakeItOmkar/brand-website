import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

type GridGap = "tight" | "default" | "relaxed";

const gapClasses: Record<GridGap, string> = {
  tight: "gap-[var(--grid-gap-tight)]",
  default: "gap-[var(--grid-gap)]",
  relaxed: "gap-[var(--grid-gap-relaxed)]",
};

interface GridProps extends ComponentPropsWithoutRef<"div"> {
  gap?: GridGap;
}

export function Grid({ className, gap = "default", ...props }: GridProps) {
  return <div className={cn("grid", gapClasses[gap], className)} {...props} />;
}
