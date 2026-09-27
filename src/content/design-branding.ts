import {
  ArrowUpRight,
  BookOpen,
  Box,
  Boxes,
  Check,
  CheckCircle2,
  Database,
  FileCheck2,
  FileCode2,
  FileText,
  Frame,
  Headset,
  Layers,
  Layout,
  LineChart,
  Package,
  Palette,
  Play,
  Sliders,
  Smartphone,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** Breadcrumb chain rendered above the hero. */
export const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Design & Branding", href: "/services/design-branding" },
] as const;

/** Availability status pill content. */
export const availability = "Accepting new design sprints for Q4";

/** Hero copy + calls to action. */
export interface HeroAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export const hero = {
  eyebrow: "Design & Branding",
  title: "Design & Branding",
  lead: "In an era inundated with prefabricated digital templates and recycled aesthetic motifs, true market leadership demands unmistakable visual distinction. Our studio merges rigorous design engineering with synthetic neo-noir aesthetics to produce brand systems that command immediate authority.",
  actions: [
    { label: "Start a Project", href: "/contact", variant: "primary" },
    {
      label: "Explore Capabilities",
      href: "#capabilities",
      variant: "secondary",
    },
  ] satisfies readonly HeroAction[],
} as const;

/** Key performance indicators / metrics bar. */
export interface MetricCard {
  label: string;
  value: string;
  description: string;
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const metrics: readonly MetricCard[] = [
  {
    label: "Custom Lettering & Vectors",
    value: "100%",
    description: "Precision-crafted bespoke vectors, mathematical logomarks, and geometric typography.",
    tone: "primary",
  },
  {
    label: "Avg. Conversion Uplift",
    value: "4x",
    description: "Measured lift in conversion rate and stakeholder retention across refreshed product experiences.",
    tone: "secondary",
  },
  {
    label: "Rapid Design Sprints",
    value: "14-Day",
    description: "Agile concept-to-prototype sprints with zero bureaucratic overhead or momentum loss.",
    tone: "primary",
  },
  {
    label: "Production-Ready Handover",
    value: "100%",
    description: "Direct tokenized code parity, Figma auto-layout libraries, and developer-friendly token schemas.",
    tone: "neutral",
  },
];

/** In-page Table of Contents entries. */
export interface TocEntry {
  id: string;
  label: string;
}

export const toc: readonly TocEntry[] = [
  { id: "overview", label: "Overview" },
  { id: "capabilities", label: "Capabilities" },
  { id: "tooling", label: "Tooling & Stack" },
  { id: "process", label: "Brand Engine Process" },
  { id: "deliverables", label: "Deliverables" },
  { id: "faq", label: "FAQ" },
];

/** Section 01 — Overview narrative + visual mosaic. */
export const overview = {
  number: "01",
  kicker: "Overview",
  title: "Crafted for Distinction in High-Noise Markets",
  columns: [
    "In an era inundated with prefabricated digital templates and recycled aesthetic motifs, true market leadership demands unmistakable visual distinction. Our studio merges rigorous design engineering with synthetic neo-noir aesthetics to produce brand systems that command immediate authority.",
    "We don't merely draw logos; we codify foundational visual systems. From mathematical type hierarchies to dynamic spatial geometry and tokenized color palettes, our work is engineered for seamless parity between marketing surfaces and core software applications.",
  ],
  mosaic: [
    {
      badge: "NEO-NOIR AESTHETICS",
      title: "Atmospheric Visual Identity",
      description: "High-contrast geometric depth, moody lighting, and tactile glass textures.",
    },
    {
      badge: "DESIGN TOKENS",
      title: "Mathematical Systems",
      description: "Tokenized spacing, typography ratios, and CSS color variables.",
    },
  ],
} as const;

/** Section 01 fast direct consult hotline card. */
export const consultWidget = {
  title: "Direct Brand Consult",
  description: "Speak immediately with our Principal Design Director.",
  ctaLabel: "Book a consult",
  href: "/contact",
} as const;

/** Section 02 — Capability cards. */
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
  title: "Comprehensive Design Suite",
  lead: "Full-spectrum digital design and brand architecture tailored for ambitious tech enterprises, high-growth startups, and visionary founders.",
} as const;

