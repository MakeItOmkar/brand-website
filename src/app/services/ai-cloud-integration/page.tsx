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
} from "@/content/ai-cloud-integration";

const metaDescription =
  "Dedicated neural pipelines, enterprise RAG, fine-tuned small language models, MLOps observability and PII-safe guardrails — engineered for deterministic production AI.";

export const metadata: Metadata = {
  title: "AI & Cloud Integration",
  description: metaDescription,
  alternates: { canonical: "/services/ai-cloud-integration" },
  openGraph: {
    title: "AI & Cloud Integration | MakeIT4u",
    description: metaDescription,
    type: "website",
  },
};

export default function AiCloudIntegrationPage() {
  return (
    <ServicePageShell activeSlug="ai-cloud-integration">
      <ServiceTopBar breadcrumbs={breadcrumbs} availability={availability} />

      <ServiceHero {...hero} />

      <ServiceMetrics metrics={metrics} ariaLabel="AI platform metrics" />

      <ServiceFlow>
        <ServiceOverview
          id="overview"
          number={overview.number}
          kicker={overview.kicker}
          title={overview.title}
          body={overview.body}
          mosaic={overview.mosaic}
        />

        <ServiceCapabilities
          meta={capabilitiesSection}
          capabilities={capabilities}
        />

        <ServiceTimeline
          id="process"
          meta={processSection}
          phases={processPhases}
        />

        <ServiceDeliverables
          meta={deliverablesSection}
          deliverables={deliverables}
        />

        <ServiceTooling meta={toolingSection} tooling={tooling} />

        <ServiceFaq meta={faqSection} faqs={faqs} />
      </ServiceFlow>

      <ServiceBottomCta
        {...bottomCta}
        note="No obligation. Response within 24 hours."
      />
    </ServicePageShell>
  );
}
