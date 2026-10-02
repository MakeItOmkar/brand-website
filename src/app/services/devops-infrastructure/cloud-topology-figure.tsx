import type { TopologyStat } from "@/content/devops-infrastructure";

import styles from "./cloud-topology.module.css";

interface CloudTopologyFigureProps {
  filename: string;
  badge: string;
  stats: readonly TopologyStat[];
}

/** Inline GitOps delivery diagram: source → build → registry → cluster → edge. */
function CloudTopologyDiagram() {
  return (
    <svg
      viewBox="0 0 720 150"
      role="img"
      aria-label="GitOps delivery path: source control to CI build to artifact registry to multi-zone Kubernetes cluster to edge CDN"
      className={styles.topologySvg}
    >
      {/* Connectors */}
      <line
        x1="120"
        y1="75"
        x2="158"
        y2="75"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1.4"
        strokeDasharray="5 4"
      />
      <line x1="276" y1="75" x2="314" y2="75" stroke="rgba(255,255,255,0.2)" strokeWidth="1.4" />
      <line x1="432" y1="75" x2="470" y2="75" stroke="rgba(255,255,255,0.2)" strokeWidth="1.4" />
      <line x1="602" y1="75" x2="634" y2="75" stroke="rgba(255,255,255,0.2)" strokeWidth="1.4" />

      {/* Source node */}
      <rect x="6" y="47" width="114" height="56" rx="6" fill="#1B1B1E" stroke="#494454" strokeWidth="1.07" />
      <text x="18" y="72" fill="#E4E1E6" fontSize="9.5" fontWeight="700">
        GIT SOURCE
      </text>
      <text x="18" y="86" fill="#958EA0" fontSize="7.5">
        Immutable commits
      </text>

      {/* Build node */}
      <rect x="158" y="47" width="118" height="56" rx="6" fill="#1B1B1E" stroke="#494454" strokeWidth="1.07" />
      <text x="170" y="72" fill="#E4E1E6" fontSize="9.5" fontWeight="700">
        CI BUILDER
      </text>
      <text x="170" y="86" fill="#ADC6FF" fontSize="7.5">
        Actions · SAST/DAST
      </text>

      {/* Registry node */}
      <rect x="314" y="47" width="118" height="56" rx="6" fill="#1B1B1E" stroke="#494454" strokeWidth="1.07" />
      <text x="326" y="72" fill="#E4E1E6" fontSize="9.5" fontWeight="700">
        REGISTRY
      </text>
      <text x="326" y="86" fill="#958EA0" fontSize="7.5">
        Signed artifacts
      </text>

      {/* Cluster node — highlighted */}
      <rect x="470" y="40" width="132" height="70" rx="6" fill="#2A2A2D" stroke="#D0BCFF" strokeWidth="1.07" />
      <text x="482" y="64" fill="#D0BCFF" fontSize="10" fontWeight="800">
        K8S CLUSTER
      </text>
      <text x="482" y="78" fill="#E4E1E6" fontSize="7.9">
        Multi-AZ · mTLS
      </text>
      <text x="482" y="91" fill="#958EA0" fontSize="6.5">
        HPA · Cilium eBPF
      </text>

      {/* Edge node */}
      <rect x="634" y="47" width="80" height="56" rx="6" fill="#1B1B1E" stroke="#494454" strokeWidth="1.07" />
      <text x="645" y="72" fill="#E4E1E6" fontSize="9.5" fontWeight="700">
        EDGE
      </text>
      <text x="645" y="86" fill="#A078FF" fontSize="7.5">
        CDN PoPs
      </text>

      {/* Signal markers */}
      <circle cx="152" cy="75" r="2.6" fill="#D0BCFF" />
      <circle cx="308" cy="75" r="2.6" fill="#ADC6FF" />
      <circle cx="464" cy="75" r="2.6" fill="#D0BCFF" />
      <circle cx="628" cy="75" r="2.6" fill="#ADC6FF" />
    </svg>
  );
}

/** Editor-chrome framed topology diagram with a technology stat footer. */
export function CloudTopologyFigure({
  badge,
  filename,
  stats,
}: CloudTopologyFigureProps) {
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
        <CloudTopologyDiagram />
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
