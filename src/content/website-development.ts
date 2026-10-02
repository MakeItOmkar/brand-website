import {
  Activity,
  Atom,
  Box,
  Boxes,
  Braces,
  Code2,
  Database,
  FileCode2,
  FileText,
  Gauge,
  Headset,
  Layers,
  LineChart,
  Network,
  Palette,
  Server,
  Settings2,
  Share2,
  ShoppingCart,
  Wind,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * Services index used by the services-detail sidebar and (later) other
 * service sub-pages. Only `website-development` is built today; every other
 * entry intentionally points at the services overview until its page ships,
 * so navigation never dead-ends. Swap `href` to `/services/<slug>` as each
 * sub-page is developed.
 */
export interface ServiceIndexLink {
  slug: string;
  label: string;
  href: string;
  /** Whether a dedicated sub-page exists yet. */
  available: boolean;
}

export const serviceIndex: readonly ServiceIndexLink[] = [
  {
    slug: "website-development",
    label: "Website Development",
    href: "/services/website-development",
    available: true,
  },
  {
    slug: "design-branding",
    label: "UI/UX Design",
    href: "/services/design-branding",
    available: true,
  },
  {
    slug: "mobile-app-development",
    label: "Mobile App Development",
    href: "/services/mobile-app-development",
    available: true,
  },
  {
    slug: "custom-software-engineering",
    label: "Custom Software Engineering",
    href: "/services/custom-software-engineering",
    available: true,
  },
  {
    slug: "ai-cloud-integration",
    label: "AI & Cloud Integration",
    href: "/services/ai-cloud-integration",
    available: true,
  },
  {
    slug: "technology-consulting",
    label: "Technology Consulting",
    href: "/services/technology-consulting",
    available: true,
  },
  {
    slug: "devops-infrastructure",
    label: "DevOps & Infrastructure",
    href: "/services/devops-infrastructure",
    available: true,
  },
  {
    slug: "qa-security-testing",
    label: "QA & Security Testing",
    href: "/services/qa-security-testing",
    available: true,
  },
];

/** Breadcrumb chain rendered above the hero. */
export const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Website Development", href: "/services/website-development" },
] as const;

/** Availability status pill content. */
export const availability = "Accepting new projects for Q4";

/** Hero copy + calls to action. */
export interface HeroAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export const hero = {
  eyebrow: "Website Development",
  title: "Website Development & Digital Flagships",
  lead: "We build lightning-fast, ultra-scalable web applications, immersive 3D/WebGL experiences, and enterprise headless platforms engineered for maximum conversion velocity with absolute zero computational bloat.",
  actions: [
    { label: "Start a Project", href: "/contact", variant: "primary" },
    {
      label: "Explore Capabilities",
      href: "#capabilities",
      variant: "secondary",
    },
  ] satisfies readonly HeroAction[],
} as const;

/** Key metrics stat bar. */
export interface MetricCard {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
  tone: "primary" | "secondary";
}

export const metrics: readonly MetricCard[] = [
  {
    label: "First Paint",
    value: "0.8s",
    description:
      "Sub-second First Contentful Paint and TTFB via distributed edge compute.",
    icon: Activity,
    tone: "primary",
  },
  {
    label: "Lighthouse",
    value: "99",
    description:
      "Perfect Core Web Vitals and full-score Lighthouse on desktop & mobile.",
    icon: Gauge,
    tone: "secondary",
  },
  {
    label: "Edge Regions",
    value: "Multi-Region",
    description:
      "Multi-region edge-rendered SSR distributed over global Tier-1 CDN fabrics.",
    icon: Network,
    tone: "primary",
  },
  {
    label: "Client Bloat",
    value: "Zero",
    description:
      "Bespoke headless code with zero client runtime payload bloat.",
    icon: Box,
    tone: "secondary",
  },
];

/** Sticky table-of-contents entries (anchor targets on this page). */
export interface TocEntry {
  id: string;
  label: string;
}

export const toc: readonly TocEntry[] = [
  { id: "philosophy", label: "Architectural Philosophy" },
  { id: "capabilities", label: "Core Capabilities" },
  { id: "tooling", label: "Modern Tooling Matrix" },
  { id: "lifecycle", label: "4-Phase Lifecycle" },
  { id: "deliverables", label: "Tangible Deliverables" },
  { id: "faq", label: "Technical FAQ" },
];

/** Section 01 — architectural philosophy narrative. */
export const philosophy = {
  number: "01",
  kicker: "Architectural Philosophy",
  title: "Performance as an Aesthetic: Beyond Generic CMS Templates",
  body: [
    "Conventional web development sacrifices customer conversion on the altar of monolithic convenience. Slow plugins, bloated JavaScript bundles, and unoptimized server threads drag down conversion metrics.",
    "At MAKEIT4U, we engineer websites as low-latency reactive systems using decoupled headless architecture, atomic design tokens, and modern edge-streaming networks.",
  ],
  figure: {
    filename: "system-topology.tsx",
    badge: "TYPE-SAFE",
    caption:
      "Live request path from client hydration to edge-rendered response.",
  },
} as const;

