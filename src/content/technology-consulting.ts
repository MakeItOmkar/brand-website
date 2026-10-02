import {
  Blocks,
  Braces,
  Building2,
  ClipboardCheck,
  Cloud,
  Compass,
  Eye,
  Gauge,
  Layers,
  Scale,
  Search,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** Breadcrumb chain rendered above the hero. */
export const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  {
    label: "Technology Consulting",
    href: "/services/technology-consulting",
  },
] as const;

/** Availability status pill content. */
export const availability = "Accepting new advisory engagements for Q4";

/** Hero copy + calls to action. */
export interface HeroAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export const hero = {
  eyebrow: "Technology Consulting",
  title: "Technology Consulting & Architecture Advisory",
  lead: "We operate as your organization's architectural sounding board — evaluating vendors without bias, dismantling legacy gridlock, and injecting seasoned technical clarity exactly where uncertainty breeds delay.",
  actions: [
    { label: "Start a Project", href: "/contact", variant: "primary" },
    {
      label: "Explore Capabilities",
      href: "#capabilities",
      variant: "secondary",
    },
  ] satisfies readonly HeroAction[],
} as const;

/** Key metrics ribbon. */
export interface MetricCard {
  label: string;
  value: string;
  description: string;
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const metrics: readonly MetricCard[] = [
  {
    label: "Deep Engineering Expertise",
    value: "15+",
    description: "Ex-FAANG & tier-one tech directors.",
    tone: "primary",
  },
  {
    label: "Stacks Architected",
    value: "50+",
    description: "From seed to high-throughput scale.",
    tone: "secondary",
  },
  {
    label: "Vendor Neutrality",
    value: "100%",
    description: "Zero reseller affiliations or bias.",
    tone: "primary",
  },
  {
    label: "Tech Debt Strategy",
    value: "Zero",
    description: "Strict maintainability thresholds.",
    tone: "secondary",
  },
];

/** Section 01 — overview narrative + inline architecture teaser diagram. */
export const overview = {
  number: "01",
  kicker: "Overview",
  title: "Architectural Foresight Prevents Expensive Refactors",
  body: [
    "The difference between hyper-scalable software and insurmountable technical gridlock lies in choices made at the design table. MAKEIT4U operates as your organization's trusted architectural sounding board and execution partner, dismantling complexity through rigorous systems thinking.",
    "Whether your challenge is bridging an antiquated monolithic infrastructure to modern microservices, evaluating third-party vendors with zero commercial bias, or preparing your codebase for a multi-million-dollar acquisition, we inject seasoned technical clarity where uncertainty breeds delays.",
  ],
} as const;

/** Section 01 architecture teaser diagram copy. */
export const architectureTeaser = {
  caption: "Reference target-state architecture",
  badge: "C4 MODEL",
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
  title: "Specialized Advisory Domains",
  lead: "Six focused domains where senior technical judgement directly reduces risk, cost, and time-to-decision.",
} as const;

export const capabilities: readonly CapabilityCard[] = [
  {
    title: "Fractional CTO & Technical Leadership",
    description:
      "Strategic executive leadership without full-time overhead. We guide executive steering committees, mentor engineering leads, structure interview scorecards, and implement high-efficiency sprint cadences.",
    icon: Users,
    tone: "primary",
    bulletItems: ["Steering committee facilitation", "Engineering lead mentorship"],
  },
  {
    title: "Architecture & Tech Stack Audits",
    description:
      "Holistic diagnostics of your current codebase, database topology, caching layers, and CI/CD pipelines to isolate performance bottlenecks and single points of catastrophic failure.",
    icon: Search,
    tone: "secondary",
    bulletItems: ["Database topology review", "CI/CD pipeline inspection"],
  },
  {
    title: "Legacy System Modernization",
    description:
      "Systematic decomposition without risky \"big-bang\" rewrites. We orchestrate Strangler-Fig architectures, establish anti-corruption layers, and migrate legacy logic to modern reactive microservices.",
    icon: Layers,
    tone: "primary",
    bulletItems: ["Strangler-Fig orchestration", "Anti-corruption layers"],
  },
  {
    title: "Technical Due Diligence",
    description:
      "Definitive technical audits for Private Equity and Venture Capital firms during acquisitions. We examine software provenance, verify open-source license compliance, and assess core engineering debt.",
    icon: ClipboardCheck,
    tone: "secondary",
    bulletItems: ["Software provenance review", "Open-source license compliance"],
  },
  {
    title: "Vendor & Platform Selection",
    description:
      "Independent scoring matrices for SaaS platforms, cloud providers, and headless architectures. Avoid expensive vendor lock-in with unbiased evaluations grounded in your unique compliance requirements.",
    icon: Scale,
    tone: "primary",
    bulletItems: ["Independent scoring matrices", "Compliance-grounded evaluation"],
  },
  {
    title: "Scalability & Resilience Engineering",
    description:
      "Preparation for 100x traffic events. We design circuit breakers, multi-region failover automation, asynchronous stream processing, and disaster recovery strategies that safeguard uptime.",
    icon: Gauge,
    tone: "secondary",
    bulletItems: ["Multi-region failover automation", "Disaster recovery strategy"],
  },
];

/** Section 03 — strategy & architectural stack. */
export interface ToolCard {
  name: string;
  category: string;
  icon: LucideIcon;
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const toolingSection = {
  number: "03",
  kicker: "Architectural Stack",
  title: "Battle-Tested Architectural Paradigms",
  lead: "Patterns and platforms we have validated across real production engagements — chosen for fit, never for reseller margin.",
} as const;

export const tooling: readonly ToolCard[] = [
  { name: "Event-Driven", category: "Apache Kafka, RabbitMQ, AWS EventBridge", icon: Blocks, tone: "primary" },
  { name: "API Protocols", category: "GraphQL Federation, gRPC, OpenAPI 3.1", icon: Braces, tone: "secondary" },
  { name: "Infrastructure as Code", category: "Terraform, Pulumi, Kubernetes, Docker", icon: Cloud, tone: "primary" },
  { name: "Domain Modeling", category: "Domain-Driven Design (DDD), Event Storming", icon: Compass, tone: "secondary" },
  { name: "Cloud Native", category: "AWS ECS/EKS, Google Cloud Run, Cloudflare Workers", icon: Building2, tone: "primary" },
  { name: "Observability", category: "Datadog, OpenTelemetry, Prometheus & Grafana", icon: Eye, tone: "secondary" },
];

/** Section 04 — 4-phase consulting engagement. */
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
  kicker: "4-Phase Consulting Engagement",
  title: "The 4-Phase Advisory Lifecycle",
  lead: "A structured engagement model that moves from discovery to ongoing oversight with clear artifacts at every phase.",
} as const;

export const processPhases: readonly ProcessPhase[] = [
  {
    number: "01",
    timeframe: "Weeks 1–2",
    title: "Technical Landscape Discovery & Stakeholder Audits",
    description:
      "Comprehensive interviews with executive leadership, product managers, and engineering squads. We inspect repository structures, current CI/CD pipelines, production error rates, and security configurations.",
    tags: ["Stakeholder interviews", "Repository inspection"],
    tone: "primary",
  },
  {
    number: "02",
    timeframe: "Weeks 3–4",
    title: "Architecture Gap Analysis & Risk Matrix",
    description:
      "Quantifying architectural bottlenecks through empirical profiling. Production of a formal Risk Severity Matrix highlighting immediate vulnerabilities, systemic bottlenecks, and financial over-spend.",
    tags: ["Risk Severity Matrix"],
    tone: "secondary",
  },
  {
    number: "03",
    timeframe: "Weeks 5–6",
    title: "Strategic Roadmap & Target Architecture Blueprint",
    description:
      "Delivery of high-precision target architecture diagrams (C4 model), implementation sequencing charts, technology migration schedules, and engineering resource allocation plans.",
    tags: ["C4 model diagrams", "Migration schedule"],
    tone: "primary",
  },
  {
    number: "04",
    timeframe: "Ongoing",
    title: "Implementation Oversight & Advisory Retainer",
    description:
      "Bi-weekly Architecture Review Boards (ARB), PR audits on critical infrastructure repositories, fractional CTO steering with C-level peers, and proactive risk mitigation during system launch phases.",
    tags: ["Architecture Review Boards", "PR audits"],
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
  title: "Tangible Artifacts You Retain Forever",
  lead: "Every engagement concludes with concrete documents your teams can act on long after the advisory work wraps.",
} as const;

export const deliverables: readonly DeliverableCard[] = [
  {
    title: "Risk Severity Matrix",
    description: "Ranked vulnerabilities, bottlenecks, and financial over-spend.",
  },
  {
    title: "Target Architecture Blueprint",
    description: "C4-model diagrams and sequencing charts for your build teams.",
  },
  {
    title: "Migration & Resourcing Plan",
    description: "Technology migration schedules and engineering allocation plans.",
  },
  {
    title: "Vendor Scoring Matrix",
    description: "Unbiased, compliance-grounded platform evaluation criteria.",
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
  title: "Frequently Addressed Inquiries",
} as const;

export const faqs: readonly FaqItem[] = [
  {
    question: "Do you resell or take commission from the vendors you recommend?",
    answer:
      "Never. We hold zero reseller affiliations or partner quotas. Every scoring matrix is weighted against your compliance, scale, and budget constraints — the recommendation is the same one we would make if we had no commercial relationship with any vendor at all.",
  },
  {
    question: "How long does a typical advisory engagement run?",
    answer:
      "A focused audit or due-diligence review usually completes in two to four weeks. Ongoing fractional CTO or advisory retainers run monthly, with bi-weekly Architecture Review Boards and continuous access to your principal solutions architect.",
  },
  {
    question: "Can you assess a codebase for an acquisition on a tight deal timeline?",
    answer:
      "Yes. Our technical due-diligence engagements are built for deal velocity: we examine software provenance, verify open-source license compliance, quantify engineering debt, and deliver a definitive report your investment committee can act on — typically within two weeks of data-room access.",
  },
  {
    question: "Will you write code, or only advise?",
    answer:
      "Both, as the engagement requires. Advisory work produces blueprints and matrices; when you want execution, we can lead implementation oversight, audit pull requests on critical repositories, or embed directly to de-risk the first phases of the roadmap.",
  },
];

/** Bottom conversion CTA. */
export const bottomCta = {
  eyebrow: "Ready to de-risk your roadmap?",
  title: "Make the Right Architectural Decisions Before They Get Expensive",
  body: "Bring us the constraints, the vendors, and the doubts. We will return a prioritized architectural plan — and the evidence behind every recommendation.",
  actions: [
    { label: "Book a Discovery Call", href: "/contact", variant: "primary" },
    { label: "View Our Work", href: "/work", variant: "secondary" },
  ] satisfies readonly HeroAction[],
} as const;
