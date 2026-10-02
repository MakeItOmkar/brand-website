import {
  Activity,
  Box,
  Boxes,
  Cloud,
  FileCode2,
  GitBranch,
  GitMerge,
  KeyRound,
  LineChart,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** Breadcrumb chain rendered above the hero. */
export const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  {
    label: "DevOps & Infrastructure",
    href: "/services/devops-infrastructure",
  },
] as const;

/** Availability status pill content. */
export const availability = "Accepting new cloud engagements for Q4";

/** Hero copy + calls to action. */
export interface HeroAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export const hero = {
  eyebrow: "Cloud Infrastructure",
  title: "Cloud Operations & Infrastructure",
  lead: "Architecting resilient, auto-scaling multi-region topographies with zero-downtime Kubernetes deployments, edge acceleration, and immutable GitOps automation. We engineer fault-tolerant foundations designed to scale effortlessly without computational debt.",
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
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const metrics: readonly MetricCard[] = [
  {
    label: "Availability SLA",
    value: "99.99%",
    description: "Multi-zone self-healing topology.",
    icon: ShieldCheck,
    tone: "primary",
  },
  {
    label: "Downtime Deployments",
    value: "Zero",
    description: "Canary & Blue/Green rollouts.",
    icon: GitBranch,
    tone: "secondary",
  },
  {
    label: "Average Cost Reduction",
    value: "-40%",
    description: "FinOps telemetry & node packing.",
    icon: LineChart,
    tone: "accent",
  },
  {
    label: "Sub-Second Latency",
    value: "12ms",
    description: "Multi-region edge routing.",
    icon: Zap,
    tone: "neutral",
  },
];

/** Section 01 — overview narrative + inline topology visualization. */
export const overview = {
  number: "01",
  kicker: "Overview Narrative",
  title: "Immutable Infrastructure Engineered for Hyper-Resilience",
  body: [
    "Modern computing environments demand hyper-resilience without operational drag. MAKEIT4U engineers immutable, sovereign infrastructure platforms designed to bridge legacy compute layers with high-velocity distributed clouds.",
    "Every environment is declared as code, versioned in Git, and rolled out through progressive delivery pipelines — so provisioning, scaling, and recovery become deterministic operations instead of heroic interventions.",
  ],
  figure: {
    filename: "cloud-topology.tsx",
    badge: "IMMUTABLE",
  },
} as const;

/** Section 01 topology figure footer stats. */
export interface TopologyStat {
  label: string;
  values: readonly string[];
  tone: "default" | "accent";
}

export const topologyStats: readonly TopologyStat[] = [
  { label: "Cloud Provider", values: ["Multi-Cloud"], tone: "default" },
  { label: "Orchestration", values: ["Kubernetes"], tone: "default" },
  { label: "Deployment", values: ["99.99% Uptime", "Zero-Downtime"], tone: "accent" },
];

/** Section 02 — capability cards. */
export interface CapabilityCard {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const capabilitiesSection = {
  number: "02",
  kicker: "Core Capabilities",
  title: "A Complete Cloud Engineering Stack",
  lead: "From multi-cloud architecture and hardened Kubernetes to GitOps automation, FinOps discipline, and zero-trust security posture.",
} as const;

export const capabilities: readonly CapabilityCard[] = [
  {
    title: "Multi-Cloud & Hybrid Architecture",
    description:
      "Design sovereign architectures across AWS, Google Cloud, and Azure. Eliminate vendor lock-in with unified networking, hybrid DirectConnect backbones, and synchronized failover topologies.",
    icon: Cloud,
    tone: "primary",
  },
  {
    title: "Kubernetes & Orchestration",
    description:
      "Hardened EKS/GKE cluster topologies powered by Helm, Cilium eBPF networking, Istio service mesh, and automated horizontal pod autoscalers responding dynamically to traffic surges.",
    icon: Boxes,
    tone: "secondary",
  },
  {
    title: "Infrastructure as Code (IaC)",
    description:
      "100% reproducible environments governed by Terraform modules, Pulumi TypeScript, and GitOps workflows via ArgoCD. Version-controlled cloud footprints eliminate drift entirely.",
    icon: FileCode2,
    tone: "accent",
  },
  {
    title: "CI/CD Pipeline Automation",
    description:
      "Sub-5-minute build cycles with GitHub Actions and GitLab CI. Automated ephemeral pull-request environments, security SAST/DAST testing, and seamless progressive traffic shifting.",
    icon: Workflow,
    tone: "primary",
  },
  {
    title: "Cloud FinOps & Optimization",
    description:
      "Real-time resource right-sizing, automated spot instance arbitration, Savings Plans management, and egress caching optimizations that consistently slash cloud expenditure by 30-50%.",
    icon: LineChart,
    tone: "secondary",
  },
  {
    title: "Zero-Trust & Compliance",
    description:
      "Granular IAM least-privilege policies, mTLS encryption across internal networks, automated container CVE scanning, and compliance-ready architectures aligned with SOC2 and ISO 27001.",
    icon: ShieldCheck,
    tone: "accent",
  },
];

/** Section 03 — cloud infrastructure stack tiles. */
export interface ToolCard {
  name: string;
  category: string;
  icon: LucideIcon;
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const toolingSection = {
  number: "03",
  kicker: "Cloud Infrastructure Stack",
  title: "Engineered with Premier Cloud Tooling",
  lead: "An opinionated, battle-tested toolchain spanning source control, orchestration, delivery, and observability across every environment we run.",
} as const;

export const tooling: readonly ToolCard[] = [
  { name: "Git", category: "Source Control", icon: GitBranch, tone: "primary" },
  { name: "Docker", category: "Container Runtime", icon: Box, tone: "secondary" },
  { name: "Kubernetes", category: "Orchestration", icon: Boxes, tone: "accent" },
  { name: "Terraform", category: "Infrastructure as Code", icon: FileCode2, tone: "primary" },
  { name: "ArgoCD", category: "GitOps Delivery", icon: GitMerge, tone: "secondary" },
  { name: "Prometheus", category: "Observability", icon: Activity, tone: "accent" },
  { name: "Vault", category: "Secrets Management", icon: KeyRound, tone: "primary" },
  { name: "AWS · GCP", category: "Cloud Platforms", icon: Cloud, tone: "secondary" },
];

/** Section 04 — 4-phase migration process. */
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
  kicker: "4-Phase Migration Process",
  title: "The 4-Phase Cloud Migration Process",
  lead: "A rigorous, low-risk methodology that moves workloads to resilient cloud infrastructure without gambling on production uptime.",
} as const;

export const processPhases: readonly ProcessPhase[] = [
  {
    number: "01",
    timeframe: "Weeks 1–2",
    title: "Assess & Baseline",
    description:
      "Deep discovery of current compute, networking, and data topologies. We inventory dependencies, model cost and performance baselines, and map the migration risk surface before any change is made.",
    tags: ["Dependency Mapping", "Cost Baseline", "Risk Model"],
    tone: "primary",
  },
  {
    number: "02",
    timeframe: "Weeks 3–5",
    title: "Architect & Land Zones",
    description:
      "Design of the target multi-region landing zone — VPC topology, IAM boundaries, encryption strategy, and cluster layout — all expressed as versioned, reviewable infrastructure-as-code modules.",
    tags: ["Landing Zone", "IAM Design", "Network Topology"],
    tone: "secondary",
  },
  {
    number: "03",
    timeframe: "Weeks 6–9",
    title: "Migrate & Automate",
    description:
      "Reversible, validated workload migration executed in waves behind progressive traffic shifting. Pipelines, autoscaling, and self-healing policies are codified and activated as each service lands.",
    tags: ["Wave Migration", "GitOps Pipelines", "Progressive Rollout"],
    tone: "accent",
  },
  {
    number: "04",
    timeframe: "Weeks 10–12",
    title: "Optimize & Operate",
    description:
      "FinOps right-sizing, observability instrumentation, chaos and failover drills, and operational runbooks that hand your team a platform they can scale with confidence.",
    tags: ["FinOps", "Observability", "Runbooks"],
    tone: "neutral",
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
  title: "What You Take to Production",
  lead: "Every engagement concludes with comprehensive infrastructure handoffs, robust documentation, and unconditional ownership of the platform.",
} as const;

export const deliverables: readonly DeliverableCard[] = [
  {
    title: "Infrastructure as Code Repository",
    description:
      "Complete Terraform and Pulumi modules with full Git history and reproducible environment definitions.",
  },
  {
    title: "Architecture & Network Diagrams",
    description:
      "Annotated topology maps covering VPCs, subnets, IAM boundaries, and data flow across regions.",
  },
  {
    title: "CI/CD Pipeline Definitions",
    description:
      "Versioned build, test, and progressive deployment pipelines wired into your source control.",
  },
  {
    title: "Observability & Alerting Stack",
    description:
      "Dashboards, SLOs, and alert routing for metrics, logs, and traces across every service.",
  },
  {
    title: "Security & Compliance Runbooks",
    description:
      "Least-privilege policies, secret rotation procedures, and compliance evidence aligned to SOC2 / ISO 27001.",
  },
  {
    title: "Cost Optimization Playbook",
    description:
      "Documented right-sizing, spot arbitration, and savings-plan strategy with ongoing FinOps guardrails.",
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
    question: "Can you migrate our existing workloads without downtime?",
    answer:
      "Yes. We migrate in validated waves behind progressive traffic shifting, keeping the legacy environment live until the new platform passes parity and failover checks. Cutover is reversible and typically imperceptible to end users.",
  },
  {
    question: "Which cloud providers and stacks do you support?",
    answer:
      "We are provider-agnostic and routinely operate AWS, Google Cloud, and Azure. Our default stack is Kubernetes orchestrated with Terraform, ArgoCD, and an observability layer built on Prometheus and OpenTelemetry.",
  },
  {
    question: "How do you prevent runaway cloud costs?",
    answer:
      "FinOps is engineered in from day one: resource right-sizing, automated spot arbitration, savings-plan management, and egress caching are codified as guardrails, with continuous telemetry feeding a cost dashboard your team owns.",
  },
  {
    question: "Do we retain ownership of the infrastructure code?",
    answer:
      "Always. You receive the complete infrastructure-as-code repository plus full intellectual property rights on final handover — no vendor lock-in, and no hidden managed-platform dependency.",
  },
];

/** Bottom conversion CTA. */
export const bottomCta = {
  eyebrow: "Ready to scale?",
  title: "Scale with Confidence on Bulletproof Infrastructure",
  body: "Bring us your scaling constraints, migration deadlines, and reliability targets. We'll return a precise architecture blueprint and an execution plan you can depend on.",
  actions: [
    { label: "Book an Architecture Call", href: "/contact", variant: "primary" },
    { label: "View Our Work", href: "/work", variant: "secondary" },
  ] satisfies readonly HeroAction[],
} as const;
