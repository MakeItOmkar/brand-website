import {
  AppWindow,
  Bell,
  Cloud,
  Code2,
  Database,
  Gauge,
  Layers,
  RefreshCw,
  Rocket,
  Smartphone,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** Breadcrumb chain rendered above the hero. */
export const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  {
    label: "Mobile App Development",
    href: "/services/mobile-app-development",
  },
] as const;

/** Availability status pill content. */
export const availability = "Accepting new mobile builds for Q4";

/** Hero copy + calls to action. */
export interface HeroAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export const hero = {
  eyebrow: "Mobile App Development",
  title: "Mobile App Development & Native Experiences",
  lead: "We ship cross-platform and native mobile applications engineered for offline resilience, buttery 60 FPS interactions, and store-ready reliability — from first prototype to release trains that never stall.",
  actions: [
    { label: "Start a Project", href: "/contact", variant: "primary" },
    {
      label: "Explore Capabilities",
      href: "#capabilities",
      variant: "secondary",
    },
  ] satisfies readonly HeroAction[],
} as const;

/** Key metrics strip. */
export interface MetricCard {
  label: string;
  value: string;
  description: string;
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const metrics: readonly MetricCard[] = [
  {
    label: "Crash-Free Rate",
    value: "99.9%",
    description: "Sessions without a fatal error.",
    tone: "primary",
  },
  {
    label: "App Store Rating",
    value: "4.8",
    description: "Average across launched client apps.",
    tone: "secondary",
  },
  {
    label: "Offline Sync",
    value: "Zero",
    description: "Data loss on flaky connections.",
    tone: "primary",
  },
  {
    label: "Release Cadence",
    value: "Weekly",
    description: "Automated store submission trains.",
    tone: "secondary",
  },
];

/** Section 01 — overview narrative + release-pipeline figure. */
export const overview = {
  number: "01",
  kicker: "Overview",
  title: "Mobile Products Built for the Real World, Not the Demo",
  body: [
    "Most mobile projects fail in the gaps — the tunnel, the crowded train, the three-year-old phone, the store review queue. MAKEIT4U engineers for those gaps first: conflict-free offline sync, optimistic UI updates, and cold-start budgets enforced from the first commit.",
    "Whether you need a single codebase across iOS and Android or fully native modules for camera, BLE, and background work, we pair pragmatic platform choices with rigorous release automation so your team ships confidently every week.",
  ],
} as const;

/** Section 01 release pipeline figure copy. */
export const releasePipeline = {
  filename: "release-train.tsx",
  badge: "CI/CD",
  title: "Mobile Release Train",
  stats: [
    { label: "Build → Store", value: "18m" },
    { label: "Crash-Free", value: "99.9%" },
    { label: "Rollout", value: "Phased" },
  ],
} as const;

/** Section 02 — capability cards. */
export interface CapabilityCard {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: "primary" | "secondary" | "accent" | "neutral";
  bulletItems: readonly string[];
}

export const capabilitiesSection = {
  number: "02",
  kicker: "Capabilities Grid",
  title: "Full-Cycle Mobile Engineering",
  lead: "Native and cross-platform expertise covering product design, device APIs, offline data, and store operations.",
} as const;

export const capabilities: readonly CapabilityCard[] = [
  {
    title: "Native iOS & Android",
    description:
      "Swift and Kotlin applications that feel at home on each platform — SwiftUI and Compose interfaces, platform conventions, and deep integrations with HealthKit, Core ML, and Android intents.",
    icon: Smartphone,
    tone: "primary",
    bulletItems: ["SwiftUI", "Jetpack Compose"],
  },
  {
    title: "Cross-Platform with React Native",
    description:
      "A single TypeScript codebase shipping to both stores, with native modules for camera, BLE, and background tasks — plus over-the-air updates for non-native changes.",
    icon: Layers,
    tone: "secondary",
    bulletItems: ["React Native", "Expo EAS"],
  },
  {
    title: "Offline-First Data & Sync",
    description:
      "Conflict-free replicated data types, background sync queues, and delta compression so field teams keep working with zero connectivity and lose nothing when they reconnect.",
    icon: RefreshCw,
    tone: "primary",
    bulletItems: ["CRDT sync", "Delta sync"],
  },
  {
    title: "Realtime Backends & Push",
    description:
      "Firebase, Supabase, and bespoke Node or Go backends with device-aware push notification routing, deep links, and silent data prefetching that respects battery budgets.",
    icon: Bell,
    tone: "secondary",
    bulletItems: ["Firebase", "Push routing"],
  },
  {
    title: "Performance & Battery Engineering",
    description:
      "Frame profiling to guarantee 60 FPS scroll, cold-start under two seconds, and measurable battery ceilings — traced with Instruments and Perfetto on every release candidate.",
    icon: Gauge,
    tone: "primary",
    bulletItems: ["60 FPS profiling", "Cold-start budgets"],
  },
  {
    title: "Store Launch & Growth Ops",
    description:
      "App Store and Play Console submissions, phased rollouts, A/B store listings, review-guideline navigation, and release-note automation your users actually read.",
    icon: Rocket,
    tone: "secondary",
    bulletItems: ["Phased rollout", "Store A/B tests"],
  },
];

/** Section 03 — tooling stack. */
export interface ToolCard {
  name: string;
  category: string;
  icon: LucideIcon;
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const toolingSection = {
  number: "03",
  kicker: "Tooling Stack",
  title: "Mobile Toolchain We Trust",
  lead: "Opinionated, battle-tested tooling for building, shipping, and observing mobile apps at production scale.",
} as const;

export const tooling: readonly ToolCard[] = [
  { name: "React Native", category: "Cross-Platform Framework", icon: Layers, tone: "primary" },
  { name: "Swift / SwiftUI", category: "Native iOS", icon: Code2, tone: "secondary" },
  { name: "Kotlin / Compose", category: "Native Android", icon: AppWindow, tone: "primary" },
  { name: "Firebase", category: "Backend & Crashlytics", icon: Cloud, tone: "secondary" },
  { name: "Supabase", category: "Postgres & Auth", icon: Database, tone: "primary" },
  { name: "GitHub Actions", category: "Release Automation", icon: Workflow, tone: "secondary" },
];

/** Section 04 — 4-phase delivery lifecycle. */
export interface ProcessPhase {
  number: string;
  timeframe: string;
  title: string;
  description: string;
  tags: readonly string[];
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const processSection = {
  number: "04",
  kicker: "4-Phase Lifecycle",
  title: "The 4-Phase Mobile Delivery Lifecycle",
  lead: "From discovery to store shelf in structured phases — with a testable build in your hands from week two onward.",
} as const;

export const processPhases: readonly ProcessPhase[] = [
  {
    number: "01",
    timeframe: "Weeks 1–2",
    title: "Discovery, UX Flows & Technical Spikes",
    description:
      "We map user journeys, define offline and sync requirements, and run technical spikes on risky device APIs — camera, BLE, background location — before committing to architecture.",
    tags: ["Journey mapping", "Device API spikes"],
    tone: "primary",
  },
  {
    number: "02",
    timeframe: "Weeks 3–5",
    title: "Design System & Interactive Prototype",
    description:
      "Platform-aware design tokens, motion specs, and a clickable prototype validated with real users on real devices — so the build phase starts with answers, not assumptions.",
    tags: ["Design tokens", "Device testing"],
    tone: "secondary",
  },
  {
    number: "03",
    timeframe: "Weeks 6–11",
    title: "Implementation, Sync Engine & QA",
    description:
      "Feature development against a typed API contract, offline sync engine integration, and automated device-farm testing (Detox, Maestro) across OS versions and screen sizes.",
    tags: ["Device-farm QA", "Typed contracts"],
    tone: "primary",
  },
  {
    number: "04",
    timeframe: "Weeks 12+",
    title: "Store Launch & Continuous Releases",
    description:
      "Store assets, privacy manifests, phased rollout gates, crash and ANR monitoring, and an automated release train that turns launch day into just another deploy.",
    tags: ["Phased rollout", "Crash monitoring"],
    tone: "secondary",
  },
];

/** Section 05 — deliverables. */
export interface DeliverableCard {
  title: string;
  description: string;
}

export const deliverablesSection = {
  number: "05",
  kicker: "Deliverables Checklist",
  title: "What Ships With Every Build",
  lead: "Every engagement concludes with full source ownership, automated pipelines, and documentation your team can run with.",
} as const;

export const deliverables: readonly DeliverableCard[] = [
  {
    title: "Source Code & Store Accounts",
    description: "Full IP transfer with ownership of both store listings.",
  },
  {
    title: "CI/CD Release Pipeline",
    description: "Automated builds, signing, and phased store submissions.",
  },
  {
    title: "Design System & Component Library",
    description: "Platform-aware tokens and reusable UI components.",
  },
  {
    title: "Offline Sync Specification",
    description: "Conflict-resolution rules and data-flow diagrams.",
  },
  {
    title: "Crash & Performance Monitoring",
    description: "Crashlytics or Sentry wired with alert thresholds.",
  },
  {
    title: "Handover Documentation",
    description: "Architecture guide, runbooks, and release checklists.",
  },
];

/** Section 06 — FAQs. */
export interface FaqItem {
  question: string;
  answer: string;
}

export const faqSection = {
  number: "06",
  kicker: "FAQ Accordion",
  title: "Frequently Asked Questions",
} as const;

export const faqs: readonly FaqItem[] = [
  {
    question: "Native or cross-platform — how do you decide?",
    answer:
      "We default to React Native for content-driven and line-of-business apps where one codebase wins outright. We choose native when you depend on platform-specific depth — background audio, BLE throughput, camera pipelines, or heavy on-device ML. The decision is made in discovery with evidence, not fashion.",
  },
  {
    question: "How do you handle offline data without losing user work?",
    answer:
      "Every write lands in a local queue before it touches the network. Sync uses conflict-free merge rules with delta compression, so reconnecting devices reconcile deterministically — no silent overwrites, no duplicate records, and a full audit trail of merges.",
  },
  {
    question: "Can you take over an existing app or half-finished build?",
    answer:
      "Yes. We start with a codebase and store audit — crash rates, build health, review feedback, and architecture — then stabilize what exists before adding features. You keep your store ratings and user base while we retire the risk.",
  },
  {
    question: "What happens after the app launches?",
    answer:
      "You get an automated release train, crash and ANR monitoring with alert thresholds, and a phased-rollout playbook. We can stay on a retainer for iterative feature work, or hand the pipeline to your team fully documented.",
  },
];

/** Bottom conversion CTA. */
export const bottomCta = {
  eyebrow: "Ready to ship?",
  title: "Take Your App From Idea to Store Shelf",
  body: "Bring the concept or the tangled legacy codebase. We will return a release plan, a testable build, and a pipeline that keeps shipping after launch.",
  actions: [
    { label: "Book a Discovery Call", href: "/contact", variant: "primary" },
    { label: "View Our Work", href: "/work", variant: "secondary" },
  ] satisfies readonly HeroAction[],
} as const;
