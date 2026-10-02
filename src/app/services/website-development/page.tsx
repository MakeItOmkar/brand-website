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
  lifecycle,
  lifecycleSection,
  metrics,
  philosophy,
  tooling,
  toolingSection,
  topologyStats,
} from "@/content/website-development";

import { TopologyFigure } from "./topology-figure";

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

const lifecyclePhases = lifecycle.map((phase) => ({
  ...phase,
  tone: phase.accent ? ("secondary" as const) : ("primary" as const),
}));

export default function WebsiteDevelopmentPage() {
  return (
    <ServicePageShell activeSlug="website-development">
      <ServiceTopBar breadcrumbs={breadcrumbs} availability={availability} />

      <ServiceHero {...hero} />

      <ServiceMetrics metrics={metrics} />

      <ServiceFlow>
        <ServiceOverview
          id="philosophy"
          number={philosophy.number}
          kicker={philosophy.kicker}
          title={philosophy.title}
          body={philosophy.body}
          figure={
            <TopologyFigure
              filename={philosophy.figure.filename}
              badge={philosophy.figure.badge}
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
          id="lifecycle"
          meta={lifecycleSection}
          phases={lifecyclePhases}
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
