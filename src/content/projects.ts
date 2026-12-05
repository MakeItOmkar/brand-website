import { readFileSync } from "node:fs";
import path from "node:path";

import type { Project } from "@/types";

const projectDetailsPath = path.join(process.cwd(), "projectDetails.md");
const projectImage = "/home/Image.png";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function cleanField(value: string | undefined): string {
  return (value ?? "").trim().replace(/^"|"$/g, "").trim();
}

function normalizeCategory(value: string): string {
  const category = value.trim().toLowerCase();
  if (/website|web application|web app/.test(category)) return "Websites";
  if (/e-commerce|ecommerce|shop/.test(category)) return "E-commerce";
  if (/tool/.test(category)) return "Tools";
  if (/portfolio/.test(category)) return "Portfolio";
  if (/design|branding/.test(category)) return "Design";
  return category ? category[0].toUpperCase() + category.slice(1) : "Websites";
}

function parseProjects(source: string): Project[] {
  const usedSlugs = new Set<string>();

  return source
    .split(/\r?\n/)
    .map((line) => {
      const fields = line.split("\t").map(cleanField);
      const [title, liveUrl, repository, rawCategories = "", description] = fields;

      // Notes and incomplete rows are not portfolio entries.
      if (!title || !/^https?:\/\//i.test(liveUrl) || !description) return null;
      // This row explicitly questions whether it belongs in the portfolio.
      if (/^tuxktex$/i.test(title)) return null;

      const baseSlug = slugify(title);
      const slug = usedSlugs.has(baseSlug) ? `${baseSlug}-${usedSlugs.size}` : baseSlug;
      usedSlugs.add(slug);
      const categories = [...new Set(
        rawCategories
          .split(/[,;]/)
          .map(normalizeCategory)
          .filter(Boolean),
      )];

      return {
        slug,
        title,
        description,
        overview: description,
        categories: categories.length ? categories : ["Websites"],
        technologies: [],
        year: "",
        image: projectImage,
        alt: `${title} project preview`,
        liveUrl,
        repositoryUrl: repository && /^https?:\/\//i.test(repository) ? repository : undefined,
      } satisfies Project;
    })
    .filter((project): project is Project => project !== null);
}

export const projects: readonly Project[] = parseProjects(
  readFileSync(projectDetailsPath, "utf8"),
);

export const projectFilters = [
  "All",
  ...new Set(projects.flatMap((project) => project.categories)),
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
