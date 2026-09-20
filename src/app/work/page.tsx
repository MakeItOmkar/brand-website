import type { Metadata } from "next";

import { ProjectGallery } from "@/components/sections/project-gallery";
import { projectFilters, projects } from "@/content/projects";

import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Work",
  description:
    "A curated selection of our finest digital engineering and creative design work — websites, apps, branding, and AI-driven products.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <div className={styles.page}>
      {/* ── Main Canvas ── */}
      <div className={styles.mainCanvas}>
        <div className={styles.ambientGlow} aria-hidden="true" />

        {/* ── Hero ── */}
        <header className={styles.hero}>
          <h1 className={styles.heroTitle}>
            Things We&apos;ve <span>Made.</span>
          </h1>
          <p className={styles.heroLead}>
            A curated selection of our finest digital engineering and creative
            design work. We build immersive experiences for visionary brands.
          </p>
        </header>

        <ProjectGallery projects={projects} filters={[...projectFilters]} />
      </div>
    </div>
  );
}
