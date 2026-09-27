import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown } from "lucide-react";

import { ServiceIndexSidebar } from "@/components/sections/service-index-sidebar";
import { Button, Icon } from "@/components/ui";
import {
  availability,
  bottomCta,
  breadcrumbs,
  capabilities,
  capabilitiesSection,
  deliverables,
  deliverablesSection,
  faqs,
  faqSection,
  hero,
  metrics,
  overview,
  processPhases,
  processSection,
  tooling,
  toolingSection,
} from "@/content/design-branding";
import { cn } from "@/lib/cn";

import styles from "./page.module.css";

const metaDescription =
  "Strategic brand identity systems, mathematical type scales, design tokens, and conversion-optimized UI/UX interface design engineered with synthetic neo-noir aesthetics.";

export const metadata: Metadata = {
  title: "Design & Branding",
  description: metaDescription,
  alternates: { canonical: "/services/design-branding" },
  openGraph: {
    title: "Design & Branding | MakeIT4u",
    description: metaDescription,
    type: "website",
  },
};

/** Helper for tone class mapping */
function getToneColorClass(tone: "primary" | "secondary" | "accent" | "neutral") {
  switch (tone) {
    case "primary":
      return styles.iconPrimary;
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

function getBulletToneClass(tone: "primary" | "secondary" | "accent" | "neutral") {
  switch (tone) {
    case "primary":
      return styles.bulletPrimary;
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

function getBadgeToneClass(tone: "primary" | "secondary" | "accent" | "neutral") {
  switch (tone) {
    case "primary":
      return styles.badgePrimary;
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

function getValToneClass(tone: "primary" | "secondary" | "accent" | "neutral") {
  switch (tone) {
    case "primary":
      return styles.valPrimary;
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

export default function DesignBrandingPage() {
  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <ServiceIndexSidebar activeSlug="design-branding" />

        <div className={styles.main}>
          <div className={styles.container}>
            {/* Ambient atmospheric backdrop glows */}
            <div className={styles.ambientGlowTop} aria-hidden="true" />
            <div className={styles.ambientGlowRight} aria-hidden="true" />

            {/* ── Breadcrumbs + Availability ── */}
            <div className={styles.topBar}>
              <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
                {breadcrumbs.map((crumb, index) => {
                  const isLast = index === breadcrumbs.length - 1;
                  return (
                    <span key={crumb.href} className={styles.crumbGroup}>
                      {index > 0 && (
                        <span aria-hidden="true" className={styles.crumbSep}>
                          /
                        </span>
                      )}
                      {isLast ? (
                        <span aria-current="page" className={styles.crumbActive}>
                          {crumb.label}
                        </span>
                      ) : (
                        <Link href={crumb.href} className={styles.crumb}>
                          {crumb.label}
                        </Link>
                      )}
                    </span>
                  );
                })}
              </nav>

              <span className={styles.availability}>
                <span className={styles.availabilityDot} aria-hidden="true" />
                {availability}
              </span>
            </div>

            {/* ── Hero Section ── */}
            <section className={styles.hero}>
              <span className={styles.heroEyebrow}>
                <span className={styles.heroDot} aria-hidden="true" />
                {hero.eyebrow}
              </span>
              <h1 className={styles.heroTitle}>{hero.title}</h1>
              <p className={styles.heroLead}>{hero.lead}</p>
              <div className={styles.heroActions}>
                {hero.actions.map((action) => (
                  <Button
                    key={action.label}
                    href={action.href}
                    variant={action.variant}
                    radius="full"
                    rightIcon={
                      action.variant === "primary" ? (
                        <Icon icon={ArrowRight} size="sm" />
                      ) : undefined
                    }
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            </section>

            {/* ── Key Performance Indicators (KPIs) ── */}
            <section className={styles.metricsSection} aria-label="Key performance indicators">
              <div className={styles.metricsGrid}>
                {metrics.map((metric) => (
                  <div key={metric.label} className={styles.metricCard}>
                    <p className={cn(styles.metricValue, getValToneClass(metric.tone))}>
                      {metric.value}
                    </p>
                    <p className={styles.metricLabel}>{metric.label}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* ── Main Content Stream ── */}
            <div className={styles.flow}>
              {/* ── 01: Overview ── */}
              <section id="overview" className={styles.sectionBlock}>
                <div className={styles.sectionKickerRow}>
                  <span className={styles.sectionKickerLabel}>
                    {overview.number} // {overview.kicker}
                  </span>
                  <div className={styles.sectionDivider} aria-hidden="true" />
                </div>

                <h2 className={styles.sectionTitle}>{overview.title}</h2>

                <div className={styles.overviewCols}>
                  {overview.columns.map((col, idx) => (
                    <p key={idx} className={styles.overviewText}>
                      {col}
                    </p>
                  ))}
                </div>

                {/* Visual Feature Mosaic */}
                <div className={styles.mosaicGrid}>
                  <div className={styles.mosaicCard}>
                    <div className={styles.mosaicCardBg1} aria-hidden="true" />
                    <div className={styles.mosaicCardOverlay} aria-hidden="true" />
                    <div className={styles.mosaicContent}>
                      <span className={styles.mosaicBadgePrimary}>
                        {overview.mosaic[0].badge}
                      </span>
                      <h3 className={styles.mosaicTitle}>
                        {overview.mosaic[0].title}
                      </h3>
                    </div>
                  </div>

                  <div className={styles.mosaicCard}>
                    <div className={styles.mosaicCardBg2} aria-hidden="true" />
                    <div className={styles.mosaicCardOverlay} aria-hidden="true" />
                    <div className={styles.mosaicContent}>
                      <span className={styles.mosaicBadgeSecondary}>
                        {overview.mosaic[1].badge}
                      </span>
                      <h3 className={styles.mosaicTitle}>
                        {overview.mosaic[1].title}
                      </h3>
                    </div>
                  </div>
                </div>
              </section>

              {/* ── 02: Capabilities Grid ── */}
              <section id="capabilities" className={styles.sectionBlock}>
                <div className={styles.sectionKickerRow}>
                  <span className={styles.sectionKickerLabel}>
                    {capabilitiesSection.number} // {capabilitiesSection.kicker}
                  </span>
                  <div className={styles.sectionDivider} aria-hidden="true" />
                </div>

                <h2 className={styles.sectionTitle}>
                  {capabilitiesSection.title}
                </h2>
                <p className={styles.sectionLead}>{capabilitiesSection.lead}</p>

                <div className={styles.capGrid}>
                  {capabilities.map((card) => {
                    const CardIcon = card.icon;
                    return (
                      <article key={card.title} className={styles.capCard}>
                        <div className={styles.capTop}>
                          <div className={styles.capIconBox}>
                            <Icon
                              icon={CardIcon}
                              size="md"
                              className={getToneColorClass(card.tone)}
                            />
                          </div>
                          <h3 className={styles.capTitle}>{card.title}</h3>
                          <p className={styles.capDesc}>{card.description}</p>
                        </div>

                        <ul className={styles.capList}>
                          {card.bulletItems.map((bullet) => (
                            <li key={bullet} className={styles.capItem}>
                              <span
                                className={cn(
                                  styles.capBullet,
                                  getBulletToneClass(card.tone),
                                )}
                                aria-hidden="true"
                              />
                              <span className={styles.capItemText}>
                                {bullet}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    );
                  })}
                </div>
              </section>

              {/* ── 03: Tech & Design Stack ── */}
              <section id="tooling" className={styles.sectionBlock}>
                <div className={styles.sectionKickerRow}>
                  <span className={styles.sectionKickerLabel}>
                    {toolingSection.number} // {toolingSection.kicker}
                  </span>
                  <div className={styles.sectionDivider} aria-hidden="true" />
                </div>

                <h2 className={styles.sectionTitle}>{toolingSection.title}</h2>
                <p className={styles.sectionLead}>{toolingSection.lead}</p>

                <div className={styles.toolGrid}>
                  {tooling.map((tool) => {
                    const ToolIcon = tool.icon;
                    return (
                      <div key={tool.name} className={styles.toolCard}>
                        <Icon
                          icon={ToolIcon}
                          size="lg"
                          className={cn(styles.toolIcon, getToneColorClass(tool.tone))}
                        />
                        <span className={styles.toolName}>{tool.name}</span>
                        <span className={styles.toolCategory}>
                          {tool.category}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* ── 04: 4-Phase Delivery Process ── */}
              <section id="process" className={styles.sectionBlock}>
                <div className={styles.sectionKickerRow}>
                  <span className={styles.sectionKickerLabel}>
                    {processSection.number} // {processSection.kicker}
                  </span>
                  <div className={styles.sectionDivider} aria-hidden="true" />
                </div>

                <h2 className={styles.sectionTitle}>{processSection.title}</h2>
                <p className={styles.sectionLead}>{processSection.lead}</p>

                <ol className={styles.timeline}>
                  <span className={styles.timelineRail} aria-hidden="true" />
                  {processPhases.map((phase) => (
                    <li key={phase.number} className={styles.phaseRow}>
                      <div
                        className={cn(
                          styles.phaseBadge,
                          getBadgeToneClass(phase.tone),
                        )}
                      >
                        {phase.number}
                      </div>

                      <article className={styles.phaseCard}>
                        <div className={styles.phaseHead}>
                          <h3 className={styles.phaseTitle}>{phase.title}</h3>
                          <span
                            className={cn(
                              styles.phaseTime,
                              getToneColorClass(phase.tone),
                            )}
                          >
                            {phase.timeframe}
                          </span>
                        </div>

                        <p className={styles.phaseDesc}>{phase.description}</p>

                        <div className={styles.phaseTags}>
                          {phase.tags.map((tag) => (
                            <span key={tag} className={styles.phaseTag}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </article>
                    </li>
                  ))}
                </ol>
              </section>

              {/* ── 05: Deliverables ── */}
              <section id="deliverables" className={styles.sectionBlock}>
                <div className={styles.sectionKickerRow}>
                  <span className={styles.sectionKickerLabel}>
                    {deliverablesSection.number} // {deliverablesSection.kicker}
                  </span>
                  <div className={styles.sectionDivider} aria-hidden="true" />
                </div>

                <h2 className={styles.sectionTitle}>
                  {deliverablesSection.title}
                </h2>

                <div className={styles.deliverablesBox}>
                  <div className={styles.deliverablesGrid}>
                    {deliverables.map((item) => (
                      <div key={item.title} className={styles.deliverableItem}>
                        <div className={styles.deliverableIconCircle}>
                          <Icon icon={Check} size="xs" />
                        </div>
                        <div className={styles.deliverableContent}>
                          <h3 className={styles.deliverableTitle}>
                            {item.title}
                          </h3>
                          <p className={styles.deliverableDesc}>
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* ── 06: FAQs ── */}
              <section id="faq" className={styles.sectionBlock}>
                <div className={styles.sectionKickerRow}>
                  <span className={styles.sectionKickerLabel}>
                    {faqSection.number} // {faqSection.kicker}
                  </span>
                  <div className={styles.sectionDivider} aria-hidden="true" />
                </div>

                <h2 className={styles.sectionTitle}>{faqSection.title}</h2>

                <div className={styles.faqList}>
                  {faqs.map((faq) => (
                    <details key={faq.question} className={styles.faqItem}>
                      <summary className={styles.faqSummary}>
                        <span className={styles.faqQuestion}>
                          {faq.question}
                        </span>
                        <Icon
                          icon={ChevronDown}
                          size="sm"
                          className={styles.faqChevron}
                        />
                      </summary>
                      <p className={styles.faqAnswer}>{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            </div>

            {/* ── Bottom Conversion Banner ── */}
            <section className={styles.bottomCta} aria-label="Start a design project">
              <div className={styles.ctaGlow} aria-hidden="true" />
              <div className={styles.ctaContent}>
                <div className={styles.ctaLeft}>
                  <span className={styles.ctaEyebrow}>{bottomCta.eyebrow}</span>
                  <h2 className={styles.ctaTitle}>{bottomCta.title}</h2>
                  <p className={styles.ctaBody}>{bottomCta.body}</p>
                </div>
                <div className={styles.ctaRight}>
                  <Link href="/contact" className={styles.primaryCtaBtn}>
                    <span>Start a Project</span>
                    <Icon icon={ArrowRight} size="sm" />
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
