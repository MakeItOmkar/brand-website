import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/ui";
import { phases } from "@/content/process";

import styles from "./process.module.css";

export const metadata: Metadata = {
  title: "Process",
  description:
    "Our methodology is rooted in precision and creativity — a strict, transparent process from discovery to ongoing support.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <div className={styles.page}>
      {/* ── Main Canvas ── */}
      <div className={styles.mainCanvas}>
        {/* ── Header ── */}
        <header className={styles.hero}>
          <h1 className={styles.heroTitle}>
            How We Turn Ideas Into Reality
          </h1>
          <p className={styles.heroLead}>
            Our methodology is rooted in precision and creativity. We follow a
            strict, transparent process to ensure every digital product we
            engineer exceeds expectations.
          </p>
        </header>

        {/* ── Timeline ── */}
        <section className={styles.timelineSection} aria-label="Process phases">
          <div className={styles.timelineLine} aria-hidden="true" />
          <div className={styles.timelineList}>
            {phases.map((phase) => (
              <div
                key={phase.number}
                className={`${styles.timelineRow} ${phase.reverse ? styles.timelineRowReverse : ""}`}
              >
                {/* Card column — order handled by row direction on desktop */}
                <div
                  className={`${styles.cardCol} ${phase.reverse ? styles.cardColRight : styles.cardColLeft}`}
                >
                  <article className={styles.card}>
                    <div className={styles.cardHeader}>
                      <span className={styles.cardNumber} aria-hidden="true">
                        {phase.number}
                      </span>
                      <h2 className={styles.cardTitle}>{phase.title}</h2>
                    </div>
                    <p className={styles.cardDesc}>{phase.description}</p>
                  </article>
                </div>

                {/* Node on the line */}
                <div
                  className={`${styles.node} ${phase.active ? styles.nodeActive : ""}`}
                  aria-hidden="true"
                >
                  {phase.active && <span className={styles.nodePing} />}
                </div>

                {/* Meta labels column */}
                <div
                  className={`${styles.metaCol} ${phase.reverse ? styles.metaColLeft : styles.metaColRight}`}
                >
                  <div className={styles.meta}>
                    {phase.meta.iconSide === "left" && (
                      <Icon
                        icon={phase.meta.icon}
                        size="sm"
                        className={styles.metaIcon}
                      />
                    )}
                    <span>{phase.meta.from}</span>
                    <Icon
                      icon={ArrowRight}
                      size="sm"
                      className={styles.metaArrow}
                    />
                    {phase.meta.iconSide === "right" && (
                      <Icon
                        icon={phase.meta.icon}
                        size="sm"
                        className={styles.metaIcon}
                      />
                    )}
                    <span>{phase.meta.to}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
