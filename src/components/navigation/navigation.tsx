import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

export function Navigation({ className, "aria-label": ariaLabel = "Primary navigation", ...props }: ComponentPropsWithoutRef<"nav">) {
  return <nav className={cn("flex", className)} aria-label={ariaLabel} {...props} />;
}

export function NavigationList({ className, ...props }: ComponentPropsWithoutRef<"ul">) {
  return <ul className={cn("flex flex-wrap items-center gap-x-6 gap-y-3", className)} {...props} />;
}

export function NavigationItem(props: ComponentPropsWithoutRef<"li">) {
  return <li {...props} />;
}

export function NavigationLink({ className, ...props }: ComponentPropsWithoutRef<typeof Link>) {
  return (
    <Link
      className={cn(
        "type-navigation rounded-xs text-muted-foreground transition-colors hover:text-foreground",
        className,
      )}
      {...props}
    />
  );
}
