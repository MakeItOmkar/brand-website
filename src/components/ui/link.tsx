import type { AnchorHTMLAttributes } from "react";

import { cn } from "@/lib/cn";

export function TextLink({ className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(
        "font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary/80 hover:decoration-primary focus-visible:rounded-xs",
        className,
      )}
      {...props}
    />
  );
}
