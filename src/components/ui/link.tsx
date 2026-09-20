import type { AnchorHTMLAttributes } from "react";

import { cn } from "@/lib/cn";

export function TextLink({ className, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(
        "font-semibold text-[#d0bcff] underline decoration-[#d0bcff]/30 underline-offset-4 transition-colors hover:text-[#e9ddff] hover:decoration-[#d0bcff]/60 focus-visible:rounded-xs",
        className,
      )}
      {...props}
    />
  );
}
