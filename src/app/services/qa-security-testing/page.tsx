import type { Metadata } from "next";

import {
  ServiceBottomCta,
  ServiceCapabilities,
  ServiceDeliverables,
  ServiceFaq,
  ServiceFlow,
  ServiceHero,
  ServiceMetrics,
  ServiceOverview,
  ServicePageShell,
  ServiceTimeline,
  ServiceTooling,
  ServiceTopBar,
} from "@/components/sections";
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
  labSection,
  metrics,
  overview,
  processPhases,
  processSection,
  telemetry,
  tooling,
  toolingSection,
} from "@/content/qa-security-testing";

import { QaLabSection, QaTelemetryFigure } from "./qa-figures";

const metaDescription =
  "Automated quality engineering — E2E testing, load and performance stress, cross-device validation, API contracts, OWASP security scans and WCAG 2.1 accessibility assurance.";

export const metadata: Metadata = {
  title: "QA & Security Testing",
  description: metaDescription,
  alternates: { canonical: "/services/qa-security-testing" },
  openGraph: {
    title: "QA & Security Testing | MakeIT4u",
    description: metaDescription,
    type: "website",
  },
};

export default function QaSecurityTestingPage() {
  return (
    <ServicePageShell activeSlug="qa-security-testing">
      <ServiceTopBar breadcrumbs={breadcrumbs} availability={availability} />

      <ServiceHero {...hero} />

      <ServiceMetrics metrics={metrics} ariaLabel="Quality engineering metrics" />

      <ServiceFlow>
        <ServiceOverview
          id="overview"
          number={overview.number}
          kicker={overview.kicker}
          title={overview.title}
          body={overview.body}
          figure={<QaTelemetryFigure content={telemetry} />}
        />

        <ServiceCapabilities
          meta={capabilitiesSection}
          capabilities={capabilities}
        />

        <QaLabSection content={labSection} />

        <ServiceTooling meta={toolingSection} tooling={tooling} />

        <ServiceTimeline
          id="process"
          meta={processSection}
          phases={processPhases}
        />

        <ServiceDeliverables
          meta={deliverablesSection}
          deliverables={deliverables}
        />

        <ServiceFaq meta={faqSection} faqs={faqs} />
      </ServiceFlow>

      <ServiceBottomCta
        {...bottomCta}
        note="No obligation. Response within 24 hours."
      />
    </ServicePageShell>
  );
}
