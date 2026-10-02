import type { LucideIcon } from "lucide-react";

/**
 * Shared content contract for service detail pages.
 *
 * Every service sub-page (design-branding, website-development, and the ones
 * still to come) describes itself with these shapes and renders through the
 * reusable section components in `@/components/sections/service`. Adding a new
 * service page therefore means writing one content file and composing the
 * section components — no page-level markup or CSS to duplicate.
 */

/** Semantic accent applied to icons, bullets, values, badges and phase nodes. */
export type ServiceTone = "primary" | "secondary" | "accent" | "neutral";

/** A single breadcrumb link rendered above the hero. */
export interface ServiceBreadcrumb {
  label: string;
  href: string;
}

/** Hero / CTA call-to-action. */
export interface ServiceAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

/** Hero copy + primary calls to action. */
export interface ServiceHeroContent {
  eyebrow: string;
  title: string;
  lead: string;
  actions: readonly ServiceAction[];
}

/** A KPI card in the metrics bar. */
export interface ServiceMetricContent {
  label: string;
  value: string;
  description: string;
  tone?: ServiceTone;
  /** Optional icon rendered opposite the label. */
  icon?: LucideIcon;
}

/** Numbered heading shared by every content section. */
export interface ServiceSectionMeta {
  number: string;
  kicker: string;
  title: string;
  lead?: string;
}

/** Visual card in the overview mosaic. */
export interface ServiceMosaicCard {
  badge: string;
  title: string;
  description?: string;
}

/** Section 01 — narrative overview, optional mosaic media. */
export interface ServiceOverviewContent extends ServiceSectionMeta {
  body: readonly string[];
  mosaic?: readonly ServiceMosaicCard[];
}

/** Section 02 — capability card. */
export interface ServiceCapabilityContent {
  title: string;
  description: string;
  icon: LucideIcon;
  tone?: ServiceTone;
  /** Optional supporting bullet list. */
  bulletItems?: readonly string[];
}

/** Section 03 — tooling / stack tile. */
export interface ServiceToolContent {
  name: string;
  category: string;
  icon: LucideIcon;
  tone?: ServiceTone;
}

/** Section 04 — delivery phase. */
export interface ServicePhaseContent {
  number: string;
  timeframe: string;
  title: string;
  description: string;
  tone?: ServiceTone;
  /** Optional deliverable tags for the phase. */
  tags?: readonly string[];
}

/** Section 05 — deliverable card. */
export interface ServiceDeliverableContent {
  title: string;
  description: string;
  /** Falls back to a check mark when omitted. */
  icon?: LucideIcon;
}

/** Section 06 — FAQ accordion entry. */
export interface ServiceFaqContent {
  question: string;
  answer: string;
}

/** Bottom conversion banner. */
export interface ServiceCtaContent {
  eyebrow: string;
  title: string;
  body: string;
  actions: readonly ServiceAction[];
  /** Optional reassurance line rendered under the actions. */
  note?: string;
}
