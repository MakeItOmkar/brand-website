import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

type ButtonSize = "sm" | "md" | "lg" | "icon";

type ButtonRadius =
  | "none"
  | "sm"
  | "md"
  | "lg"
  | "full";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-br from-[#d0bcff] to-[#6d3bd7] text-white hover:shadow-[0_12px_30px_rgba(109,59,215,0.35)]",

  secondary:
    "border border-white/[0.1] bg-[rgba(24,24,27,0.6)] text-foreground backdrop-blur-sm hover:border-white/[0.2] hover:bg-white/[0.05] hover:shadow-[0_0_20px_rgba(208,188,255,0.15)]",

  outline:
    "border border-[#494454] bg-transparent text-foreground hover:bg-white/[0.03]",

  ghost: "bg-transparent text-foreground hover:bg-white/[0.05]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "min-h-9 rounded-[10px] px-4 py-2 text-xs",

  md: "min-h-[52px] rounded-full px-8 py-4 text-sm",

  lg: "min-h-14 rounded-[14px] px-9 py-4 text-base",

  icon: "size-[52px] rounded-[12px] p-0",
};

const radiusClasses: Record<ButtonRadius, string> = {
  none: "rounded-none",
  sm: "rounded-[8px]",
  md: "rounded-[12px]",
  lg: "rounded-[16px]",
  full: "rounded-full",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
   radius?: ButtonRadius;
  isLoading?: boolean;

  leftIcon?: ReactNode;
  rightIcon?: ReactNode;

  /**
   * When provided, renders the button as a Next.js Link.
   */
  href?: string;
}

export function Button({
  children,
  className,
  disabled,
  isLoading = false,
  size = "md",
  radius = "md",
  type = "button",
  variant = "primary",
  leftIcon,
  rightIcon,
  href,
  ...props
}: ButtonProps) {
  const classes = cn(
    "type-button motion-button inline-flex items-center justify-center gap-2 font-['Geist'] font-semibold tracking-[0.7px] leading-5 text-center transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d0bcff]/50",
    variantClasses[variant],
    sizeClasses[size],
    radiusClasses[radius],

    className,
  );

  const content = (
    <>
      {isLoading ? (
        <Spinner className="size-4 shrink-0" />
      ) : (
        leftIcon && (
          <span className="flex shrink-0 items-center justify-center">
            {leftIcon}
          </span>
        )
      )}

      {children && <span className="min-w-0 text-center">{children}</span>}

      {!isLoading && rightIcon && (
        <span className="flex shrink-0 items-center justify-center">
          {rightIcon}
        </span>
      )}
    </>
  );

  /*
   * Navigation button
   */
  if (href) {
    return (
      <Link
        href={href}
        className={cn(
          classes,
          (disabled || isLoading) && "pointer-events-none opacity-50",
        )}
        aria-disabled={disabled || isLoading ? true : undefined}
        tabIndex={disabled || isLoading ? -1 : undefined}
      >
        {content}
      </Link>
    );
  }

  /*
   * Normal button
   */
  return (
    <button
      {...props}
      type={type}
      className={classes}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
    >
      {content}
    </button>
  );
}

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-block size-5 animate-spin rounded-full border-2 border-current border-r-transparent",
        className,
      )}
      aria-hidden="true"
    />
  );
}
