import {
  Bot,
  Boxes,
  Container,
  Cpu,
  Database,
  Eye,
  Flame,
  LineChart,
  Search,
  ShieldCheck,
  Sparkles,
  Waypoints,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** Breadcrumb chain rendered above the hero. */
export const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  {
    label: "AI & Cloud Integration",
    href: "/services/ai-cloud-integration",
  },
] as const;

/** Availability status pill content. */
export const availability = "Accepting new AI engagements for Q4";

/** Hero copy + calls to action. */
export interface HeroAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export const hero = {
  eyebrow: "AI Solutions",
  title: "AI Solutions & Neural Systems",
  lead: "We engineer dedicated neural pipelines that turn probabilistic foundation models into predictable, deterministic runtime engines — bridging bleeding-edge research checkpoints and ironclad enterprise production software.",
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
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const metrics: readonly MetricCard[] = [
  {
    label: "Inference Latency",
    value: "<200ms",
    description: "Optimized token throughput.",
    tone: "primary",
  },
  {
    label: "Pipeline Uptime",
    value: "99.9%",
    description: "Fault-tolerant clustering.",
    tone: "primary",
  },
  {
    label: "Operational Velocity",
    value: "10x",
    description: "Autonomous orchestration.",
    tone: "primary",
  },
  {
    label: "Data Privacy",
    value: "Zero-Leak",
    description: "VPC & localized guardrails.",
    tone: "primary",
  },
];

/** Section 01 — executive overview narrative + twin highlight cards. */
export const overview = {
  number: "01",
  kicker: "Executive Overview",
  title: "Pioneering deterministic control over stochastic neural systems.",
  body: [
    "Standard API wrapper services fail at enterprise scale. MAKEIT4U engineers dedicated neural pipelines that turn probabilistic foundation models into predictable, deterministic runtime engines.",
    "We bridge the gap between bleeding-edge research checkpoints and ironclad enterprise production software — grounding every model in your private data, your security posture, and your operational SLOs.",
  ],
  mosaic: [
    {
      badge: "AGENT LOOPS",
      title: "Self-Healing Execution",
    },
    {
      badge: "VECTOR CONTEXT",
      title: "Isolated Vector Context",
    },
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
  kicker: "Core Capabilities",
  title: "Full-Spectrum Autonomous Stack",
  lead: "From custom multi-agent orchestration and enterprise RAG to fine-tuned small language models, MLOps observability, and PII-safe guardrails.",
} as const;

export const capabilities: readonly CapabilityCard[] = [
  {
    title: "Custom LLMs & Agents",
    description:
      "Autonomous multi-agent orchestration via LangGraph, cyclic states, stateful memory graphs, and tailored system prompts.",
    icon: Bot,
    tone: "primary",
    bulletItems: ["LangGraph", "Agents"],
  },
  {
    title: "Enterprise RAG Architectures",
    description:
      "Hybrid semantic search with Pinecone and Chroma, multi-vector re-ranking, and dynamic chunking over multi-gigabyte corpora.",
    icon: Search,
    tone: "secondary",
    bulletItems: ["Pinecone", "Chroma"],
  },
  {
    title: "Fine-Tuning & Local SLMs",
    description:
      "LoRA/QLoRA adaptation for Llama 3 & Mistral models, quantized execution on self-hosted infrastructure to cut cloud OPEX.",
    icon: Cpu,
    tone: "accent",
    bulletItems: ["LoRA", "Llama 3"],
  },
  {
    title: "Multimodal Vision Systems",
    description:
      "Sub-second image recognition, complex structural document extraction, OCR parsing, and visual anomaly identification.",
    icon: Eye,
    tone: "primary",
    bulletItems: ["Vision", "OCR"],
  },
  {
    title: "MLOps & Drift Monitoring",
    description:
      "Observability fabrics for production models with real-time semantic drift alarms, automated dataset re-balancing, and telemetry.",
    icon: LineChart,
    tone: "secondary",
    bulletItems: ["MLOps", "Drift"],
  },
  {
    title: "Security & PII Guardrails",
    description:
      "Layered token sanitation layers that scrub personally identifiable information before prompt transmission, preventing leaks.",
    icon: ShieldCheck,
    tone: "accent",
    bulletItems: ["PII", "Guardrails"],
  },
];

/** Section 03 — 4-phase implementation framework. */
export interface ProcessPhase {
  number: string;
  timeframe: string;
  title: string;
  description: string;
  tags: readonly string[];
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const processSection = {
  number: "03",
  kicker: "Implementation Architecture",
  title: "4-Phase Implementation Framework",
  lead: "A de-risked delivery methodology that moves from feasibility to fully monitored production models in a matter of weeks.",
} as const;

export const processPhases: readonly ProcessPhase[] = [
  {
    number: "01",
    timeframe: "Weeks 1–2",
    title: "Feasibility Audit & Data Readiness",
    description:
      "Deep evaluation of internal repositories, schema consistency checks, domain ontology parsing, and compute ROI calculation.",
    tags: ["Data Audit", "Ontology", "ROI"],
    tone: "primary",
  },
  {
    number: "02",
    timeframe: "Weeks 3–4",
    title: "Architecture Design & Prototype POC",
    description:
      "Prototyping targeted agent loops, establishing embedding benchmarks, and delivering testable sandbox evaluations within 14 days.",
    tags: ["Agent Loops", "Embeddings", "Sandbox"],
    tone: "secondary",
  },
  {
    number: "03",
    timeframe: "Weeks 5–8",
    title: "Production Integration & Hardening",
    description:
      "Injection of deterministic guardrails, low-latency streaming endpoints, microservices bridging, and SOC2/HIPAA compliance validation.",
    tags: ["Guardrails", "Streaming", "Compliance"],
    tone: "accent",
  },
  {
    number: "04",
    timeframe: "Weeks 9–12",
    title: "MLOps Deployment & Live Monitoring",
    description:
      "Containerized rollout across dedicated clusters, real-time observability telemetry, automated fallback rules, and cost-capping monitors.",
    tags: ["Containers", "Telemetry", "Fallbacks"],
    tone: "neutral",
  },
];

/** Section 04 — guaranteed solution deliverables. */
export interface DeliverableCard {
  title: string;
  description: string;
}

export const deliverablesSection = {
  number: "04",
  kicker: "Guaranteed Solution Deliverables",
  title: "What You Take to Production",
  lead: "Every engagement concludes with comprehensive model handoffs, robust documentation, and unconditional ownership of the pipeline.",
} as const;

export const deliverables: readonly DeliverableCard[] = [
  {
    title: "Autoscaled Inference Endpoints",
    description:
      "Containerized model serving stack with horizontally scaled, low-latency inference endpoints.",
  },
  {
    title: "Production RAG Retrieval Fabric",
    description:
      "Versioned embedding pipeline and retriever configuration wired to your private corpora.",
  },
  {
    title: "Observability & Drift Dashboards",
    description:
      "Live telemetry for latency, cost, and semantic drift with automated alerting thresholds.",
  },
  {
    title: "Security & Guardrail Policies",
    description:
      "PII sanitation rules, prompt-injection defenses, and compliance evidence for audit.",
  },
];

/** Section 05 — ecosystem & frameworks. */
export interface ToolCard {
  name: string;
  category: string;
  icon: LucideIcon;
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const toolingSection = {
  number: "05",
  kicker: "Tech Stack",
  title: "Ecosystem & Frameworks",
  lead: "An opinionated, production-hardened toolchain spanning model training, agent orchestration, retrieval, and containerized serving.",
} as const;

export const tooling: readonly ToolCard[] = [
  { name: "PyTorch", category: "Deep Learning Runtime", icon: Flame, tone: "primary" },
  { name: "LangChain", category: "Agent Orchestration", icon: Waypoints, tone: "secondary" },
  { name: "OpenAI", category: "Foundation Models", icon: Sparkles, tone: "accent" },
  { name: "Hugging Face", category: "Model Hub & Tuning", icon: Boxes, tone: "primary" },
  { name: "Pinecone", category: "Vector Database", icon: Database, tone: "secondary" },
  { name: "Kubernetes", category: "Model Serving Runtime", icon: Container, tone: "accent" },
];

/** Section 06 — technical FAQs. */
export interface FaqItem {
  question: string;
  answer: string;
}

export const faqSection = {
  number: "06",
  kicker: "Technical FAQs",
  title: "Technical Inquiries",
} as const;

export const faqs: readonly FaqItem[] = [
  {
    question: "How do you ensure model outputs are reliable enough for production?",
    answer:
      "We wrap probabilistic models in deterministic control layers: schema validation, iterative reflection loops, automatic retries, and grounded retrieval. Every response path is constrained so deviations are caught and recovered before they reach your users.",
  },
  {
    question: "Can our private data train or ground a model without leaving our cloud?",
    answer:
      "Yes. We deploy retrieval fabrics and fine-tuned models inside your own VPC or on self-hosted GPU clusters. Embeddings, vector stores, and inference all stay tenant-isolated, with PII sanitation applied before any prompt transmission.",
  },
  {
    question: "Do you build on closed models or open-source checkpoints?",
    answer:
      "Both, chosen per use case. We use frontier APIs where they win on capability, and quantized open-source models such as Llama 3 and Mistral when cost, latency, or data residency favor self-hosting.",
  },
  {
    question: "How do we measure ROI on an AI initiative?",
    answer:
      "Every engagement starts with a compute and value baseline. We track inference cost, latency, task accuracy, and human-handoff rates against that baseline, with automated dashboards so the return is measurable rather than assumed.",
  },
];

/** Bottom conversion CTA. */
export const bottomCta = {
  eyebrow: "Ready to build?",
  title: "Move AI from prototype to production",
  body: "Bring us the use case, the constraints, and the data. We'll return a precise architecture blueprint and a de-risked delivery timeline.",
  actions: [
    { label: "Book a Discovery Call", href: "/contact", variant: "primary" },
    { label: "View Our Work", href: "/work", variant: "secondary" },
  ] satisfies readonly HeroAction[],
} as const;
