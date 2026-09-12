import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

type HeadingAs = "h1" | "h2" | "h3" | "h4";
type HeadingSize = "display" | HeadingAs;

const sizeClasses: Record<HeadingSize, string> = {
  display: "type-display",
  h1: "type-h1",
  h2: "type-h2",
  h3: "type-h3",
  h4: "type-h4",
};

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingAs;
  size?: HeadingSize;
}

/** Visual size and document hierarchy are intentionally independent. */
export function Heading({ as, className, size = "h2", ...props }: HeadingProps) {
  const Tag = as ?? (size === "display" ? "h1" : size);

  return <Tag className={cn(sizeClasses[size], className)} {...props} />;
}
