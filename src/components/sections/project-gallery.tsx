"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/ui/icon";
import type { Project } from "@/types";

import styles from "./project-gallery.module.css";

interface ProjectGalleryProps {
  projects: readonly Project[];
  filters: readonly string[];
}

/**
 * Filterable portfolio grid. Client component because it owns filter state;
 * project data arrives as serializable props from the server page.
 */
export function ProjectGallery({ projects, filters }: ProjectGalleryProps) {
  const [activeFilter, setActiveFilter] = useState(filters[0] ?? "All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(activeFilter));

  return (
    <div className={styles.gallery}>
      <section aria-label="Filter projects" className={styles.filterSection}>
        <div className={styles.filterRow}>
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`${styles.filterPill} ${activeFilter === filter ? styles.filterPillActive : ""}`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      <section aria-label="Projects" className={styles.projectGrid}>
        {filteredProjects.map((project, i) => {
          const hue = (i * 67 + 255) % 360;
          const host = project.liveUrl
            ? new URL(project.liveUrl).hostname.replace(/^www\./, "")
            : "";

          return (
            <article
              key={project.slug}
              className={styles.projectCard}
              style={{ "--project-hue": hue } as React.CSSProperties}
            >
              <div className={styles.preview} aria-hidden="true">
                <div className={styles.browserBar}>
                  <span /><span /><span />
                  <div className={styles.address}>{host}</div>
                  <span className={styles.previewIndex}>{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className={styles.previewBody}>
                  <span className={styles.previewEyebrow}>SELECTED PROJECT</span>
                  <span className={styles.previewTitle}>{project.title}</span>
                </div>
                <span className={styles.previewOrb} />
              </div>

              <div className={styles.projectContent}>
                <div className={styles.projectTags}>
                  {project.categories.map((category) => (
                    <span key={category} className={styles.projectTag}>
                      {category}
                    </span>
                  ))}
                </div>

                <h2 className={styles.projectTitle}>
                  {project.title}
                </h2>

                <p className={styles.projectDesc}>
                  {project.description}
                </p>

                <div className={styles.projectLinks}>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.projectLink}
                    >
                      Visit website <Icon icon={ArrowRight} size="sm" />
                    </a>
                  )}
                  {project.repositoryUrl && (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.sourceLink}
                    >
                      Source code
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
