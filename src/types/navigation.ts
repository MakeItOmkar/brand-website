/** A primary navigation entry rendered in the site header. */
export interface NavLink {
  label: string;
  href: string;
}

/** A single link inside a footer column. */
export type FooterLink = NavLink;

/** A titled column of links in the site footer. */
export interface FooterColumn {
  heading: string;
  links: readonly FooterLink[];
}
