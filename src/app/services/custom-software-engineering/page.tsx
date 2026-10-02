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
  deliveryPipeline,
  faqs,
  faqSection,
  hero,
  metrics,
  overview,
  processPhases,
  processSection,
  tooling,
  toolingSection,
} from "@/content/custom-software-engineering";

import { DeliveryPipelineFigure } from "./delivery-pipeline";

const metaDescription =
  "Bespoke software engineering — domain-driven architecture, web platforms and internal tools, APIs and integration fabric, data layers, cloud IaC, and hardened observable production systems.";

export const metadata: Metadata = {
  title: "Custom Software Engineering",
  description: metaDescription,
  alternates: { canonical: "/services/custom-software-engineering" },
  openGraph: {
    title: "Custom Software Engineering | MakeIT4u",
    description: metaDescription,
    type: "website",
  },
};

export default function CustomSoftwareEngineeringPage() {
  return (
    <ServicePageShell activeSlug="custom-software-engineering">
      <ServiceTopBar breadcrumbs={breadcrumbs} availability={availability} />

      <ServiceHero {...hero} />

      <ServiceMetrics
        metrics={metrics}
        ariaLabel="Custom software engineering metrics"
      />

      <ServiceFlow>
        <ServiceOverview
          id="overview"
          number={overview.number}
          kicker={overview.kicker}
          title={overview.title}
          body={overview.body}
          figure={<DeliveryPipelineFigure content={deliveryPipeline} />}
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
