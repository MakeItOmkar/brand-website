import { GitMerge } from "lucide-react";

import { Icon } from "@/components/ui";
import type { deliveryPipeline } from "@/content/custom-software-engineering";

import styles from "./delivery-pipeline.module.css";

type PipelineContent = typeof deliveryPipeline;

/** Section 01 figure — contract-first delivery pipeline with gated stages. */
export function DeliveryPipelineFigure({ content }: { content: PipelineContent }) {
  const stages = [
    { label: "Contract", detail: "OpenAPI schema", gate: true },
    { label: "Implement", detail: "Typed slices", gate: false },
    { label: "Verify", detail: "Test gates", gate: true },
    { label: "Deploy", detail: "Canary rollout", gate: false },
    { label: "Observe", detail: "SLO alerts", gate: true },
  ];

  return (
    <figure className={styles.card}>
      <div className={styles.bar}>
        <span className={styles.title}>
          <Icon icon={GitMerge} size="sm" className={styles.titleIcon} />
          {content.title}
        </span>
        <span className={styles.badge}>{content.badge}</span>
      </div>

      <ol className={styles.stages} aria-label="Delivery pipeline stages">
        {stages.map((stage, index) => (
          <li key={stage.label} className={styles.stage}>
            <span
              className={stage.gate ? styles.nodeGate : styles.node}
              aria-hidden="true"
            />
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
