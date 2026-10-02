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
  metrics,
  overview,
  processPhases,
  processSection,
  tooling,
  toolingSection,
  topologyStats,
} from "@/content/devops-infrastructure";

import { CloudTopologyFigure } from "./cloud-topology-figure";

const metaDescription =
  "Resilient, auto-scaling multi-region cloud infrastructure — zero-downtime Kubernetes deployments, edge acceleration, GitOps automation, FinOps discipline and zero-trust security.";

export const metadata: Metadata = {
  title: "DevOps & Infrastructure",
  description: metaDescription,
  alternates: { canonical: "/services/devops-infrastructure" },
  openGraph: {
    title: "DevOps & Infrastructure | MakeIT4u",
    description: metaDescription,
    type: "website",
  },
};

export default function DevopsInfrastructurePage() {
  return (
    <ServicePageShell activeSlug="devops-infrastructure">
      <ServiceTopBar breadcrumbs={breadcrumbs} availability={availability} />

      <ServiceHero {...hero} />

      <ServiceMetrics metrics={metrics} ariaLabel="Cloud reliability metrics" />

      <ServiceFlow>
        <ServiceOverview
          id="overview"
          number={overview.number}
          kicker={overview.kicker}
          title={overview.title}
          body={overview.body}
          figure={
            <CloudTopologyFigure
              filename={overview.figure.filename}
              badge={overview.figure.badge}
              stats={topologyStats}
            />
          }
        />

        <ServiceCapabilities
          meta={capabilitiesSection}
          capabilities={capabilities}
        />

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
