import Link from "next/link";

import { cn } from "@/lib/cn";
import Image from "next/image";

type LogoSize = "sm" | "md" | "lg";

const sizeClasses: Record<LogoSize, string> = {
  sm: "h-7 w-auto",
  md: "h-9 w-auto",
  lg: "h-11 w-auto",
};

interface LogoProps {
  className?: string;
  href?: string;
  size?: LogoSize;
}

export function Logo({ className, href = "/", size = "md" }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 rounded-sm text-foreground",
        className,
      )}
      aria-label="MakeIT4u home"
    >
      <Image
        src="/brand/MAKEIT4U.svg"
        alt="MakeIT4u"
        width={140}
        height={40}
        className={cn("object-contain brightness-0 invert", sizeClasses[size])}
        priority
      />
    </Link>
  );
}
