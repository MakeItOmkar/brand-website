import type { ReactNode } from "react";

import type { ServiceOverviewContent } from "@/types/service-page";

import styles from "./service-page.module.css";
import { ServiceSectionHeader } from "./service-section-header";

interface ServiceOverviewProps extends ServiceOverviewContent {
  /**
   * Optional bespoke media rendered when no `mosaic` is supplied — e.g. the
   * website-development request-topology diagram.
   */
  figure?: ReactNode;
  /** Anchor id for the section. Defaults to "overview". */
  id?: string;
}

/** Section 01 — narrative body, rendered as a two-column grid. */
export function ServiceOverview({
  body,
  figure,
  id = "overview",
  kicker,
  mosaic,
  number,
  title,
}: ServiceOverviewProps) {
  return (
    <section id={id} className={styles.sectionBlock}>
      <ServiceSectionHeader number={number} kicker={kicker} title={title} />

      <div className={styles.overviewCols}>
        {body.map((paragraph, index) => (
          <p key={index} className={styles.overviewText}>
            {paragraph}
          </p>
        ))}
      </div>

      {mosaic && mosaic.length > 0 && (
        <div className={styles.mosaicGrid}>
          {mosaic.slice(0, 2).map((card, index) => (
            <div key={card.title} className={styles.mosaicCard}>
              <div
                className={
                  index === 0 ? styles.mosaicCardBg1 : styles.mosaicCardBg2
                }
                aria-hidden="true"
              />
              <div className={styles.mosaicCardOverlay} aria-hidden="true" />
              <div className={styles.mosaicContent}>
                <span
                  className={
                    index === 0
                      ? styles.mosaicBadgePrimary
                      : styles.mosaicBadgeSecondary
                  }
                >
                  {card.badge}
                </span>
                <h3 className={styles.mosaicTitle}>{card.title}</h3>
              </div>
            </div>
          ))}
        </div>
      )}

      {!mosaic?.length && figure && (
        <div className={styles.overviewFigure}>{figure}</div>
      )}
    </section>
  );
}