/** Section 01 diagram nodes + footer stats. */
export interface TopologyStat {
  label: string;
  values: readonly string[];
  tone: "default" | "accent";
}

export const topologyStats: readonly TopologyStat[] = [
  { label: "Framework", values: ["Next.js 15", "React 19"], tone: "default" },
  { label: "Payload Size", values: ["< 90 KB"], tone: "default" },
  { label: "Performance", values: ["100 / 100", "0.0 CLS"], tone: "accent" },
];

/** Section 01 sidebar hotline card. */
export const hotline = {
  eyebrow: "Direct Hotline",
  title: "Speak with a Principal Web Architect",
  body: "Skip account handlers. Discuss technical constraints, latency budgets, and headless migration directly.",
  cta: { label: "Book a technical sync", href: "/contact" },
  icon: Headset,
} as const;

/** Section 02 — capability cards. */
export interface CapabilityCard {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: "primary" | "secondary";
}

export const capabilitiesSection = {
  number: "02",
  kicker: "Core Capabilities",
  title: "Comprehensive Web Engineering Stack",
  lead: "From bespoke consumer web applications to interactive WebGL showcases and mission-critical multi-currency headless e-commerce.",
} as const;

export const capabilities: readonly CapabilityCard[] = [
  {
    title: "Custom Web Applications & SPAs",
    description:
      "Full-stack Next.js 15 and React 19 apps built with strict TypeScript safety, modern micro-frontends, server actions, and predictive data fetching.",
    icon: Code2,
    tone: "primary",
  },
  {
    title: "Headless E-Commerce Platforms",
    description:
      "Shopify Plus Storefront API and Medusa.js architectures with sub-second checkout paths, custom ERP sync, and dynamic international tax handling.",
    icon: ShoppingCart,
    tone: "secondary",
  },
  {
    title: "3D, WebGL & Immersive Canvas",
    description:
      "Bespoke Three.js and GLSL shader experiences delivering flawless 60 FPS interactions across mobile devices without triggering thermal throttling.",
    icon: Boxes,
    tone: "primary",
  },
  {
    title: "Performance Engineering & CWV",
    description:
      "Deep architectural refactoring, script deduplication, and resource priority tuning guaranteeing sub-1s LCP and absolute zero cumulative layout shift.",
    icon: Gauge,
    tone: "secondary",
  },
  {
    title: "Headless CMS & Content Hubs",
    description:
      "Sanity, Storyblok, and Strapi deployments with real-time editorial previews, structured content modeling, and strict role-based governance.",
    icon: Database,
    tone: "primary",
  },
  {
    title: "Enterprise API & Systems Sync",
    description:
      "Federated GraphQL schemas, resilient event-driven webhooks, Auth0 enterprise SSO, and real-time bidirectional synchronization with Salesforce and SAP.",
    icon: Network,
    tone: "secondary",
  },
];

/** Section 03 — tooling matrix. */
export interface ToolCard {
  name: string;
  category: string;
  icon: LucideIcon;
  tone: "primary" | "secondary";
}

export const toolingSection = {
  number: "03",
  kicker: "Modern Tooling Matrix",
  title: "Engineered with Premier Technologies",
  lead: "We adhere to an opinionated, future-proof stack tested across global deployments. No dated paradigms, no fragile third-party dependencies.",
} as const;

export const tooling: readonly ToolCard[] = [
  { name: "Next.js 15", category: "Framework", icon: Layers, tone: "primary" },
  { name: "React 19", category: "UI Library", icon: Atom, tone: "secondary" },
  { name: "TypeScript", category: "Language", icon: Braces, tone: "primary" },
  { name: "Tailwind CSS", category: "Styling", icon: Wind, tone: "secondary" },
  { name: "Node.js", category: "Runtime", icon: Server, tone: "primary" },
  { name: "Three.js", category: "Graphics", icon: Boxes, tone: "secondary" },
  { name: "GraphQL", category: "Data Layer", icon: Share2, tone: "primary" },
];

/** Section 04 — 4-phase lifecycle timeline. */
export interface LifecyclePhase {
  number: string;
  timeframe: string;
  title: string;
  description: string;
  /** Final phase is rendered with the secondary (periwinkle) accent. */
  accent?: boolean;
}

export const lifecycleSection = {
  number: "04",
  kicker: "4-Phase Lifecycle",
  title: "The 4-Phase Web Engineering Lifecycle",
  lead: "Our delivery methodology is structured for rigorous engineering clarity, continuous integration, and transparent velocity milestones.",
} as const;