export const capabilities: readonly CapabilityCard[] = [
  {
    title: "Brand Identity Systems",
    description:
      "Precision-engineered logos, responsive monograms, distinct logotypes, and expansive brand manual guidelines.",
    icon: Palette,
    tone: "primary",
    bulletItems: [
      "Logomarks & Monograms",
      "Typography & Color Tokens",
      "Brand Style Guides",
    ],
  },
  {
    title: "UI/UX Interface Design",
    description:
      "User journey architectures, intuitive ergonomic wireframes, and interactive high-fidelity software simulations.",
    icon: Layout,
    tone: "secondary",
    bulletItems: [
      "Web & Mobile App Interfaces",
      "Wireframing & Prototyping",
      "User Journey Mapping",
    ],
  },
  {
    title: "Design Systems & Tokens",
    description:
      "Scalable component libraries structured to integrate natively with CSS variables, Tailwind tokens, and engineering pipelines.",
    icon: Layers,
    tone: "accent",
    bulletItems: [
      "Atomic Component Libraries",
      "Cross-Platform Token Schemas",
      "Figma to Code Parity",
    ],
  },
  {
    title: "Motion & Micro-Interactions",
    description:
      "Tactile physics, fluid micro-interactions, CSS/Lottie choreographies, and state-transition animations.",
    icon: Sparkles,
    tone: "primary",
    bulletItems: [
      "Interactive Micro-Interactions",
      "Lottie & SVG Animations",
      "Page Transition Choreography",
    ],
  },
  {
    title: "3D & Digital Art Direction",
    description:
      "Spatial brand geometries, WebGL-optimized models, hyper-stylized hardware renders, and cinematic compositions.",
    icon: Box,
    tone: "secondary",
    bulletItems: [
      "3D Product & Hardware Renders",
      "WebGL Assets & Materials",
      "Cinematic Visual Compositions",
    ],
  },
  {
    title: "Packaging & Collateral",
    description:
      "Tangible brand expressions, executive pitch decks, high-spec unboxing experiences, and premium merchandise guidelines.",
    icon: Package,
    tone: "neutral",
    bulletItems: [
      "Executive Pitch Deck Systems",
      "Premium Product Packaging",
      "Digital & Print Brand Collateral",
    ],
  },
];

/** Section 03 — Tooling & Stack. */
export interface ToolCard {
  name: string;
  category: string;
  icon: LucideIcon;
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const toolingSection = {
  number: "03",
  kicker: "Tech & Design Stack",
  title: "Modern Tooling Infrastructure",
  lead: "We leverage industry-leading design, prototyping, and token pipeline software to ensure seamless handoff and uncompromised precision.",
} as const;

export const tooling: readonly ToolCard[] = [
  { name: "Figma", category: "UI & Component Tokens", icon: Frame, tone: "primary" },
  { name: "Spline", category: "3D & Interactive WebGL", icon: Box, tone: "secondary" },
  { name: "Cinema 4D", category: "High-Res 3D Modeling", icon: Boxes, tone: "accent" },
  { name: "After Effects", category: "Motion & Lottie Animations", icon: Play, tone: "primary" },
  { name: "Framer", category: "Interactive Micro-Prototypes", icon: Smartphone, tone: "secondary" },
  { name: "Storybook", category: "Component Sandbox & Specs", icon: BookOpen, tone: "neutral" },
  { name: "Tokens Studio", category: "Design Token Sync", icon: Sliders, tone: "primary" },
  { name: "Adobe CC", category: "Vector & Typography Suite", icon: Palette, tone: "secondary" },
];

/** Section 04 — 4-Phase Delivery Process. */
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
  kicker: "4-Phase Delivery Process",
  title: "The 4-Phase Brand Engine",
  lead: "A battle-tested creative methodology engineered to eliminate subjectivity and deliver mathematically sound brand and product systems.",
} as const;

