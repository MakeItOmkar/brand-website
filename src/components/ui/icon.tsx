import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon, LucideProps } from "lucide-react";

import { cn } from "@/lib/cn";

type IconSize = "xs" | "sm" | "md" | "lg" | "xl";

const iconSizes: Record<IconSize, number> = {
  xs: 14,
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
 * Uses thin-stroke (1.5px) linear style for neo-noir aesthetic.
 */
export function Icon({
  "aria-label": ariaLabel,
  className,
  icon: IconComponent,
  size = "md",
  strokeWidth = 1.5,
  ...props
}: IconProps) {
  return (
    <IconComponent
      className={cn("shrink-0 transition-colors duration-fast", className)}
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
        "motion-button inline-flex size-10 items-center justify-center rounded-[0.75rem] border border-[#494454] bg-[rgba(19,19,22,0.6)] text-foreground hover:bg-white/[0.05] disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      aria-label={label}
      {...props}
    />
  );
}