export const lifecycle: readonly LifecyclePhase[] = [
  {
    number: "01",
    timeframe: "Weeks 1–2",
    title: "Architectural Discovery & Blueprint",
    description:
      "We audit legacy systems, establish TypeScript data contracts, model database entities, and diagram component hierarchies before touching production code.",
  },
  {
    number: "02",
    timeframe: "Weeks 3–6",
    title: "Core Infrastructure & Headless Backing",
    description:
      "Provisioning edge worker networks, configuring headless CMS schemas, implementing security policies, and writing unit-tested business logic APIs.",
  },
  {
    number: "03",
    timeframe: "Weeks 7–10",
    title: "High-Fidelity UI & Motion Engineering",
    description:
      "Direct translation of design system tokens into reactive Tailwind components, micro-animations, custom WebGL canvas shaders, and cross-browser fluidity passes.",
  },
  {
    number: "04",
    timeframe: "Weeks 11–12",
    title: "Hardening, Penetration Testing & Edge Cutover",
    description:
      "Executing 100-point Lighthouse verification, automated load stress simulation, OWASP Top 10 security scanning, zero-downtime DNS cutover, and real-time observability telemetry activation.",
    accent: true,
  },
];

/** Section 05 — deliverables. */
export interface DeliverableCard {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const deliverablesSection = {
  number: "05",
  kicker: "Tangible Deliverables",
  title: "Tangible Deliverables",
  lead: "Every engagement concludes with comprehensive asset handoffs, robust documentation, and unconditional code ownership.",
} as const;

export const deliverables: readonly DeliverableCard[] = [
  {
    title: "Source Code & IP Ownership",
    description:
      "Complete Git repository handover with full intellectual property transfer to your organization, no vendor lock-in.",
    icon: FileCode2,
  },
  {
    title: "Architecture Documentation",
    description:
      "System diagrams, data contracts, and deployment runbooks written so internal teams can extend the platform confidently.",
    icon: FileText,
  },
  {
    title: "Design Token Library",
    description:
      "Production-ready Tailwind token architecture and a documented component library mirroring the live interface.",
    icon: Palette,
  },
  {
    title: "CMS Editorial Playbooks",
    description:
      "Structured content schemas and editor training material enabling autonomous publishing without engineering support.",
    icon: Workflow,
  },
  {
    title: "Performance Audit Report",
    description:
      "Lighthouse, WebPageTest, and Core Web Vitals evidence packages with remediation history and regression budgets.",
    icon: LineChart,
  },
  {
    title: "CI/CD & Infrastructure Config",
    description:
      "Reproducible infrastructure-as-code pipelines with environment parity guarantees and zero-downtime release gates.",
    icon: Settings2,
  },
];

/** Section 06 — technical FAQ. */
export interface FaqItem {
  question: string;
  answer: string;
}

export const faqSection = {
  number: "06",
  kicker: "Technical FAQ",
  title: "Frequently Asked Questions",
} as const;

export const faqs: readonly FaqItem[] = [
  {
    question: "Can you take over an existing codebase without a full rewrite?",
    answer:
      "Yes. We start with an architectural audit, isolate the highest-leverage surfaces, and refactor incrementally behind feature flags. A rewrite is only recommended when the legacy foundation actively blocks performance or security requirements.",
  },
  {
    question: "How do you migrate us off WordPress or a monolithic CMS?",
    answer:
      "We model your existing content into a structured headless schema, run a reversible content migration with validation, and keep the legacy site serving traffic until the new edge deployment passes our parity checklist — then cut DNS over with zero downtime.",
  },
  {
    question:
      "Do you design custom interfaces or work within our design system?",
    answer:
      "Both. We can originate a full design language, or implement your existing tokens with strict fidelity. Either way the interface ships as a governed component library rather than one-off screens.",
  },
  {
    question: "What happens when traffic spikes beyond our projected capacity?",
    answer:
      "The architecture is edge-first: static and pre-rendered routes are served from the CDN, and dynamic paths scale on serverless runtimes. We load-test against projected peaks and wire real-time observability so autoscaling stays predictable.",
  },
];

/** Bottom conversion CTA. */
export const bottomCta = {
  eyebrow: "Ready to ship?",
  title: "Let’s Architect Your Next Digital Flagship",
  body: "Bring us the constraints, the deadlines, and the ambition. We will return a precise technical blueprint and a delivery timeline you can depend on.",
  actions: [
    { label: "Book a Discovery Call", href: "/contact", variant: "primary" },
    { label: "View Our Work", href: "/work", variant: "secondary" },
  ] satisfies readonly HeroAction[],
} as const;
