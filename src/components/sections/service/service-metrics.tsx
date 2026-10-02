import { Icon } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { ServiceMetricContent } from "@/types/service-page";

import styles from "./service-page.module.css";
import { toneIconClass, toneValueClass } from "./tone";

interface ServiceMetricsProps {
  metrics: readonly ServiceMetricContent[];
  /** Accessible label for the metrics region. */
  ariaLabel?: string;
}

/** Key performance indicators / stats bar beneath the hero. */
export function ServiceMetrics({
  ariaLabel = "Key metrics",
  metrics,
}: ServiceMetricsProps) {
  return (
    <section className={styles.metricsSection} aria-label={ariaLabel}>
      <div className={styles.metricsGrid}>
        {metrics.map((metric) => (
          <div key={metric.label} className={styles.metricCard}>
            <div className={styles.metricHead}>
              <span className={styles.metricLabel}>{metric.label}</span>
              {metric.icon && (
                <Icon
                  icon={metric.icon}
                  size="sm"
                  className={toneIconClass(metric.tone)}
                />
              )}
            </div>
            <p className={cn(styles.metricValue, toneValueClass(metric.tone))}>
              {metric.value}
            </p>
            <p className={styles.metricDesc}>{metric.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
