"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { Icon } from "@/components/ui/icon";
import type { Project } from "@/types";
import { cn } from "@/lib/cn";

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
    <>
      <section
        aria-label="Filter projects"
        className="mb-8 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex min-w-max items-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={cn(
                "type-button motion-button whitespace-nowrap rounded-full border px-6 py-2.5",
                activeFilter === filter
                  ? "border-primary/50 bg-primary/10 text-primary"
                  : "glass text-muted-foreground hover:-translate-y-0.5 hover:text-primary",
              )}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      <section
        aria-label="Projects"
        className="motion-stagger grid grid-cols-1 gap-6 [--stagger-step:90ms] md:grid-cols-2"
      >
        {filteredProjects.map((project, i) => (
          <article
            key={project.slug}
            style={{ "--stagger-index": i } as React.CSSProperties}
            className={cn(
              "motion-card group relative flex flex-col overflow-hidden rounded-3xl glass hover:border-primary/30 hover:shadow-[0_0_40px_rgba(139,92,246,0.15)]",
              project.featured && "md:col-span-full",
            )}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-white/20 to-transparent"
            />

            <div
              className={cn(
                "flex h-full flex-col",
                project.featured && "lg:flex-row",
              )}
            >
              <div
                className={cn(
                  "relative aspect-[4/3] w-full overflow-hidden border-b border-white/5 bg-[#1b1b1e]",
                  project.featured &&
                    "lg:aspect-auto lg:w-[60%] lg:border-b-0 lg:border-r",
                )}
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes={
                    project.featured
                      ? "(min-width: 1024px) 60vw, 100vw"
                      : "(min-width: 768px) 50vw, 100vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex grow flex-col p-8">
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.categories.map((category) => (
                    <span
                      key={category}
                      className="type-caption inline-block rounded-full border border-white/5 bg-[#1f1f22] px-3 py-1 text-primary first:text-primary [&:nth-child(n+2)]:text-muted-foreground"
                    >
                      {category}
                    </span>
                  ))}
                </div>

                <h2 className="type-h3 mb-3 transition-colors group-hover:text-primary">
                  {project.title}
                </h2>

                <p className="mb-auto line-clamp-3 text-base font-medium leading-6 text-muted-foreground">
                  {project.description}
                </p>

                <div className="mt-6">
                  <Link
                    href={`/work/${project.slug}`}
                    className="type-button inline-flex items-center gap-2 text-foreground transition-colors hover:text-primary"
                  >
                    View Project
                    <span className="inline-flex transition-transform group-hover:translate-x-1">
                      <Icon icon={ArrowRight} size="sm" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
