import { getProjectBySlug, projects } from "@/content/projects";
import { renderSocialCard } from "@/lib/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} project`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

/** Branded social preview card for each project case study. */
export default async function ProjectOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return renderSocialCard({
      title: siteConfig.name,
      footerRight: "VIEW OUR WORK",
    });
  }

  return renderSocialCard({
    title: project.title,
    pill: project.categories.join(" · ").toUpperCase(),
    footerRight: "VIEW CASE STUDY",
  });
}
