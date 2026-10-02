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
  architectureTeaser,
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
} from "@/content/technology-consulting";

import { ArchitectureTeaserFigure } from "./architecture-figure";

const metaDescription =
  "Senior architecture advisory — fractional CTO leadership, architecture and tech-stack audits, legacy modernization, technical due diligence, unbiased vendor selection, and scalability engineering.";

export const metadata: Metadata = {
  title: "Technology Consulting",
  description: metaDescription,
  alternates: { canonical: "/services/technology-consulting" },
  openGraph: {
    title: "Technology Consulting | MakeIT4u",
    description: metaDescription,
    type: "website",
  },
};

export default function TechnologyConsultingPage() {
  return (
    <ServicePageShell activeSlug="technology-consulting">
      <ServiceTopBar breadcrumbs={breadcrumbs} availability={availability} />

      <ServiceHero {...hero} />

      <ServiceMetrics metrics={metrics} ariaLabel="Consulting metrics" />

      <ServiceFlow>
        <ServiceOverview
          id="overview"
          number={overview.number}
          kicker={overview.kicker}
          title={overview.title}
          body={overview.body}
          figure={<ArchitectureTeaserFigure content={architectureTeaser} />}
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
