import type { ServiceSectionMeta } from "@/types/service-page";

import styles from "./service-page.module.css";

interface ServiceSectionHeaderProps extends ServiceSectionMeta {
  /** Heading level for the section title. Defaults to h2. */
  as?: "h2" | "h3";
}

/** Kicker row (`01 // Kicker` + rule), title and optional lead paragraph. */
export function ServiceSectionHeader({
  as: Heading = "h2",
  kicker,
  lead,
  number,
  title,
}: ServiceSectionHeaderProps) {
  return (
    <>
      <div className={styles.sectionKickerRow}>
        <span className={styles.sectionKickerLabel}>
          {number} 
          {/* //  */}
          {kicker}
        </span>
        <div className={styles.sectionDivider} aria-hidden="true" />
      </div>
      <Heading className={styles.sectionTitle}>{title}</Heading>
      {lead && <p className={styles.sectionLead}>{lead}</p>}
    </>
  );
}
