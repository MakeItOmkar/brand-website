import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";

interface CardProps extends ComponentPropsWithoutRef<"div"> {
  interactive?: boolean;
}

export function Card({ className, interactive = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl bg-[rgba(19,19,22,0.6)] text-foreground",
        "backdrop-blur-xl",
        "border border-white/[0.06]",
        "shadow-[inset_1px_1px_0_0_rgba(208,188,255,0.08)]",
        interactive && "motion-card hover:border-[rgba(208,188,255,0.3)] hover:shadow-[inset_1px_1px_0_0_rgba(208,188,255,0.15),0_0_40px_rgba(208,188,255,0.12)]",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("flex flex-col gap-2 p-6", className)} {...props} />;
}

export function CardContent({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("p-6 pt-0", className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("flex items-center gap-3 p-6 pt-0", className)} {...props} />;
}
