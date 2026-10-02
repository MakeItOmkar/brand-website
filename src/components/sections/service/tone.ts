import type { ServiceTone } from "@/types/service-page";

import styles from "./service-page.module.css";

/** Resolve a semantic tone to its icon color class (falls back to primary). */
export function toneIconClass(tone: ServiceTone = "primary"): string {
  switch (tone) {
    case "secondary":
      return styles.iconSecondary;
    case "accent":
      return styles.iconAccent;
    case "neutral":
      return styles.iconNeutral;
    default:
      return styles.iconPrimary;
  }
}

/** Resolve a semantic tone to its list-bullet class. */
export function toneBulletClass(tone: ServiceTone = "primary"): string {
  switch (tone) {
    case "secondary":
      return styles.bulletSecondary;
    case "accent":
      return styles.bulletAccent;
    case "neutral":
      return styles.bulletNeutral;
    default:
      return styles.bulletPrimary;
  }
}

/** Resolve a semantic tone to its metric-value class. */
export function toneValueClass(tone: ServiceTone = "primary"): string {
  switch (tone) {
    case "secondary":
      return styles.valSecondary;
    case "accent":
      return styles.valAccent;
    case "neutral":
      return styles.valNeutral;
    default:
      return styles.valPrimary;
  }
}

/** Resolve a semantic tone to its phase-badge class. */
export function toneBadgeClass(tone: ServiceTone = "primary"): string {
  switch (tone) {
    case "secondary":
      return styles.badgeSecondary;
    case "accent":
      return styles.badgeAccent;
    case "neutral":
      return styles.badgeNeutral;
    default:
      return styles.badgePrimary;
  }
}
