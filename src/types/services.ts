import type { LucideIcon } from "lucide-react";

export type ServiceId =
  | "design-branding"
  | "website-development"
  | "qa-testing"
  | "cloud-deployment"
  | "ai-services"
  | "maintenance-support"
  | "digital-marketing"
  | "consulting";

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
  icon: LucideIcon;
  featured: boolean;
  items: readonly ServiceItem[];
  cta?: ServiceCta;
  metadata?: ServiceMetadata;
}
