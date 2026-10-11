"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Menu, X } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { Icon } from "@/components/ui/icon";
import { headerCta, navItems } from "@/content/navigation";
import { cn } from "@/lib/cn";
import { Button } from "../ui";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Fixed glassmorphic top navigation. Rendered once from the root layout;
 * active state is derived from the current pathname.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  // Close the CSS-only mobile menu when a navigation link is clicked.
  const closeMobileMenu = () => mobileMenuRef.current?.removeAttribute("open");

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[rgba(255, 255, 255, 0.05)] bg-[#131316] backdrop-blur-[16px]">
      <div className="mx-auto flex h-20 w-full max-w-[1280px] items-center justify-between px-5 md:px-16">
        <Logo size="sm" />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "font-['Geist'] text-sm leading-5 tracking-[0.7px]",
                  "pb-1",
                  "transition-all duration-[var(--duration-normal)]",
                  "hover:-translate-y-px",
                  active
                    ? "border-b-2 border-[#D0BCFF] font-bold text-[#D0BCFF]"
                    : "border-0 font-medium text-muted-foreground hover:border-b-2 hover:border-[#D0BCFF] hover:text-[#D0BCFF]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href={headerCta.href}
          data-analytics-cta="header-quote"
          className="motion-button type-button hidden rounded-[0.5rem] bg-gradient-to-br from-[#d0bcff] to-[#6d3bd7] px-6 py-2 text-white hover:shadow-[0_0_20px_rgba(109,59,215,0.5)] md:inline-flex"
        >
          {headerCta.label}
        </Link>

        <details className="group relative md:hidden" ref={mobileMenuRef}>
          <summary
            aria-label="Open navigation"
            className="flex cursor-pointer list-none rounded-sm p-2 text-primary [&::-webkit-details-marker]:hidden"
          >
            <Icon icon={Menu} size="md" className="group-open:hidden" />
            <Icon icon={X} size="md" className="hidden group-open:block" />
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="absolute right-0 top-[3.2rem] grid min-w-56 gap-1 rounded-[0.75rem] border border-white/[0.08] bg-[rgba(19,19,22,0.92)] p-4 shadow-[0_16px_48px_rgba(0,0,0,0.5)] backdrop-blur-[20px]"
            onClick={closeMobileMenu}
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  isActive(pathname, item.href) ? "page" : undefined
                }
                className={cn(
                  "rounded-[0.5rem] p-2.5 transition-colors hover:bg-white/5",
                  isActive(pathname, item.href)
                    ? "text-primary"
                    : "text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Button
              href={headerCta.href}
              radius="sm"
              size="sm"
              variant="primary"
              className="mt-2"
            >
              {headerCta.label}
            </Button>
          </nav>
        </details>
      </div>
    </header>
  );
}
