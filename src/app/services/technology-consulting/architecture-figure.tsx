import type { architectureTeaser } from "@/content/technology-consulting";

import styles from "./architecture-figure.module.css";

type TeaserContent = typeof architectureTeaser;

/**
 * Section 01 figure — inline SVG reference target-state architecture, mirroring
 * the Figma "Visual Architecture Teaser Diagram".
 */
export function ArchitectureTeaserFigure({ content }: { content: TeaserContent }) {
  return (
    <figure className={styles.card}>
      <div className={styles.header}>
        <figcaption className={styles.caption}>{content.caption}</figcaption>
        <span className={styles.badge}>{content.badge}</span>
      </div>

      <svg
        viewBox="0 0 792 176"
        role="img"
        aria-label="Reference target-state architecture: modular services fed by an API gateway, backed by event streaming and a data layer, observed end to end."
        className={styles.svg}
      >
        {/* Legacy source block */}
        <rect
          x="24"
          y="53"
          width="140"
          height="70"
          rx="6"
          fill="#1F1F22"
          stroke="#494454"
          strokeWidth="1.5"
        />
        <text x="40" y="84" className={styles.svgTitle}>
          LEGACY CORE
        </text>
        <text x="40" y="104" className={styles.svgMeta}>
          Monolith · coupled
        </text>

        {/* Dashed migration arrow */}
        <line
          x1="172"
          y1="88"
          x2="248"
          y2="88"
          stroke="#8B5CF6"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
        <polygon points="248,82 260,88 248,94" fill="#8B5CF6" />

        {/* Target-state hub */}
        <rect
          x="266"
          y="34"
          width="180"
          height="108"
          rx="8"
          fill="#1F1F22"
          stroke="#8B5CF6"
          strokeWidth="2"
        />
        <text x="286" y="72" className={styles.svgAccent}>
          TARGET STATE
        </text>
        <text x="286" y="96" className={styles.svgMeta}>
          Modular services
        </text>
        <text x="286" y="116" className={styles.svgMeta}>
          API gateway · async events
        </text>

        {/* Hub → satellite connectors */}
        <line x1="452" y1="62" x2="532" y2="38" stroke="#8B5CF6" strokeWidth="1.5" />
        <line x1="452" y1="88" x2="532" y2="88" stroke="#8B5CF6" strokeWidth="1.5" />
        <line x1="452" y1="114" x2="532" y2="138" stroke="#8B5CF6" strokeWidth="1.5" />

        {/* Satellite blocks */}
        <rect
          x="534"
          y="16"
          width="234"
          height="44"
          rx="6"
          fill="#1F1F22"
          stroke="#494454"
          strokeWidth="1.5"
        />
        <text x="552" y="36" className={styles.svgTitle}>
          EVENT STREAM
        </text>
        <text x="552" y="52" className={styles.svgMeta}>
          Kafka · backpressure-safe
        </text>

        <rect
          x="534"
          y="66"
          width="234"
          height="44"
          rx="6"
          fill="#1F1F22"
          stroke="#494454"
          strokeWidth="1.5"
        />
        <text x="552" y="86" className={styles.svgTitle}>
          DATA LAYER
        </text>
        <text x="552" y="102" className={styles.svgMeta}>
          CQRS · read/write split
        </text>

        <rect
          x="534"
          y="116"
          width="234"
          height="44"
          rx="6"
          fill="#1F1F22"
          stroke="#494454"
          strokeWidth="1.5"
        />
        <text x="552" y="136" className={styles.svgTitle}>
          OBSERVABILITY
        </text>
        <text x="552" y="152" className={styles.svgMeta}>
          Traces · SLO alerting
        </text>
      </svg>
    </figure>
  );
}
