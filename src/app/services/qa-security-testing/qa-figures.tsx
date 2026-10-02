import { Activity, ShieldCheck } from "lucide-react";

import { Icon } from "@/components/ui";
import { ServiceSectionHeader } from "@/components/sections";
import type { labSection, telemetry } from "@/content/qa-security-testing";

import styles from "./qa-figures.module.css";

type TelemetryContent = typeof telemetry;
type LabContent = typeof labSection;

/** Inline area chart: automated suite pass rate over the last run window. */
function TelemetryChart() {
  return (
    <svg
      viewBox="0 0 520 144"
      role="img"
      aria-label="Automated test telemetry: suite pass rate trending upward across the run window"
      className={styles.chartSvg}
    >
      <defs>
        <linearGradient id="qa-telemetry-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(208,188,255,0.3)" />
          <stop offset="100%" stopColor="rgba(208,188,255,0)" />
        </linearGradient>
      </defs>

      <path
        d="M0 118 L65 96 L130 104 L195 70 L260 82 L325 44 L390 54 L455 24 L520 32 L520 144 L0 144 Z"
        fill="url(#qa-telemetry-fill)"
      />
      <path
        d="M0 118 L65 96 L130 104 L195 70 L260 82 L325 44 L390 54 L455 24 L520 32"
        fill="none"
        stroke="#D0BCFF"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="455" cy="24" r="5" fill="#ADC6FF" stroke="#131316" strokeWidth="2.5" />
    </svg>
  );
}

/** Two-column overview figure: telemetry chart card + escaping-defects gauge card. */
export function QaTelemetryFigure({ content }: { content: TelemetryContent }) {
  return (
    <div className={styles.figureGrid}>
      <figure className={styles.chartCard}>
        <div className={styles.chartBar}>
          <span className={styles.chartTitle}>
            <Icon icon={Activity} size="sm" className={styles.chartIcon} />
            {content.title}
          </span>
          <span className={styles.chartBadge}>{content.badge}</span>
        </div>

        <div className={styles.chartCanvas}>
          <TelemetryChart />
        </div>

        <figcaption className={styles.chartFooter}>
          {content.stats.map((stat) => (
            <div key={stat.label} className={styles.chartStat}>
              <span className={styles.chartStatLabel}>{stat.label}</span>
              <span className={styles.chartStatValue}>{stat.value}</span>
            </div>
          ))}
        </figcaption>
      </figure>

      <div className={styles.gaugeCard}>
        <span className={styles.gaugeRing}>
          <Icon icon={ShieldCheck} size="lg" className={styles.gaugeIcon} />
        </span>
        <span className={styles.gaugeValue}>{content.gaugeValue}</span>
        <span className={styles.gaugeCaption}>{content.gaugeCaption}</span>
      </div>
    </div>
  );
}

/** Section 03 — physical device lab media card + coverage matrix table. */
export function QaLabSection({ content }: { content: LabContent }) {
  return (
    <section id="lab" className={styles.sectionBlock}>
      <ServiceSectionHeader
        number={content.number}
        kicker={content.kicker}
        title={content.title}
      />

      <div className={styles.labHero}>
        <div className={styles.labHeroGrid} aria-hidden="true" />
        <div className={styles.labHeroOverlay}>
          <h3 className={styles.labHeroTitle}>{content.overlay.title}</h3>
          <p className={styles.labHeroBody}>{content.overlay.body}</p>
        </div>
      </div>

      <div className={styles.matrixScroll}>
        <table className={styles.matrix}>
          <thead>
            <tr>
              {content.columns.map((column) => (
                <th key={column} scope="col" className={styles.matrixHeadCell}>
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {content.rows.map((row) => (
              <tr key={row.platform} className={styles.matrixRow}>
                <td className={styles.matrixPlatform}>{row.platform}</td>
                <td className={styles.matrixEngine}>{row.engine}</td>
                <td className={styles.matrixCoverage}>{row.coverage}</td>
                <td className={styles.matrixStatus}>{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
