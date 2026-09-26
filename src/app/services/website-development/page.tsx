import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, List, Zap } from "lucide-react";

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
  hotline,
  lifecycle,
  lifecycleSection,
  metrics,
  philosophy,
  toc,
  tooling,
  toolingSection,
  topologyStats,
} from "@/content/website-development";
import { cn } from "@/lib/cn";

import styles from "./page.module.css";

const metaDescription =
  "Headless, edge-rendered web development — custom applications, WebGL experiences, e-commerce and enterprise API platforms engineered for performance.";

export const metadata: Metadata = {
  title: "Website Development",
  description: metaDescription,
  alternates: { canonical: "/services/website-development" },
  openGraph: {
    title: "Website Development | MakeIT4u",
    description: metaDescription,
    type: "website",
  },
};

/** Section kicker: accent number followed by an uppercase label. */
function SectionKicker({ number, label }: { number: string; label: string }) {
  return (
    <p className={styles.sectionKicker}>
      <span className={styles.sectionNumber}>{number} //</span>
      <span className={styles.sectionKickerLabel}>{label}</span>
    </p>
  );
}

/** Inline request-topology diagram for Section 01. */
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

export default function WebsiteDevelopmentPage() {
  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <ServiceIndexSidebar activeSlug="website-development" />

        <div className={styles.main}>
          <div className={styles.container}>
            {/* ── Breadcrumbs + availability ── */}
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
                        <span
                          aria-current="page"
                          className={styles.crumbActive}
                        >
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

            {/* ── Hero ── */}
            <section className={styles.hero}>
              <div className={styles.heroGlow} aria-hidden="true" />
              <span className={styles.heroEyebrow}>
                <Icon icon={Zap} size="sm" />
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

            {/* ── Key metrics ── */}
            <section className={styles.metricsSection} aria-label="Key metrics">
              <div className={styles.metricsGrid}>
                {metrics.map((metric) => {
                  const MetricIcon = metric.icon;
                  return (
                    <div key={metric.label} className={styles.metricCard}>
                      <div className={styles.metricHead}>
                        <span className={styles.metricLabel}>
                          {metric.label}
                        </span>
                        <Icon
                          icon={MetricIcon}
                          size="sm"
                          className={
                            metric.tone === "primary"
                              ? styles.metricIconPrimary
                              : styles.metricIconSecondary
                          }
                        />
                      </div>
                      <p className={styles.metricValue}>{metric.value}</p>
                      <p className={styles.metricDesc}>{metric.description}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* ── Body: sticky TOC + content flow ── */}
            <div className={styles.contentGrid}>
              <div className={styles.flow}>
                {/* ── 01 Architecture ── */}
                <section id="philosophy" className={styles.sectionBlock}>
                  <SectionKicker
                    number={philosophy.number}
                    label={philosophy.kicker}
                  />
                  <h2 className={styles.sectionTitle}>{philosophy.title}</h2>
                  {philosophy.body.map((paragraph) => (
                    <p key={paragraph} className={styles.sectionBody}>
                      {paragraph}
                    </p>
                  ))}

                  <figure className={styles.topology}>
                    <div className={styles.topologyBar}>
                      <span className={styles.topologyDots} aria-hidden="true">
                        <span className={styles.dotError} />
                        <span className={styles.dotInfo} />
                        <span className={styles.dotPrimary} />
                      </span>
                      <span className={styles.topologyFile}>
                        {philosophy.figure.filename}
                      </span>
                      <span className={styles.topologyBadge}>
                        {philosophy.figure.badge}
                      </span>
                    </div>

                    <div className={styles.topologyCanvas}>
                      <TopologyDiagram />
                    </div>

                    <figcaption className={styles.topologyStats}>
                      {topologyStats.map((stat) => (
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
                </section>

                {/* ── 02 Capabilities ── */}
                <section id="capabilities" className={styles.sectionBlock}>
                  <SectionKicker
                    number={capabilitiesSection.number}
                    label={capabilitiesSection.kicker}
                  />
                  <h2 className={styles.sectionTitle}>
                    {capabilitiesSection.title}
                  </h2>
                  <p className={styles.sectionLead}>
                    {capabilitiesSection.lead}
                  </p>

                  <div className={styles.capGrid}>
                    {capabilities.map((card) => {
                      const CardIcon = card.icon;
                      return (
                        <article key={card.title} className={styles.capCard}>
                          <span
                            className={
                              card.tone === "primary"
                                ? styles.cardIconPrimary
                                : styles.cardIconSecondary
                            }
                          >
                            <Icon icon={CardIcon} size="md" />
                          </span>
                          <h3 className={styles.cardTitle}>{card.title}</h3>
                          <p className={styles.cardDesc}>{card.description}</p>
                        </article>
                      );
                    })}
                  </div>
                </section>

                {/* ── 03 Tooling ── */}
                <section id="tooling" className={styles.sectionBlock}>
                  <SectionKicker
                    number={toolingSection.number}
                    label={toolingSection.kicker}
                  />
                  <h2 className={styles.sectionTitle}>
                    {toolingSection.title}
                  </h2>
                  <p className={styles.sectionLead}>{toolingSection.lead}</p>

                  <div className={styles.toolGrid}>
                    {tooling.map((tool) => {
                      const ToolIcon = tool.icon;
                      return (
                        <div key={tool.name} className={styles.toolCard}>
                          <Icon
                            icon={ToolIcon}
                            size="lg"
                            className={
                              tool.tone === "primary"
                                ? styles.toolIconPrimary
                                : styles.toolIconSecondary
                            }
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

                {/* ── 04 Lifecycle ── */}
                <section id="lifecycle" className={styles.sectionBlock}>
                  <SectionKicker
                    number={lifecycleSection.number}
                    label={lifecycleSection.kicker}
                  />
                  <h2 className={styles.sectionTitle}>
                    {lifecycleSection.title}
                  </h2>
                  <p className={styles.sectionLead}>{lifecycleSection.lead}</p>

                  <ol className={styles.timeline}>
                    <span className={styles.timelineLine} aria-hidden="true" />
                    {lifecycle.map((phase) => (
                      <li key={phase.number} className={styles.phase}>
                        <span
                          className={cn(
                            styles.phaseNode,
                            phase.accent && styles.phaseNodeAccent,
                          )}
                          aria-hidden="true"
                        />
                        <article className={styles.phaseCard}>
                          <div className={styles.phaseHead}>
                            <span
                              className={cn(
                                styles.phaseNum,
                                phase.accent && styles.phaseNumAccent,
                              )}
                            >
                              {phase.number}
                            </span>
                            <span className={styles.phaseTime}>
                              {phase.timeframe}
                            </span>
                          </div>
                          <h3 className={styles.phaseTitle}>{phase.title}</h3>
                          <p className={styles.phaseDesc}>
                            {phase.description}
                          </p>
                        </article>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* ── 05 Deliverables ── */}
                <section id="deliverables" className={styles.sectionBlock}>
                  <SectionKicker
                    number={deliverablesSection.number}
                    label={deliverablesSection.kicker}
                  />
                  <h2 className={styles.sectionTitle}>
                    {deliverablesSection.title}
                  </h2>
                  <p className={styles.sectionLead}>
                    {deliverablesSection.lead}
                  </p>

                  <div className={styles.deliverGrid}>
                    {deliverables.map((item) => {
                      const ItemIcon = item.icon;
                      return (
                        <div key={item.title} className={styles.deliverCard}>
                          <Icon
                            icon={ItemIcon}
                            size="md"
                            className={styles.deliverIcon}
                          />
                          <div className={styles.deliverCopy}>
                            <h3 className={styles.deliverTitle}>
                              {item.title}
                            </h3>
                            <p className={styles.deliverDesc}>
                              {item.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* ── 06 FAQ ── */}
                <section id="faq" className={styles.sectionBlock}>
                  <SectionKicker
                    number={faqSection.number}
                    label={faqSection.kicker}
                  />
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
            </div>

            {/* ── Bottom CTA ── */}
            <section className={styles.bottomCta} aria-label="Start a project">
              <div className={styles.ctaCard}>
                <div className={styles.ctaGlow} aria-hidden="true" />
                <span className={styles.ctaEyebrow}>
                  <span className={styles.ctaDot} aria-hidden="true" />
                  {bottomCta.eyebrow}
                </span>
                <h2 className={styles.ctaTitle}>{bottomCta.title}</h2>
                <p className={styles.ctaBody}>{bottomCta.body}</p>
                <div className={styles.ctaActions}>
                  {bottomCta.actions.map((action) => (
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
                <p className={styles.ctaNote}>
                  <Icon icon={Check} size="sm" />
                  No obligation. Response within 24 hours.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
