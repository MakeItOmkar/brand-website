import {
  Boxes,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  Network,
  Puzzle,
  Server,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** Breadcrumb chain rendered above the hero. */
export const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  {
    label: "Custom Software Engineering",
    href: "/services/custom-software-engineering",
  },
] as const;

/** Availability status pill content. */
export const availability = "Accepting new build partners for Q4";

/** Hero copy + calls to action. */
export interface HeroAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export const hero = {
  eyebrow: "Custom Software Engineering",
  title: "Custom Software & Bespoke Platforms",
  lead: "We design and build tailor-made software — internal platforms, customer-facing products, and the integration fabric between them — with typed contracts, test coverage, and observability baked in from commit one.",
  actions: [
    { label: "Start a Project", href: "/contact", variant: "primary" },
    {
      label: "Explore Capabilities",
      href: "#capabilities",
      variant: "secondary",
    },
  ] satisfies readonly HeroAction[],
} as const;

/** Key metrics bar. */
export interface MetricCard {
  label: string;
  value: string;
  description: string;
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const metrics: readonly MetricCard[] = [
  {
    label: "On-Time Delivery",
    value: "96%",
    description: "Milestones hit within the sprint plan.",
    tone: "primary",
  },
  {
    label: "Automated Coverage",
    value: "85%+",
    description: "Unit and integration tests on core paths.",
    tone: "secondary",
  },
  {
    label: "Deploys Per Week",
    value: "40+",
    description: "Trunk-based, gated release pipeline.",
    tone: "primary",
  },
  {
    label: "Production Uptime",
    value: "99.95%",
    description: "SLO-backed across managed platforms.",
    tone: "secondary",
  },
];

/** Section 01 — overview narrative + delivery-pipeline figure. */
export const overview = {
  number: "01",
  kicker: "Overview",
  title: "Software Shaped Around Your Business, Not the Other Way Around",
  body: [
    "Off-the-shelf tools force your operations into someone else's assumptions. MAKEIT4U starts from your domain — the real workflows, the edge cases, the compliance rules — and models the software around them, so the system removes friction instead of relocating it.",
    "Every build ships as a governed codebase: typed API contracts, automated test gates, infrastructure as code, and documentation your future team can extend without archaeology. No black boxes, no lock-in, no surprise rewrites.",
  ],
} as const;

/** Section 01 delivery pipeline figure copy. */
export const deliveryPipeline = {
  filename: "delivery-pipeline.tsx",
  badge: "GATED",
  title: "Contract-First Delivery Pipeline",
  stats: [
    { label: "Build → Prod", value: "14m" },
    { label: "Test Gate", value: "85%+" },
    { label: "Rollback", value: "One-Click" },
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
  title: "Bespoke Engineering, End to End",
  lead: "From domain modelling to hardened deployment — the full stack of skills required to own a custom build responsibly.",
} as const;

export const capabilities: readonly CapabilityCard[] = [
  {
    title: "Domain-Driven Product Architecture",
    description:
      "Bounded contexts, aggregate modelling, and event-storming sessions that turn tangled business rules into a software model your domain experts actually recognize.",
    icon: Puzzle,
    tone: "primary",
    bulletItems: ["Event storming", "Bounded contexts"],
  },
  {
    title: "Web Platforms & Internal Tools",
    description:
      "High-density dashboards, admin consoles, and workflow applications built with strict TypeScript, server components, and design systems that scale with your team.",
    icon: Code2,
    tone: "secondary",
    bulletItems: ["Strict TypeScript", "Design systems"],
  },
  {
    title: "APIs & Integration Fabric",
    description:
      "Versioned REST and GraphQL APIs, webhook orchestration, and resilient event pipelines that connect your core system to ERPs, CRMs, and third-party services.",
    icon: Network,
    tone: "primary",
    bulletItems: ["REST & GraphQL", "Webhook orchestration"],
  },
  {
    title: "Data Layer & Persistence",
    description:
      "Relational modelling, read replicas, caching strategy, and migration tooling designed for correctness first — with zero-downtime schema changes from day one.",
    icon: Database,
    tone: "secondary",
    bulletItems: ["Zero-downtime migrations", "Caching strategy"],
  },
  {
    title: "Cloud Deployment & IaC",
    description:
      "Containerized workloads provisioned with Terraform, environment parity from preview to production, and autoscaling policies tuned to real traffic shapes.",
    icon: Cloud,
    tone: "primary",
    bulletItems: ["Terraform", "Environment parity"],
  },
  {
    title: "Hardening, Security & Observability",
    description:
      "Threat modelling, dependency and secrets scanning, audit logging, and OpenTelemetry traces wired before launch — so incidents are explained, not investigated.",
    icon: ShieldCheck,
    tone: "secondary",
    bulletItems: ["Secrets scanning", "OpenTelemetry traces"],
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
  title: "A Pragmatic, Battle-Tested Stack",
  lead: "We choose boring, well-supported technology on purpose — novelty belongs in your product, not in your foundation.",
} as const;

export const tooling: readonly ToolCard[] = [
  { name: "TypeScript", category: "Language · End-to-End Types", icon: Braces, tone: "primary" },
  { name: "Next.js / Node.js", category: "Application Runtime", icon: Server, tone: "secondary" },
  { name: "PostgreSQL", category: "Primary Datastore", icon: Database, tone: "primary" },
  { name: "Kubernetes", category: "Container Orchestration", icon: Boxes, tone: "secondary" },
  { name: "Terraform", category: "Infrastructure as Code", icon: Layers, tone: "primary" },
  { name: "OpenTelemetry", category: "Traces, Metrics, Logs", icon: Cpu, tone: "secondary" },
];

/** Section 04 — 4-phase engineering lifecycle. */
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
  title: "The 4-Phase Build Lifecycle",
  lead: "A delivery rhythm built around working software — every phase ends with something you can run, review, and decide on.",
} as const;

export const processPhases: readonly ProcessPhase[] = [
  {
    number: "01",
    timeframe: "Weeks 1–2",
    title: "Domain Discovery & Technical Charter",
    description:
      "We map workflows with the people who run them, model the domain, and write a technical charter: scope boundaries, architecture decisions, quality bars, and the definition of done.",
    tags: ["Domain model", "Architecture decisions"],
    tone: "primary",
  },
  {
    number: "02",
    timeframe: "Weeks 3–6",
    title: "Core Build & Continuous Integration",
    description:
      "Vertical slices delivered behind feature flags, with typed contracts, automated tests, and preview environments on every pull request so progress is demoable weekly.",
    tags: ["Feature flags", "Preview environments"],
    tone: "secondary",
  },
  {
    number: "03",
    timeframe: "Weeks 7–10",
    title: "Integration, Hardening & Load Proof",
    description:
      "Third-party integrations, security review, and load testing against production-shaped traffic — we tune indexes, caches, and autoscaling before real users feel the edges.",
    tags: ["Load testing", "Security review"],
    tone: "primary",
  },
  {
    number: "04",
    timeframe: "Launch +",
    title: "Zero-Downtime Launch & Handover",
    description:
      "Phased cutover with rollback rehearsed, dashboards and alert thresholds live, and a complete handover: runbooks, architecture docs, and pairing sessions with your team.",
    tags: ["Rehearsed rollback", "Team handover"],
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
  title: "What You Own When We're Done",
  lead: "Complete ownership of a system your team can operate — no proprietary runtime, no hidden dependencies.",
} as const;

export const deliverables: readonly DeliverableCard[] = [
  {
    title: "Full Source & IP Ownership",
    description: "Repositories, infrastructure code, and IP transferred to you.",
  },
  {
    title: "Typed API Contract Suite",
    description: "Versioned OpenAPI/GraphQL schemas with generated clients.",
  },
  {
    title: "Test & CI Gate Configuration",
    description: "Unit, integration, and E2E gates blocking regressions in CI.",
  },
  {
    title: "Infrastructure as Code",
    description: "Terraform modules with environment parity and drift detection.",
  },
  {
    title: "Observability Dashboards",
    description: "Traces, metrics, and alert thresholds from launch day onward.",
  },
  {
    title: "Architecture & Operations Docs",
    description: "Decision records, runbooks, and onboarding guides for your team.",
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
    question: "How is custom software different from configuring existing tools?",
    answer:
      "Configuration wins when your process fits the tool. Custom wins when your process is the advantage — the edge case, the faster path, the compliance rule competitors can't replicate. We scope deliberately so you only build where building pays back.",
  },
  {
    question: "How do you estimate cost and timeline for something new?",
    answer:
      "We de-risk the unknown first: a short discovery produces a domain model, an architecture decision record, and a sliced backlog. Each slice carries a confidence band, so you get a range backed by evidence rather than a single number backed by hope.",
  },
  {
    question: "Can you extend or rescue a codebase another vendor started?",
    answer:
      "Yes. We begin with a health audit — tests, CI, architecture, dependency risk — stabilize the pipeline, then resume delivery in vertical slices. You keep what's sound and get a clear-eyed plan for what isn't.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You choose: full handover with documentation and pairing sessions, a support retainer with SLO-backed response, or an embedded squad that keeps shipping features. The codebase is built so any of those paths work.",
  },
];

/** Bottom conversion CTA. */
export const bottomCta = {
  eyebrow: "Ready to build?",
  title: "Turn Your Hardest Workflow Into Your Best Software",
  body: "Show us the process that generic tools keep getting wrong. We will return an architecture, a sliced plan, and a first release you can put in front of users.",
  actions: [
    { label: "Book a Discovery Call", href: "/contact", variant: "primary" },
    { label: "View Our Work", href: "/work", variant: "secondary" },
  ] satisfies readonly HeroAction[],
} as const;
