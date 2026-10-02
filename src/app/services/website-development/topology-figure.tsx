import type { TopologyStat } from "@/content/website-development";

import styles from "./topology.module.css";

interface TopologyFigureProps {
  filename: string;
  badge: string;
  stats: readonly TopologyStat[];
}

/** Inline request-topology diagram: client → edge runtime → CDN / headless CMS. */
function TopologyDiagram() {
  return (
    <svg
      viewBox="0 0 502 172"
      role="img"
      aria-label="Request topology: client to edge runtime to global CDN and headless CMS"
      className={styles.topologySvg}
    >
      {/* Connectors */}
      <line
        x1="100"
        y1="86"
        x2="165"
        y2="86"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1.4"
        strokeDasharray="5 4"
      />
      <path
        d="M265 86 H300 V48 H346"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1.4"
        fill="none"
      />
      <path
        d="M265 86 H300 V124 H346"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1.4"
        fill="none"
      />

      {/* Client node */}
      <rect
        x="14"
        y="57"
        width="86"
        height="58"
        rx="6"
        fill="#1B1B1E"
        stroke="#494454"
        strokeWidth="1.07"
      />
      <text x="24" y="80" fill="#E4E1E6" fontSize="9.5" fontWeight="700">
        CLIENT
      </text>
      <text x="24" y="94" fill="#958EA0" fontSize="7.5">
        Next.js Router
      </text>

      {/* Edge node — highlighted */}
      <rect
        x="165"
        y="50"
        width="100"
        height="72"
        rx="6"
        fill="#2A2A2D"
        stroke="#D0BCFF"
        strokeWidth="1.07"
      />
      <text x="175" y="76" fill="#D0BCFF" fontSize="10" fontWeight="800">
        EDGE RUNTIME
      </text>
      <text x="175" y="90" fill="#E4E1E6" fontSize="7.9">
        Middleware · ISR
      </text>
      <text x="175" y="103" fill="#958EA0" fontSize="6.5">
        RSC Streaming
      </text>

      {/* CDN node */}
      <rect
        x="346"
        y="20"
        width="142"
        height="56"
        rx="6"
        fill="#1B1B1E"
        stroke="#494454"
        strokeWidth="1.07"
      />
      <text x="356" y="42" fill="#E4E1E6" fontSize="9.5" fontWeight="700">
        GLOBAL CDN
      </text>
      <text x="356" y="56" fill="#ADC6FF" fontSize="7.5">
        Edge Cache · 32 PoPs
      </text>

      {/* CMS node */}
      <rect
        x="346"
        y="96"
        width="142"
        height="56"
        rx="6"
        fill="#1B1B1E"
        stroke="#494454"
        strokeWidth="1.07"
      />
      <text x="356" y="118" fill="#E4E1E6" fontSize="9.5" fontWeight="700">
        HEADLESS CMS
      </text>
      <text x="356" y="132" fill="#A078FF" fontSize="7.5">
        Sanity · GraphQL
      </text>

      {/* Signal markers */}
      <circle cx="97" cy="86" r="2.6" fill="#D0BCFF" />
      <circle cx="262" cy="86" r="2.6" fill="#ADC6FF" />
    </svg>
  );
}

/** Editor-chrome framed topology diagram with a technology stat footer. */
export function TopologyFigure({ badge, filename, stats }: TopologyFigureProps) {
  return (
    <figure className={styles.topology}>
      <div className={styles.topologyBar}>
        <span className={styles.topologyDots} aria-hidden="true">
          <span className={styles.dotError} />
          <span className={styles.dotInfo} />
          <span className={styles.dotPrimary} />
        </span>
        <span className={styles.topologyFile}>{filename}</span>
        <span className={styles.topologyBadge}>{badge}</span>
      </div>

      <div className={styles.topologyCanvas}>
        <TopologyDiagram />
      </div>

      <figcaption className={styles.topologyStats}>
        {stats.map((stat) => (
          <div key={stat.label} className={styles.statItem}>
            <span className={styles.statLabel}>{stat.label}</span>
            {stat.values.map((value) => (
              <span
                key={value}
                className={
                  stat.tone === "accent"
                    ? styles.statValueAccent
                    : styles.statValue
                }
              >
                {value}
              </span>
            ))}
          </div>
        ))}
      </figcaption>
    </figure>
  );
}
