import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

interface SeparatorProps extends ComponentPropsWithoutRef<"hr"> {
  orientation?: "horizontal" | "vertical";
}

export function Separator({ className, orientation = "horizontal", ...props }: SeparatorProps) {
  return (
    <hr
      className={cn(
        "shrink-0 border-0 bg-[#494454]",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className,
      )}
      aria-orientation={orientation}
      {...props}
    />
  );
}
