import { cn } from "@/lib/cn";
import type { ServicePhaseContent, ServiceSectionMeta } from "@/types/service-page";

import styles from "./service-page.module.css";
import { ServiceSectionHeader } from "./service-section-header";
import { toneBadgeClass, toneIconClass } from "./tone";

interface ServiceTimelineProps {
  meta: ServiceSectionMeta;
  phases: readonly ServicePhaseContent[];
  /** Anchor id for the section. Defaults to "process". */
  id?: string;
}

/** Section 04 — numbered delivery phases on a vertical rail. */
export function ServiceTimeline({
  id = "process",
  meta,
  phases,
}: ServiceTimelineProps) {
  return (
    <section id={id} className={styles.sectionBlock}>
      <ServiceSectionHeader
        number={meta.number}
        kicker={meta.kicker}
        title={meta.title}
        lead={meta.lead}
      />

      <ol className={styles.timeline}>
        <span className={styles.timelineRail} aria-hidden="true" />
        {phases.map((phase) => (
          <li key={phase.number} className={styles.phaseRow}>
            <div className={cn(styles.phaseBadge, toneBadgeClass(phase.tone))}>
              {phase.number}
            </div>

            <article className={styles.phaseCard}>
              <div className={styles.phaseHead}>
                <h3 className={styles.phaseTitle}>{phase.title}</h3>
                <span className={cn(styles.phaseTime, toneIconClass(phase.tone))}>
                  {phase.timeframe}
                </span>
              </div>

              <p className={styles.phaseDesc}>{phase.description}</p>

              {phase.tags && phase.tags.length > 0 && (
                <div className={styles.phaseTags}>
                  {phase.tags.map((tag) => (
                    <span key={tag} className={styles.phaseTag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
