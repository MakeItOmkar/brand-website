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

import type { ServiceCategory, ServiceId } from "@/types/services";

/**
 * UI-independent capability catalog. Future CMS/API adapters can satisfy the
 * ServiceCategory contract without requiring presentation-layer changes.
 */
export const services = [
  {
    id: "design-branding",
    title: "Design & Branding",
    shortDescription: "Clear, distinctive identities and digital experiences built for recognition and trust.",
    icon: Palette,
    featured: true,
    items: [
      { id: "brand-strategy", title: "Brand strategy" },
      { id: "visual-identity", title: "Visual identity systems" },
      { id: "ux-ui-design", title: "UX and UI design" },
      { id: "design-systems", title: "Design systems" },
    ],
    cta: { label: "Explore design services", href: "/services/design-branding" },
    metadata: { disciplines: ["Strategy", "Identity", "Product design"] },
  },
  {
    id: "website-development",
    title: "Website Development",
    shortDescription: "Fast, scalable websites and applications engineered around your business goals.",
    icon: Code2,
    featured: true,
    items: [
      { id: "marketing-websites", title: "Marketing websites" },
      { id: "web-applications", title: "Web applications" },
      { id: "ecommerce", title: "E-commerce experiences" },
      { id: "integrations", title: "Platform and API integrations" },
    ],
    cta: { label: "Explore development services", href: "/services/website-development" },
    metadata: { outcomes: ["Performance", "Scalability", "Accessibility"] },
  },
  {
    id: "qa-testing",
    title: "QA & Testing",
    shortDescription: "Practical quality assurance that protects the experience before it reaches your customers.",
    icon: ShieldCheck,
    featured: false,
    items: [
      { id: "manual-testing", title: "Manual and exploratory testing" },
      { id: "test-automation", title: "Test automation" },
      { id: "performance-testing", title: "Performance testing" },
      { id: "accessibility-audits", title: "Accessibility audits" },
    ],
    metadata: { focus: ["Reliability", "Regression prevention", "User confidence"] },
  },
  {
    id: "cloud-deployment",
    title: "Cloud & Deployment",
    shortDescription: "Reliable infrastructure, secure releases, and cloud operations that support growth.",
    icon: CloudCog,
    featured: false,
    items: [
      { id: "cloud-architecture", title: "Cloud architecture" },
      { id: "ci-cd", title: "CI/CD pipelines" },
      { id: "infrastructure-as-code", title: "Infrastructure as code" },
      { id: "monitoring", title: "Monitoring and observability" },
    ],
    metadata: { focus: ["Security", "Resilience", "Release confidence"] },
  },
  {
    id: "ai-services",
    title: "AI Services",
    shortDescription: "Useful AI capabilities designed around real workflows, not technology for its own sake.",
    icon: Bot,
    featured: true,
    items: [
      { id: "ai-strategy", title: "AI opportunity strategy" },
      { id: "intelligent-automation", title: "Intelligent automation" },
      { id: "ai-integrations", title: "AI product integrations" },
      { id: "knowledge-systems", title: "Knowledge and assistant systems" },
    ],
    cta: { label: "Explore AI services", href: "/services/ai-services" },
    metadata: { focus: ["Adoption", "Efficiency", "Measurable value"] },
  },
  {
    id: "maintenance-support",
    title: "Maintenance & Support",
    shortDescription: "An accountable team that keeps your digital products secure, current, and improving.",
    icon: HeartHandshake,
    featured: false,
    items: [
      { id: "ongoing-maintenance", title: "Ongoing maintenance" },
      { id: "security-updates", title: "Security and platform updates" },
      { id: "issue-resolution", title: "Issue resolution" },
      { id: "continuous-improvement", title: "Continuous improvement" },
    ],
    metadata: { focus: ["Continuity", "Responsiveness", "Risk reduction"] },
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    shortDescription: "Focused marketing that connects positioning, channels, and measurable growth.",
    icon: ChartNoAxesCombined,
    featured: false,
    items: [
      { id: "growth-strategy", title: "Growth strategy" },
      { id: "seo-content", title: "SEO and content" },
      { id: "campaigns", title: "Campaign planning and execution" },
      { id: "analytics", title: "Analytics and optimization" },
    ],
    metadata: { focus: ["Visibility", "Conversion", "Measurement"] },
  },
  {
    id: "consulting",
    title: "Consulting",
    shortDescription: "Senior guidance to turn complex digital decisions into a clear, practical path forward.",
    icon: Compass,
    featured: false,
    items: [
      { id: "digital-strategy", title: "Digital strategy" },
      { id: "technology-roadmaps", title: "Technology roadmaps" },
      { id: "team-process", title: "Team and process advisory" },
      { id: "delivery-planning", title: "Delivery planning" },
    ],
    cta: { label: "Talk to a consultant", href: "/contact" },
    metadata: { focus: ["Clarity", "Prioritization", "Execution"] },
  },
] as const satisfies readonly ServiceCategory[];

export function getServiceById(id: ServiceId) {
  return services.find((service) => service.id === id);
}
