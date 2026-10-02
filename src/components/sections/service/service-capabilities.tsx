import { Icon } from "@/components/ui";
import { cn } from "@/lib/cn";
import type {
  ServiceCapabilityContent,
  ServiceSectionMeta,
} from "@/types/service-page";

import styles from "./service-page.module.css";
import { ServiceSectionHeader } from "./service-section-header";
import { toneBulletClass, toneIconClass } from "./tone";

interface ServiceCapabilitiesProps {
  meta: ServiceSectionMeta;
  capabilities: readonly ServiceCapabilityContent[];
  /** Anchor id for the section. Defaults to "capabilities". */
  id?: string;
}

/** Section 02 — capability cards with tone-coloured icons and optional bullets. */
export function ServiceCapabilities({
  capabilities,
  id = "capabilities",
  meta,
}: ServiceCapabilitiesProps) {
  return (
    <section id={id} className={styles.sectionBlock}>
      <ServiceSectionHeader
        number={meta.number}
        kicker={meta.kicker}
        title={meta.title}
        lead={meta.lead}
      />

      <div className={styles.capGrid}>
        {capabilities.map((card) => (
          <article key={card.title} className={styles.capCard}>
            <div className={styles.capTop}>
              <div className={styles.capIconBox}>
                <Icon
                  icon={card.icon}
                  size="md"
                  className={toneIconClass(card.tone)}
                />
              </div>
              <h3 className={styles.capTitle}>{card.title}</h3>
              <p className={styles.capDesc}>{card.description}</p>
            </div>

            {card.bulletItems && card.bulletItems.length > 0 && (
              <ul className={styles.capList}>
                {card.bulletItems.map((bullet) => (
                  <li key={bullet} className={styles.capItem}>
                    <span
                      className={cn(styles.capBullet, toneBulletClass(card.tone))}
                      aria-hidden="true"
                    />
                    <span className={styles.capItemText}>{bullet}</span>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
