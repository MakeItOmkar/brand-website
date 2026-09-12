import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

type StackGap = "tight" | "default" | "relaxed";

const gapClasses: Record<StackGap, string> = {
  tight: "gap-[var(--space-3)]",
  default: "gap-[var(--space-6)]",
  relaxed: "gap-[var(--space-10)]",
};

interface StackProps extends ComponentPropsWithoutRef<"div"> {
  gap?: StackGap;
}

export function Stack({ className, gap = "default", ...props }: StackProps) {
  return <div className={cn("flex flex-col", gapClasses[gap], className)} {...props} />;
}
