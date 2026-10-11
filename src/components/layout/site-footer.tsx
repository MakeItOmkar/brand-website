import Link from "next/link";

import { AnalyticsPreferencesButton } from "@/components/analytics/analytics-preferences-button";
import { Container } from "@/components/ui/container";
import { footerColumns, footerDescription } from "@/content/navigation";
import { siteConfig } from "@/config/site";

/** Site-wide footer rendered once from the root layout. */
export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-[var(--surface-strong)]">
      <Container size="wide" className="py-16 px-4">
        <div className="grid grid-cols-1 gap-8 grid-cols-2 md:grid-cols-5">
          <div className="flex flex-col gap-4 col-span-2 md:col-span-2 md:col-auto">
            <p className="font-display text-2xl font-bold tracking-[-0.02em] text-primary">
              MAKEIT4U
            </p>
            <p className="max-w-80 text-base font-medium leading-6 text-muted-foreground">
              {footerDescription}
            </p>
            <p className="mt-2 max-w-96 text-sm leading-5 text-muted-foreground">
              © {new Date().getFullYear()} {siteConfig.name} Creative Technology
              Agency. All rights reserved.
            </p>
            <AnalyticsPreferencesButton />
          </div>

          {footerColumns.map((column) => (
            <nav key={column.heading} aria-label={column.heading} className="flex flex-col gap-3">
              <h2 className="type-label mb-1 text-foreground">{column.heading}</h2>
              {column.links.map((link) => (
                <Link
                  key={`${column.heading}-${link.label}`}
                  href={link.href}
                  className="w-fit text-base font-medium leading-6 text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
      </Container>
    </footer>
  );
}
