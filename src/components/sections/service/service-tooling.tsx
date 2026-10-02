import { Icon } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { ServiceSectionMeta, ServiceToolContent } from "@/types/service-page";

import styles from "./service-page.module.css";
import { ServiceSectionHeader } from "./service-section-header";
import { toneIconClass } from "./tone";

interface ServiceToolingProps {
  meta: ServiceSectionMeta;
  tooling: readonly ServiceToolContent[];
  /** Anchor id for the section. Defaults to "tooling". */
  id?: string;
}

/** Section 03 — tooling / technology tiles. */
export function ServiceTooling({
  id = "tooling",
  meta,
  tooling,
}: ServiceToolingProps) {
  return (
    <section id={id} className={styles.sectionBlock}>
      <ServiceSectionHeader
        number={meta.number}
        kicker={meta.kicker}
        title={meta.title}
        lead={meta.lead}
      />

      <div className={styles.toolGrid}>
        {tooling.map((tool) => (
          <div key={tool.name} className={styles.toolCard}>
            <Icon
              icon={tool.icon}
              size="lg"
              className={cn(styles.toolIcon, toneIconClass(tool.tone))}
            />
            <span className={styles.toolName}>{tool.name}</span>
            <span className={styles.toolCategory}>{tool.category}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