export const processPhases: readonly ProcessPhase[] = [
  {
    number: "01",
    timeframe: "Weeks 1–2",
    title: "Discovery & Strategic Alignment",
    description:
      "Deconstruction of competitive landscapes, stakeholder positioning workshops, audience empathy synthesis, and crystallization of core brand archetypes and strategic positioning pillars.",
    tags: ["Competitive Audit", "Brand Archetypes", "Positioning Deck"],
    tone: "primary",
  },
  {
    number: "02",
    timeframe: "Weeks 3–4",
    title: "Identity Architecture & Exploration",
    description:
      "Iterative design sprints exploring 3 distinct typographic identities, iconographic glyphs, mathematical logomarks, and preliminary tactile dark-mode color configurations.",
    tags: ["Logomark Sprints", "Type Scale", "Color Tokens"],
    tone: "secondary",
  },
  {
    number: "03",
    timeframe: "Weeks 5–7",
    title: "UI/UX Synthesis & Design Systems",
    description:
      "Stress-testing selected brand marks across authentic user interfaces, mobile screen densities, dark glass panels, marketing templates, and responsive viewport variants.",
    tags: ["Interactive Prototypes", "Component Library", "Responsive Views"],
    tone: "accent",
  },
  {
    number: "04",
    timeframe: "Weeks 8–9",
    title: "Tokenization & Production Handover",
    description:
      "Packaging of production-ready vector sources, tokenized export schemas for engineering teams, multi-format icon bundles, and a complete cloud-hosted interactive brand portal.",
    tags: ["Export Schemas", "Vector Master Assets", "Brand Portal Guidelines"],
    tone: "neutral",
  },
];

/** Section 05 — Deliverables. */
export interface DeliverableCard {
  title: string;
  description: string;
}

export const deliverablesSection = {
  number: "05",
  kicker: "Deliverables",
  title: "What You Take to Market",
  lead: "Every engagement concludes with comprehensive asset handoffs, robust documentation, and unconditional code ownership.",
} as const;

export const deliverables: readonly DeliverableCard[] = [
  {
    title: "Vector Master Assets",
    description:
      "Lossless SVG, EPS, and high-res master files for all logomarks, monograms, and brand assets.",
  },
  {
    title: "Figma Component Library",
    description:
      "Production-ready, auto-layout structured Figma file with fully tokenized variant matrices.",
  },
  {
    title: "Digital Brand Guidelines",
    description:
      "Comprehensive online portal detailing typography, spacing, color tokens, voice, and rules.",
  },
  {
    title: "Developer Token Schema",
    description:
      "JSON / CSS / Tailwind configuration files for zero-friction engineering integration.",
  },
  {
    title: "Interactive High-Fi Prototypes",
    description:
      "Clickable, realistic prototypes with motion states for stakeholder testing and investor demos.",
  },
  {
    title: "Full IP & Commercial Rights",
    description:
      "100% intellectual property transfer with complete copyright handover upon final milestone.",
  },
];

/** Section 06 — FAQs. */
export interface FaqItem {
  question: string;
  answer: string;
}

export const faqSection = {
  number: "06",
  kicker: "FAQs Accordion",
  title: "Frequently Answered Inquiries",
} as const;

export const faqs: readonly FaqItem[] = [
  {
    question: "How do you ensure the design translates seamlessly into production code?",
    answer:
      "We design with engineering constraints built-in from day one. Our design tokens mirror CSS variables and Tailwind utilities, and our component variants align 1:1 with React/TypeScript props, ensuring zero misinterpretation during implementation.",
  },
  {
    question: "How many identity concept directions do you present during sprints?",
    answer:
      "We deliver 3 sharply distinct conceptual directions during Phase 02, each backed by rigorous strategic rationale and real-world mockups rather than isolated logos.",
  },
  {
    question: "Can you work with our existing brand guidelines or do you only build from scratch?",
    answer:
      "We do both. We can refine and modernize an existing visual identity into a comprehensive design system, or architect a completely new brand from the ground up.",
  },
  {
    question: "What formats and documentation do we receive at project completion?",
    answer:
      "You receive master vector packages (SVG, EPS, PDF), complete Figma design system libraries, JSON token schemas for developers, and a cloud-hosted digital brand portal.",
  },
];

/** Bottom conversion CTA. */
export const bottomCta = {
  eyebrow: "Ready to elevate your brand?",
  title: "Let’s Build a Brand That Commands Authority",
  body: "Partner with our design studio to craft high-impact visual systems, intuitive interfaces, and scalable component architectures.",
  actions: [
    { label: "Start a Project", href: "/contact", variant: "primary" },
    { label: "View Our Work", href: "/work", variant: "secondary" },
  ] satisfies readonly HeroAction[],
} as const;
