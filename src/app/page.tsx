import type { Metadata } from "next";
import Image from "next/image";
import { Rocket } from "lucide-react";

import { Button, Container, Icon } from "@/components/ui";
import { capabilities } from "@/content/capabilities";

import styles from "./page.module.css";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const heroActions = [
  {
    label: "Explore Our Work",
    href: "/work",
    variant: "primary" as const,
    radius: "full" as const,
  },
  {
    label: "Our Process",
    href: "/process",
    variant: "secondary" as const,
    radius: "full" as const,
  },
];

function ServiceIcon({ src }: { src: string }) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={40}
      height={40}
      unoptimized
      className={styles.serviceIcon}
    />
  );
}

export default function HomePage() {
  return (
    <div className={styles.page}>
      {/* ── Hero Section ── */}
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <Container size="wide" className={styles.heroInner}>
          <div className={styles.heroPill}>
            <span className={styles.pulse} />
            Creative × Technology × Digital
          </div>
          <h1 className={styles.heroTitle}>
            You Imagine. <span>We Make.</span>
          </h1>
          <p className={styles.heroLead}>
            Crafting visionary digital experiences through precision engineering
            and synthetic neo-noir aesthetics. We build the future of high-end
            interfaces.
          </p>
          <div className={styles.heroActions}>
            {heroActions.map((action) => (
              <Button
                key={action.href}
                href={action.href}
                data-analytics-cta={
                  action.href === "/work"
                    ? "home-explore-work"
                    : "home-process"
                }
                variant={action.variant === "primary" ? "primary" : "secondary"}
                radius="full"
              >
                {action.label}
              </Button>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Services Grid ── */}
      <section id="services" className={styles.servicesSection}>
        <Container size="wide">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Core Capabilities</h2>
            <div className={styles.titleAccent} aria-hidden="true" />
          </div>
          <div className={styles.servicesGrid}>
            {capabilities.map((cap) => (
              <div key={cap.title} className={`${styles.glassCard} group`}>
                <ServiceIcon src={cap.icon} />
                <h3 className={styles.cardTitle}>{cap.title}</h3>
                <p className={styles.cardDesc}>{cap.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Why MAKEIT4U (Bento Grid) ── */}
      <section id="about" className={styles.whySection}>
        <Container size="wide">
          <div className={styles.bentoGrid}>
            <div className={`${styles.bentoCard} ${styles.bentoWide} group`}>
              <div className={styles.bentoOverlay} aria-hidden="true" />
              <div className={styles.bentoGradient} aria-hidden="true" />
              <div className={styles.bentoContent}>
                <h3 className={styles.bentoTitle}>Precision at Scale</h3>
                <p className={styles.bentoDesc}>
                  We engineer robust digital architectures designed to handle
                  exponential growth without compromising performance.
                </p>
              </div>
            </div>
            <div className={`${styles.bentoCard} ${styles.bentoCenter}`}>
              <Icon icon={Rocket} size="xl" className={styles.bentoIcon} />
              <h3 className={styles.bentoCardTitle}>Rapid Execution</h3>
              <p className={styles.bentoCardDesc}>
                Agile methodologies tailored for speed to market.
              </p>
            </div>
            <div className={`${styles.bentoCard} ${styles.bentoCenter}`}>
              <Image
                src="/home/Premium Quality.svg"
                alt=""
                aria-hidden="true"
                width={48}
                height={42}
                unoptimized
                className={styles.premiumIcon}
              />
              <h3 className={styles.bentoCardTitle}>Premium Quality</h3>
              <p className={styles.bentoCardDesc}>
                Every pixel and line of code crafted with intent.
              </p>
            </div>
            <div className={`${styles.bentoCard} ${styles.bentoWide} group`}>
              <div className={styles.bentoGradientRight} aria-hidden="true" />
              <div className={styles.bentoContentWide}>
                <h3 className={styles.bentoTitle}>Native AI Integration</h3>
                <p className={styles.bentoDesc}>
                  Pioneering intelligent interfaces that adapt and evolve,
                  providing seamless automation within your ecosystem.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
