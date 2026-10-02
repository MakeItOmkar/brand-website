import Link from "next/link";

import type { ServiceBreadcrumb } from "@/types/service-page";

import styles from "./service-page.module.css";

interface ServiceTopBarProps {
  breadcrumbs: readonly ServiceBreadcrumb[];
  /** Availability status copy shown in the pulsing pill. */
  availability: string;
}

/** Breadcrumb trail + live availability indicator above the hero. */
export function ServiceTopBar({ availability, breadcrumbs }: ServiceTopBarProps) {
  return (
    <div className={styles.topBar}>
      <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;
          return (
            <span key={crumb.href} className={styles.crumbGroup}>
              {index > 0 && (
                <span aria-hidden="true" className={styles.crumbSep}>
                  /
                </span>
              )}
              {isLast ? (
                <span aria-current="page" className={styles.crumbActive}>
                  {crumb.label}
                </span>
              ) : (
                <Link href={crumb.href} className={styles.crumb}>
                  {crumb.label}
                </Link>
              )}
            </span>
          );
        })}
      </nav>

      <span className={styles.availability}>
        <span className={styles.availabilityDot} aria-hidden="true" />
        {availability}
      </span>
    </div>
  );
}
