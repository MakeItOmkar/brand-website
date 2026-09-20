import type { Metadata } from "next";
import Image from "next/image";

import { aboutStory, team, values } from "@/content/about";

import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "We are a visionary collective of engineers, designers, and strategists building digital experiences that define the future.",
  alternates: { canonical: "/about" },
};

const expertiseCards = [
  {
    variant: "main" as const,
    icon: "🧠",
    title: "AI Integration & Architecture",
    description:
      "Pioneering intelligent systems. We seamlessly weave large language models and machine learning capabilities into production-ready applications to give our clients an unfair advantage.",
  },
  {
    variant: "secondary" as const,
    icon: "🎨",
    title: "Creative Design",
    description:
      "Crafting digital identities rooted in minimalism and glassmorphism. We design interfaces that act as luminous objects in a digital void.",
  },
  {
    variant: "small" as const,
    icon: "⚡",
    title: "Full-Stack Engineering",
    description: "Performance-obsessed development using modern frameworks.",
  },
  {
    variant: "small" as const,
    icon: "🚀",
    title: "Digital Strategy",
    description: "Navigating product market fit with precision.",
  },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* ── Main Canvas ── */}
      <div className={styles.mainCanvas}>
        <div className={styles.ambientGlow} aria-hidden="true" />
        <div className={styles.ambientGlowBottom} aria-hidden="true" />

        {/* ── Hero ── */}
        <header className={styles.hero}>
          <h1 className={styles.heroTitle}>
            A Small Team <br />
            <span>Building Big Ideas.</span>
          </h1>
          <p className={styles.heroLead}>
            We are a visionary collective of engineers, designers, and
            strategists. Operating at the intersection of high-end craftsmanship
            and cutting-edge technology to create digital experiences that define
            the future.
          </p>
        </header>

        {/* ── Company Story ── */}
        <section className={styles.storySection}>
          <div className={styles.storyGrid}>
            <div className={styles.storyText}>
              <h2 className={styles.storyTitle}>Our Genesis</h2>
              <div className={styles.storyAccent} aria-hidden="true" />
              <p className={styles.storyDesc}>
                MAKEIT4U was born out of a shared frustration with bloated
                processes and generic outputs. We assembled a tight-knit strike
                team of specialists who thrive on complexity and demand
                perfection.
              </p>
              <p className={styles.storyDesc}>
                By stripping away the agency red tape, we maintain a direct line
                from concept to execution. We don&apos;t just build software or
                design interfaces; we engineer synthetic realities that command
                attention in an increasingly noisy digital landscape.
              </p>
            </div>
            <div className={styles.storyImageWrap}>
              <div className={styles.storyImageOverlay} aria-hidden="true" />
              <Image
                src={aboutStory.image}
                alt={aboutStory.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className={styles.storyImage}
              />
            </div>
          </div>
        </section>

        {/* ── Core Values ── */}
        <section className={styles.valuesSection}>
          <h2 className={styles.sectionTitle}>What We Believe</h2>
          <div className={`${styles.valuesGrid} motion-stagger`}>
            {values.map((value, i) => (
              <div
                key={value.title}
                className={`${styles.valueCard} group`}
                style={{ "--stagger-index": i } as React.CSSProperties}
              >
                <div className={styles.valueIconWrap} aria-hidden="true">
                  <span className={styles.valueIcon}>{value.icon}</span>
                </div>
                <h3 className={styles.valueTitle}>{value.title}</h3>
                <p className={styles.valueDesc}>{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Domain Expertise Bento ── */}
        <section className={styles.expertiseSection}>
          <h2 className={styles.sectionTitle}>Domain Expertise</h2>
          <div className={`${styles.bentoGrid} motion-stagger`}>
            {expertiseCards.map((card, i) => {
              if (card.variant === "main") {
                return (
                  <div key={card.title} className={`${styles.bentoMain} group`} style={{ "--stagger-index": i } as React.CSSProperties}>
                    <div className={styles.bentoMainOverlay} aria-hidden="true" />
                    <div className={styles.bentoMainBg} aria-hidden="true" />
                    <div className={styles.bentoMainContent}>
                      <span className={styles.bentoIconLarge} aria-hidden="true">{card.icon}</span>
                      <h3 className={styles.bentoMainTitle}>{card.title}</h3>
                      <p className={styles.bentoMainDesc}>{card.description}</p>
                    </div>
                  </div>
                );
              }
              if (card.variant === "secondary") {
                return (
                  <div key={card.title} className={`${styles.bentoSecondary} group`} style={{ "--stagger-index": i } as React.CSSProperties}>
                    <div className={styles.bentoSecondaryHeader}>
                      <span className={styles.bentoIconSmall} aria-hidden="true">{card.icon}</span>
                      <h3 className={styles.bentoSecondaryTitle}>{card.title}</h3>
                    </div>
                    <p className={styles.bentoSecondaryDesc}>{card.description}</p>
                  </div>
                );
              }
              return (
                <div
                  key={card.title}
                  className={`${styles.bentoSmall} ${card.icon === "🚀" ? styles.bentoSmallAccent : ""} group`}
                  style={{ "--stagger-index": i } as React.CSSProperties}
                >
                  <span className={styles.bentoIconSmall} aria-hidden="true">{card.icon}</span>
                  <h3 className={styles.bentoSmallTitle}>{card.title}</h3>
                  <p className={styles.bentoSmallDesc}>{card.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── Team Section ── */}
        <section className={styles.teamSection}>
          <h2 className={styles.sectionTitle}>The Collective</h2>
          <div className={`${styles.teamGrid} motion-stagger`}>
            {team.map((member, i) => (
              <div
                key={member.name}
                className={`${styles.teamCard} group`}
                style={{ "--stagger-index": i } as React.CSSProperties}
              >
                <div className={styles.teamAvatar}>
                  <Image
                    src={member.image}
                    alt={member.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, (min-width: 480px) 50vw, 100vw"
                    className={styles.teamPhoto}
                  />
                </div>
                <h3 className={styles.teamName}>{member.name}</h3>
                <p className={styles.teamRole}>{member.role}</p>
                <div className={styles.teamSkills}>
                  {member.skills.map((skill) => (
                    <span key={skill} className={styles.teamSkill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
