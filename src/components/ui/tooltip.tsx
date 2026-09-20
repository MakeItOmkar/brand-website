import { cloneElement, useId } from "react";
import type { ReactElement } from "react";

import { cn } from "@/lib/cn";

interface TooltipProps {
  children: ReactElement<{ "aria-describedby"?: string }>;
  content: string;
  className?: string;
}

/** Wrap an already-labelled interactive element; tooltip content remains available to screen readers. */
export function Tooltip({ children, className, content }: TooltipProps) {
  const tooltipId = useId();
  const describedBy = [children.props["aria-describedby"], tooltipId].filter(Boolean).join(" ");

  return (
    <span className={cn("group relative inline-flex", className)}>
      {cloneElement(children, { "aria-describedby": describedBy })}
      <span
        id={tooltipId}
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 w-max max-w-56 -translate-x-1/2 rounded-lg bg-[#131316] px-2.5 py-1.5 text-xs leading-snug text-foreground border border-[#494454] opacity-0 shadow-lg backdrop-blur-sm transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
      >
        {content}
      </span>
    </span>
  );
}
