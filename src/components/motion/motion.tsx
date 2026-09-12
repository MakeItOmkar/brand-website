import type { ComponentPropsWithoutRef, CSSProperties } from "react";

import { cn } from "@/lib/cn";

type MotionPreset = "fade-in" | "slide-up" | "scale-in" | "page-enter";

const presetClasses: Record<MotionPreset, string> = {
  "fade-in": "motion-fade-in",
  "slide-up": "motion-slide-up",
  "scale-in": "motion-scale-in",
  "page-enter": "motion-page-enter",
};

interface MotionProps extends ComponentPropsWithoutRef<"div"> {
  preset?: MotionPreset;
}

/** Applies an explicit, CSS-only entrance motion to a content group. */
export function Motion({ className, preset = "fade-in", ...props }: MotionProps) {
  return <div className={cn(presetClasses[preset], className)} {...props} />;
}

interface StaggerProps extends ComponentPropsWithoutRef<"div"> {
  step?: number;
}

/** Direct children opt into a sequential entrance; keep groups short. */
export function Stagger({ className, step = 70, style, ...props }: StaggerProps) {
  return (
    <div
      className={cn("motion-stagger", className)}
      style={{ ...style, "--stagger-step": `${step}ms` } as CSSProperties}
      {...props}
    />
  );
}

interface StaggerItemProps extends ComponentPropsWithoutRef<"div"> {
  index: number;
}

export function StaggerItem({ className, index, style, ...props }: StaggerItemProps) {
  return (
    <div
      className={className}
      style={{ ...style, "--stagger-index": index } as CSSProperties}
      {...props}
    />
  );
}
