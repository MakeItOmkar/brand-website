import type { Project } from "@/types";

export const projectFilters = [
  "All",
  "Websites",
  "Apps",
  "Branding",
  "AI Integration",
  "Dashboards",
] as const;

/** Portfolio projects rendered on /work and /work/[slug]. */
export const projects: readonly Project[] = [
  {
    slug: "nexus-cognitive-engine",
    title: "Nexus Cognitive Engine",
    description:
      "A fully autonomous data visualization platform leveraging predictive modeling. We designed a glassmorphic interface that organizes complex neural network outputs into an elegant, digestible format.",
    overview:
      "Nexus Cognitive Engine started as a research prototype for interpreting high-dimensional neural network telemetry. We designed and built a production data-visualization platform that turns raw model outputs into interactive, explorable dashboards — realtime charts, anomaly surfacing, and predictive overlays rendered with a glassmorphic neo-noir interface that stays legible at enterprise scale.",
    categories: ["AI Integration", "Dashboards"],
    technologies: ["Next.js", "TypeScript", "WebGL", "Python", "PostgreSQL"],
    year: "2025",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCNhpsyIwcSZbhw_SkNiKdA0PHZ9_P7M9yD9Mg10AyxI8ZSSFz2E8UhXZrdybgNVWbJln5P8dYmsdcKUhGhaxoTmFpTX5w6enD6XMOFbsDUpKUxthnWfQxtvyU6HZ-WZjWSDNM31VagJtz4aiQFdiT9Lci8uaTWAk6zY3p5ZbeMQD13bk0ll9RHDyKWKI3xxhXIYkQESLD6dTI42AEP1q0GNlAgQn9UpB9SMLxiuV0ciNH64ip1uDTv",
    alt: "A striking digital interface design mockup presented on a minimalist dark canvas. The UI features complex data visualizations, neon purple and cyan glowing graphs, and sleek glassmorphic panels floating above a deep obsidian background.",
    featured: true,
  },
  {
    slug: "aura-financial",
    title: "Aura Financial",
    description:
      "Redefining institutional banking with a consumer-grade aesthetic. A headless CMS implementation with WebGL fluid simulations for interactive storytelling.",
    overview:
      "Aura Financial needed an institutional web presence that felt as considered as a consumer product. We delivered a headless-CMS-driven marketing platform with a component library the internal team can compose freely, paired with WebGL fluid simulations that respond to scroll for an interactive brand story — all while meeting strict performance budgets and accessibility standards.",
    categories: ["Websites"],
    technologies: ["Next.js", "Headless CMS", "WebGL", "GSAP"],
    year: "2025",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA0zQmnCBdAlxgcmprhS1ddeDLi8n-1krS0xJVaDJi3PehYiobcjbjlfRabX8pGdG79ZzO0LjxrTpO_YHmwC5ZoQ26JLWifBCfb3iigMpjyXTd6J3x6wDZUm6OVVhqIsIGWvwOiscTlIgYIZlTIvE5AUz6nAPIbdopkXY1myZOtLDijMM7ps_wuZf4d_j9GgWdnybDUB7g7CoNP6KaLmIPquUkutEWbwJuCi_AHwZybDKixlMsCrgzt",
    alt: "A cinematic presentation of a premium website homepage design. The mockup displays a high-end fintech brand landing page with bold typography, vast negative space, and ethereal light-source effects.",
  },
  {
    slug: "vitals-os",
    title: "Vitals OS",
    description:
      "A holistic bio-tracking ecosystem. We architected the mobile application and established a new visual identity grounded in precision and fluid motion.",
    overview:
      "Vitals OS unifies sleep, activity, and recovery data into a single bio-tracking ecosystem. We architected the cross-platform mobile application, designed the data model behind its health insights, and established a full visual identity — logotype, motion language, and a component system grounded in precision glassmorphism.",
    categories: ["Apps", "Branding"],
    technologies: ["React Native", "TypeScript", "Figma", "Design Systems"],
    year: "2024",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC_oEOjIhPAIrWaZ0MLQOpniTlBqnhmGIOxdWqUgez--46tQLyDmEJltyccIv9LmkTcOWNzE12dsZqqt9aPGj6HE_7Mhee1_-yHRJDRVGUy5XagiU7ZQ1vzWgEotchsOKcRsByYFFi9pHNUiKqOVpMXA0IJHW-37uHNb3dS40sYqCzTYMlvgLQtmN6aZRyYjvX3Ui3APgAW5PFxu8p45mJzjJDBe7Rm0qXb-c8g1b2ykBNjE46e7ixh",
    alt: "A high-fidelity mobile app design mockup featuring a health and wellness tracker. The interface utilizes deep obsidian surfaces layered with translucent glassmorphic cards.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
