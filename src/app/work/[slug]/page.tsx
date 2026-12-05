import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Icon } from "@/components/ui/icon";
import { getProjectBySlug, projects } from "@/content/projects";
import type { Project } from "@/types";

import styles from "./page.module.css";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} | MakeIT4u`,
      description: project.description,
      type: "article",
    },
  };
}

function ProjectDetail({ project }: { project: Project }) {
  const related = projects.filter((p) => p.slug !== project.slug);

  return (
    <div className={styles.page}>
      <article className={styles.article}>
        <Link href="/work" className={styles.backLink}>
          <Icon icon={ArrowLeft} size="sm" />
          <span>All Work</span>
        </Link>

        <header className={styles.header}>
          <div className={styles.tagRow}>
            {project.categories.map((category) => (
              <span key={category} className={styles.tag}>{category}</span>
            ))}
            {project.year && <span className={styles.year}>{project.year}</span>}
          </div>
          <h1 className={styles.title}>{project.title}</h1>
          <p className={styles.lead}>{project.description}</p>
        </header>

        <div className={styles.imageWrap}>
          <Image
            src={project.image}
            alt={project.alt}
            fill
            priority
            sizes="(min-width: 1024px) 80rem, 100vw"
            className={styles.image}
          />
        </div>

        <div className={styles.contentGrid}>
          <div className={styles.body}>
            <h2 className={styles.sectionTitle}>Overview</h2>
            <p className={styles.overview}>{project.overview}</p>
          </div>

          <aside className={styles.aside}>
            {project.technologies.length > 0 && (
              <>
                <h2 className={styles.sectionTitle}>Technologies</h2>
                <ul className={styles.techList}>
                  {project.technologies.map((tech) => (
                    <li key={tech} className={styles.techItem}>{tech}</li>
                  ))}
                </ul>
              </>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} className={styles.cta} target="_blank" rel="noreferrer">
                Visit live project
                <Icon icon={ArrowRight} size="sm" />
              </a>
            )}
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section className={styles.related} aria-label="More projects">
          <h2 className={styles.sectionTitle}>More Work</h2>
          <div className={styles.relatedGrid}>
            {related.map((item) => (
              <Link key={item.slug} href={`/work/${item.slug}`} className={styles.relatedCard}>
                <span className={styles.relatedTitle}>{item.title}</span>
                <span className={styles.relatedDesc}>{item.description}</span>
                <span className={styles.relatedCta}>
                  View Project
                  <Icon icon={ArrowRight} size="sm" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return <ProjectDetail project={project} />;
}
