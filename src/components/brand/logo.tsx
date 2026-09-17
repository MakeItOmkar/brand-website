import Link from "next/link";

import { cn } from "@/lib/cn";
import Image from "next/image";

type LogoSize = "sm" | "md" | "lg";

const sizeClasses: Record<LogoSize, string> = {
  sm: "h-7 w-auto",
  md: "h-9 w-auto",
  lg: "h-11 w-auto",
};

// const sizeClasses: Record<LogoSize, { mark: string; text: string }> = {
//   sm: { mark: "size-7 text-xs", text: "text-base" },
//   md: { mark: "size-9 text-sm", text: "text-xl" },
//   lg: { mark: "size-11 text-base", text: "text-2xl" },
// };

interface LogoProps {
  className?: string;
  href?: string;
  size?: LogoSize;
}

export function Logo({ className, href = "/", size = "md" }: LogoProps) {
  const styles = sizeClasses[size];

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2 rounded-sm text-foreground",
        className,
      )}
      aria-label="MakeIT4u home"
    >
      {/* <span
        className={cn(
          "flex items-center justify-center rounded-sm bg-primary font-bold tracking-[-0.08em] text-primary-foreground",
          styles.mark,
        )}
        aria-hidden="true"
      >
        M4
      </span>
      <span className={cn("font-[var(--font-heading)] font-bold tracking-[-0.045em]", styles.text)}>
        MakeIT4u
      </span> */}
      <Image
        src="/brand/MAKEIT4U.svg"
        alt="MakeIT4u"
        width={140}
        height={40}
        className={cn("object-contain", sizeClasses[size])}
        priority
      />
    </Link>
  );
}
