import type { ReactNode } from "react";

import { ServiceIndexSidebar } from "@/components/sections/service-index-sidebar";

import styles from "./service-page.module.css";

interface ServicePageShellProps {
  /** Slug of the service page currently being viewed (drives the sidebar). */
  activeSlug: string;
  children: ReactNode;
}

/**
 * Two-column service page frame: the persistent services index beside a
 * scrollable content column with the ambient atmospheric glows. Compose the
 * section components (top bar, hero, metrics, flow, CTA) inside it.
 */
export function ServicePageShell({ activeSlug, children }: ServicePageShellProps) {
  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <ServiceIndexSidebar activeSlug={activeSlug} />

        <div className={styles.main}>
          <div className={styles.container}>
            <div className={styles.ambientGlowTop} aria-hidden="true" />
            <div className={styles.ambientGlowRight} aria-hidden="true" />
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
