import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

type ContainerSize = "narrow" | "content" | "wide";

const sizeClasses: Record<ContainerSize, string> = {
  narrow: "max-w-[var(--container-narrow)]",
  content: "max-w-[var(--container-content)]",
  wide: "max-w-[var(--container-wide)]",
};

interface ContainerProps extends ComponentPropsWithoutRef<"div"> {
  size?: ContainerSize;
}

export function Container({ className, size = "content", ...props }: ContainerProps) {
  return (
    <div
      className={cn("mx-auto w-full px-[var(--page-gutter)]", sizeClasses[size], className)}
      {...props}
    />
  );
}
