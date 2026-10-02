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
} from "@/content/design-branding";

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

export default function DesignBrandingPage() {
  return (
    <ServicePageShell activeSlug="design-branding">
      <ServiceTopBar breadcrumbs={breadcrumbs} availability={availability} />

      <ServiceHero {...hero} />

      <ServiceMetrics
        metrics={metrics}
        ariaLabel="Key performance indicators"
      />

      <ServiceFlow>
        <ServiceOverview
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

        <ServiceTooling meta={toolingSection} tooling={tooling} />

        <ServiceTimeline meta={processSection} phases={processPhases} />

        <ServiceDeliverables
          meta={deliverablesSection}
          deliverables={deliverables}
        />

        <ServiceFaq meta={faqSection} faqs={faqs} />
      </ServiceFlow>

      <ServiceBottomCta {...bottomCta} />
    </ServicePageShell>
  );
}
