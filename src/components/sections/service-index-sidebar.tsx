import Link from "next/link";

import { serviceIndex } from "@/content/website-development";
import { cn } from "@/lib/cn";

interface ServiceIndexSidebarProps {
  /** Slug of the service page currently being viewed. */
  activeSlug: string;
  className?: string;
}

/**
 * Persistent services index shown on services sub-pages. Sticky below the
 * fixed site header on desktop; hidden on smaller viewports where the
 * in-page table of contents takes over.
 */
export function ServiceIndexSidebar({
  activeSlug,
  className,
}: ServiceIndexSidebarProps) {
  return (
    <aside
      aria-label="Services index"
      className={cn(
        "hidden w-72 shrink-0 flex-col gap-6 overflow-y-auto bg-[rgba(19,19,22,0.5)] px-6 py-12 backdrop-blur-[6px]",
        "lg:flex lg:h-full",
        className,
      )}
    >
      <p className="font-['Geist'] text-sm font-semibold uppercase tracking-[0.7px] text-[#958EA0]">
        Services Index
      </p>

      <nav aria-label="Service categories">
        <ul className="flex flex-col gap-1">
          {serviceIndex.map((item) => {
            const active =
              item.slug === activeSlug ||
              (item.slug === "design-branding" && activeSlug === "ui-ux-design") ||
              (item.slug === "ui-ux-design" && activeSlug === "design-branding");

            return (
              <li key={item.slug}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block rounded-r-[4px] border-l-2 px-3 py-2.5 font-['Geist'] text-sm font-semibold leading-5 tracking-[0.7px] transition-colors duration-[var(--duration-fast)]",
                    active
                      ? "border-[#D0BCFF] bg-[rgba(42,42,45,0.6)] text-[#D0BCFF]"
                      : "border-transparent text-[#CBC3D7] hover:bg-white/5 hover:text-[#D0BCFF]",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
