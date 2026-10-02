import { Rocket } from "lucide-react";

import { Icon } from "@/components/ui";
import type { releasePipeline } from "@/content/mobile-app-development";

import styles from "./release-pipeline.module.css";

type PipelineContent = typeof releasePipeline;

/** Section 01 figure — mobile release train card with stage flow + run stats. */
export function ReleasePipelineFigure({ content }: { content: PipelineContent }) {
  const stages = [
    { label: "Commit", detail: "PR checks" },
    { label: "Build", detail: "Fastlane" },
    { label: "Test", detail: "Device farm" },
    { label: "Review", detail: "Store queue" },
    { label: "Rollout", detail: "Phased 10%" },
  ];

  return (
    <figure className={styles.card}>
      <div className={styles.bar}>
        <span className={styles.title}>
          <Icon icon={Rocket} size="sm" className={styles.titleIcon} />
          {content.title}
        </span>
        <span className={styles.badge}>{content.badge}</span>
      </div>

      <ol className={styles.stages} aria-label="Mobile release train stages">
        {stages.map((stage, index) => (
          <li key={stage.label} className={styles.stage}>
            <span className={styles.stageDot} aria-hidden="true">
              {index + 1}
            </span>
            <span className={styles.stageLabel}>{stage.label}</span>
            <span className={styles.stageDetail}>{stage.detail}</span>
            {index < stages.length - 1 && (
              <span className={styles.stageLine} aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>

      <figcaption className={styles.footer}>
        {content.stats.map((stat) => (
          <div key={stat.label} className={styles.stat}>
            <span className={styles.statLabel}>{stat.label}</span>
            <span className={styles.statValue}>{stat.value}</span>
          </div>
        ))}
      </figcaption>
    </figure>
  );
}
