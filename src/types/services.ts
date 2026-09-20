import type { LucideIcon } from "lucide-react";

export type ServiceId =
  | "design-branding"
  | "website-development"
  | "qa-testing"
  | "cloud-operations"
  | "ai-solutions"
  | "maintenance-support"
  | "digital-growth"
  | "technology-consulting";

export interface ServiceItem {
  id: string;
  title: string;
  description?: string;
}

export interface ServiceCta {
  label: string;
  href: string;
}

export type ServiceMetadata = Record<string, boolean | number | string | readonly string[]>;

export interface ServiceCategory {
  id: ServiceId;
  title: string;
  shortDescription: string;
  /** Long-form narrative rendered on /services/[slug]. */
  overview: string;
  icon: LucideIcon;
  featured: boolean;
  items: readonly ServiceItem[];
  cta?: ServiceCta;
  metadata?: ServiceMetadata;
}
