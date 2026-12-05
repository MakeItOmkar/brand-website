import type { Project } from "@/types";

import { projectRecords } from "./projects-data";

const projectImage = "/home/Image.png";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const projects: readonly Project[] = projectRecords.map((record) => ({
  slug: slugify(record.title),
  title: record.title,
  description: record.description,
  overview: record.description,
  categories: record.categories,
  technologies: [],
  year: "",
  image: projectImage,
  alt: `${record.title} project preview`,
  liveUrl: record.liveUrl,
  repositoryUrl: record.repositoryUrl,
}));

export const projectFilters = [
  "All",
  ...new Set(projects.flatMap((project) => project.categories)),
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
