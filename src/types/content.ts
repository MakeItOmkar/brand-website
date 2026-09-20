import type { LucideIcon } from "lucide-react";

/** A capability card rendered in the home page services grid. */
export interface Capability {
  title: string;
  description: string;
  /** Path to a local SVG icon in /public. */
  icon: string;
}

/** A core value card on the about page. */
export interface ValueItem {
  title: string;
  description: string;
  /** Decorative glyph rendered in the value card. */
  icon: string;
}

/** A team member card on the about page. */
export interface TeamMember {
  name: string;
  role: string;
  skills: readonly string[];
  image: string;
  alt: string;
}

/** From/to labels describing a process phase transition. */
export interface PhaseMeta {
  from: string;
  to: string;
  icon: LucideIcon;
  /** Which label the icon sits before ("left" = first label, "right" = second). */
  iconSide: "left" | "right";
}

/** One step of the process timeline on /process. */
export interface ProcessPhase {
  number: string;
  title: string;
  description: string;
  /** Whether the card sits on the left (false) or right (true) on desktop. */
  reverse: boolean;
  /** Only the first phase gets the glowing gradient node with ping ring. */
  active?: boolean;
  meta: PhaseMeta;
}

/** A frequently asked question card on /contact. */
export interface Faq {
  icon: LucideIcon;
  question: string;
  answer: string;
}

/** A labelled option for the contact form selects. */
export interface SelectOption {
  value: string;
  label: string;
}

/** A legal document rendered by /legal/[slug]. */
export interface LegalDocument {
  slug: string;
  title: string;
  description: string;
  /** Ordered sections: heading + paragraphs. */
  sections: readonly { heading: string; body: readonly string[] }[];
}
