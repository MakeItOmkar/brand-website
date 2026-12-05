/** Portfolio project rendered on /work and its detail route. */
export interface Project {
  /** URL slug used by /work/[slug]. */
  slug: string;
  title: string;
  description: string;
  /** Longer narrative shown on the project detail page. */
  overview: string;
  /** Filter categories, e.g. "Websites", "AI Integration". */
  categories: readonly string[];
  technologies: readonly string[];
  year: string;
  image: string;
  alt: string;
  featured?: boolean;
  liveUrl?: string;
  repositoryUrl?: string;
}
