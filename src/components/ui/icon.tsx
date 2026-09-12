import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon, LucideProps } from "lucide-react";

import { cn } from "@/lib/cn";

type IconSize = "sm" | "md" | "lg" | "xl";

const iconSizes: Record<IconSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
};

interface IconProps extends Omit<LucideProps, "size" | "strokeWidth"> {
  icon: LucideIcon;
  size?: IconSize;
  strokeWidth?: number;
}

/**
 * The single icon entry point for the application. Icons are decorative unless
 * an aria-label is supplied, in which case the SVG becomes an accessible image.
 */
export function Icon({
  "aria-label": ariaLabel,
  className,
  icon: IconComponent,
  size = "md",
  strokeWidth = 1.75,
  ...props
}: IconProps) {
  return (
    <IconComponent
      className={cn("shrink-0", className)}
      size={iconSizes[size]}
      strokeWidth={strokeWidth}
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      role={ariaLabel ? "img" : undefined}
      focusable="false"
      {...props}
    />
  );
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

/** Use only for an action that has no accompanying visible text. */
export function IconButton({ className, label, type = "button", ...props }: IconButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "motion-button inline-flex size-10 items-center justify-center rounded-md border border-border bg-card text-card-foreground hover:bg-muted disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      aria-label={label}
      {...props}
    />
  );
}
