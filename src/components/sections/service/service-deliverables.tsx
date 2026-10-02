import { Check } from "lucide-react";

import { Icon } from "@/components/ui";
import type {
  ServiceDeliverableContent,
  ServiceSectionMeta,
} from "@/types/service-page";

import styles from "./service-page.module.css";
import { ServiceSectionHeader } from "./service-section-header";

interface ServiceDeliverablesProps {
  meta: ServiceSectionMeta;
  deliverables: readonly ServiceDeliverableContent[];
  /** Anchor id for the section. Defaults to "deliverables". */
  id?: string;
}

/** Section 05 — deliverable cards; falls back to a check mark without an icon. */
export function ServiceDeliverables({
  deliverables,
  id = "deliverables",
  meta,
}: ServiceDeliverablesProps) {
  return (
    <section id={id} className={styles.sectionBlock}>
      <ServiceSectionHeader
        number={meta.number}
        kicker={meta.kicker}
        title={meta.title}
        lead={meta.lead}
      />

      <div className={styles.deliverGrid}>
        {deliverables.map((item) => (
          <div key={item.title} className={styles.deliverCard}>
            {item.icon ? (
              <Icon icon={item.icon} size="md" className={styles.deliverIcon} />
            ) : (
              <span className={styles.deliverIconCircle}>
                <Icon icon={Check} size="xs" />
              </span>
            )}
            <div className={styles.deliverCopy}>
              <h3 className={styles.deliverTitle}>{item.title}</h3>
              <p className={styles.deliverDesc}>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
