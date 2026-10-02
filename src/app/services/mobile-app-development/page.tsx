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
  releasePipeline,
  tooling,
  toolingSection,
} from "@/content/mobile-app-development";

import { ReleasePipelineFigure } from "./release-pipeline";

const metaDescription =
  "Full-cycle mobile app development — native iOS and Android, React Native cross-platform, offline-first sync, realtime push backends, performance engineering, and automated store releases.";

export const metadata: Metadata = {
  title: "Mobile App Development",
  description: metaDescription,
  alternates: { canonical: "/services/mobile-app-development" },
  openGraph: {
    title: "Mobile App Development | MakeIT4u",
    description: metaDescription,
    type: "website",
  },
};

export default function MobileAppDevelopmentPage() {
  return (
    <ServicePageShell activeSlug="mobile-app-development">
      <ServiceTopBar breadcrumbs={breadcrumbs} availability={availability} />

      <ServiceHero {...hero} />

      <ServiceMetrics metrics={metrics} ariaLabel="Mobile development metrics" />

      <ServiceFlow>
        <ServiceOverview
          id="overview"
          number={overview.number}
          kicker={overview.kicker}
          title={overview.title}
          body={overview.body}
          figure={<ReleasePipelineFigure content={releasePipeline} />}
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
