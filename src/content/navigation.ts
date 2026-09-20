import type { FooterColumn, NavLink } from "@/types";

export const navItems: readonly NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export const headerCta: NavLink = { label: "Get a Quote", href: "/contact" };

export const footerDescription =
  "Engineering visionary digital products with precision and synthetic aesthetics.";

export const footerColumns: readonly FooterColumn[] = [
  {
    heading: "Capabilities",
    links: [
      { label: "Design & Branding", href: "/services/design-branding" },
      { label: "Web Development", href: "/services/website-development" },
      { label: "AI Solutions", href: "/services/ai-solutions" },
      { label: "All Services", href: "/services" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Process", href: "/process" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms of Service", href: "/legal/terms" },
    ],
  },
];
