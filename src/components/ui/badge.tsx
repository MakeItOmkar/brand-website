import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

type BadgeVariant = "neutral" | "primary" | "success" | "warning" | "error" | "info";

const variantClasses: Record<BadgeVariant, string> = {
  neutral: "bg-white/[0.06] text-[#cbc3d7] border border-[#494454]",
  primary: "bg-[rgba(208,188,255,0.15)] text-[#d0bcff] border border-[rgba(208,188,255,0.2)]",
  success: "bg-[rgba(208,188,255,0.15)] text-[#d0bcff] border border-[rgba(208,188,255,0.2)]",
  warning: "bg-amber-500/15 text-amber-400 border border-amber-500/20",
  error: "bg-[rgba(255,180,171,0.15)] text-[#ffb4ab] border border-[rgba(255,180,171,0.2)]",
  info: "bg-[rgba(173,198,255,0.15)] text-[#adc6ff] border border-[rgba(173,198,255,0.2)]",
};

interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  variant?: BadgeVariant;
}

export function Badge({ className, variant = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn("type-caption inline-flex items-center rounded-full px-2.5 py-1", variantClasses[variant], className)}
      {...props}
    />
  );
}
