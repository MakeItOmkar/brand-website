import {
  Bot,
  ChartNoAxesCombined,
  CloudCog,
  Code2,
  Compass,
  HeartHandshake,
  Palette,
  ShieldCheck,
} from "lucide-react";

import type { ServiceCategory } from "@/types/services";

/**
 * UI-independent capability catalog. Future CMS/API adapters can satisfy the
 * ServiceCategory contract without requiring presentation-layer changes.
 */
export const services = [
  {
    id: "design-branding",
    title: "Design & Branding",
    shortDescription:
      "Strategic brand identity systems, user interface design, and intuitive user experiences that captivate and convert.",
    overview:
      "Great products start with a precise identity. We build complete brand systems — logo, voice, color, and motion — and translate them into interface design that feels inevitable. From first wireframe to a fully documented design system, every artifact is crafted to convert attention into affinity.",
    icon: Palette,
    featured: true,
    items: [
      { id: "ui-ux-design", title: "UI/UX Interface Design" },
      { id: "brand-identity", title: "Brand Identity Systems" },
      { id: "prototyping", title: "Interactive Prototyping" },
      { id: "design-systems", title: "Design Systems" },
    ],
    cta: { label: "Explore Design", href: "/services/design-branding" },
    metadata: { disciplines: ["Strategy", "Identity", "Product design"] },
  },
  {
    id: "website-development",
    title: "Web Development",
    shortDescription:
      "Robust, scalable, and high-performance web applications built with modern frameworks and robust backend architectures.",
    overview:
      "We engineer web platforms that stay fast under real-world load. Our teams pair modern front-end architecture with resilient back-end systems, headless CMS integrations, and well-versioned APIs — delivered with the observability and documentation your future team will thank us for.",
    icon: Code2,
    featured: true,
    items: [
      { id: "front-end", title: "Front-end Architecture" },
      { id: "back-end", title: "Robust Back-end Systems" },
      { id: "headless-cms", title: "Headless CMS Integration" },
      { id: "api-dev", title: "API Development" },
    ],
    cta: { label: "View Engineering", href: "/services/website-development" },
    metadata: { outcomes: ["Performance", "Scalability", "Accessibility"] },
  },
  {
    id: "qa-testing",
    title: "QA & Testing",
    shortDescription:
      "Comprehensive testing protocols ensuring flawless execution, superior performance, and ironclad security across all platforms.",
    overview:
      "Confidence is a feature. We build automated testing suites that guard every release, run performance and load audits against production-shaped traffic, and probe for the vulnerabilities you can't afford to discover in the wild.",
    icon: ShieldCheck,
    featured: false,
    items: [
      { id: "automated-testing", title: "Automated Testing Suites" },
      { id: "performance-audits", title: "Performance & Load Audits" },
      { id: "security-checks", title: "Security Vulnerability Checks" },
      { id: "uat", title: "User Acceptance Testing" },
    ],
    cta: {
      label: "Learn More",
      href: "/services/qa-security-testing",
    },
    metadata: { focus: ["Reliability", "Regression prevention", "User confidence"] },
  },
  {
    id: "cloud-operations",
    title: "Cloud Operations",
    shortDescription:
      "Scalable cloud infrastructure design, seamless migration, and continuous deployment pipelines for uninterrupted business operations.",
    overview:
      "Infrastructure should be boring — in the best way. We design cloud architecture on AWS and GCP that scales predictably, codify it as reviewable infrastructure-as-code, and wire up CI/CD pipelines so shipping becomes a non-event.",
    icon: CloudCog,
    featured: false,
    items: [
      { id: "cloud-infra", title: "AWS/GCP Infrastructure" },
      { id: "cicd-pipelines", title: "Continuous CI/CD Pipelines" },
      { id: "serverless", title: "Serverless Architecture" },
      { id: "iac", title: "Infrastructure as Code" },
    ],
    cta: {
      label: "Discover Cloud",
      href: "/services/devops-infrastructure",
    },
    metadata: { focus: ["Security", "Resilience", "Release confidence"] },
  },
  {
    id: "ai-solutions",
    title: "AI Solutions",
    shortDescription:
      "Integrating state-of-the-art artificial intelligence and machine learning models to automate processes and generate insights.",
    overview:
      "We move AI from demo to production. Whether it's grounding LLMs in your proprietary data, orchestrating custom AI workflows, or shipping predictive analytics into daily operations, we focus on measurable value — adoption, efficiency, and outcomes you can audit.",
    icon: Bot,
    featured: true,
    items: [
      { id: "llm-integration", title: "LLM Integration" },
      { id: "predictive-analytics", title: "Predictive Analytics" },
      { id: "ai-workflows", title: "Custom AI Workflows" },
      { id: "nlp", title: "Natural Language Processing" },
    ],
    cta: {
      label: "Explore AI",
      href: "/services/ai-cloud-integration",
    },
    metadata: { focus: ["Adoption", "Efficiency", "Measurable value"] },
  },
  {
    id: "maintenance-support",
    title: "Maintenance & Support",
    shortDescription:
      "Ongoing technical support, proactive maintenance, and iterative enhancements to keep your digital assets performing optimally.",
    overview:
      "Launch is the starting line. Our maintenance programs pair 24/7 monitoring with proactive security patching, version upgrades, and performance tuning — so your product keeps earning trust long after release day.",
    icon: HeartHandshake,
    featured: false,
    items: [
      { id: "monitoring", title: "24/7 Monitoring" },
      { id: "version-upgrades", title: "Version Upgrades" },
      { id: "security-patching", title: "Security Patching" },
      { id: "performance-tuning", title: "Performance Tuning" },
    ],
    cta: { label: "Learn More", href: "/services/maintenance-support" },
    metadata: { focus: ["Continuity", "Responsiveness", "Risk reduction"] },
  },
  {
    id: "digital-growth",
    title: "Digital Growth",
    shortDescription:
      "Data-driven strategies, conversion rate optimization, and digital marketing to accelerate user acquisition and revenue.",
    overview:
      "Growth is an engineering discipline. We instrument your funnel end-to-end, run disciplined SEO and conversion experiments, and turn analytics into decisions — compounding visibility and revenue instead of chasing vanity metrics.",
    icon: ChartNoAxesCombined,
    featured: false,
    items: [
      { id: "seo-strategy", title: "SEO Strategy" },
      { id: "conversion-optimization", title: "Conversion Optimization" },
      { id: "data-analytics", title: "Data Analytics" },
      { id: "growth-hacking", title: "Growth Hacking" },
    ],
    cta: { label: "Explore Growth", href: "/services/digital-growth" },
    metadata: { focus: ["Visibility", "Conversion", "Measurement"] },
  },
  {
    id: "technology-consulting",
    title: "Technology Consulting",
    shortDescription:
      "Expert guidance on technology stack selection, digital transformation strategies, and enterprise architecture planning.",
    overview:
      "The most expensive mistakes are architectural. We bring senior perspective to stack selection, architecture reviews, and transformation roadmaps — giving your team a clear, prioritized path from where you are to where you need to be.",
    icon: Compass,
    featured: false,
    items: [
      { id: "digital-transformation", title: "Digital Transformation" },
      { id: "architecture-review", title: "Architecture Review" },
      { id: "tech-stack", title: "Tech Stack Selection" },
      { id: "it-strategy", title: "IT Strategy" },
    ],
    cta: { label: "Consult Experts", href: "/services/technology-consulting" },
    metadata: { focus: ["Clarity", "Prioritization", "Execution"] },
  },
] as const satisfies readonly ServiceCategory[];

export function getServiceById(id: string) {
  return services.find((service) => service.id === id);
}

/** Focus/discipline labels for a service, used for chips and social cards. */
export function getServiceFocus(service: ServiceCategory): readonly string[] {
  const meta = service.metadata;
  if (!meta) return [];
  const value =
    ("focus" in meta && meta.focus) ||
    ("disciplines" in meta && meta.disciplines) ||
    ("outcomes" in meta && meta.outcomes);
  return Array.isArray(value) ? (value as readonly string[]) : [];
}
