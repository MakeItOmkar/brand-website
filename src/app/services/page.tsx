import type { Metadata } from "next";
import Link from "next/link";

import { Container, Icon } from "@/components/ui";
import { services } from "@/content/services";

import styles from "./services.module.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "End-to-end creative and engineering capabilities — design, web development, QA, cloud operations, AI solutions, and more.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroDecorLine} aria-hidden="true" />
        <div className={styles.heroGlow} aria-hidden="true" />
        <Container size="wide" className={styles.heroInner}>
          <h1 className={styles.heroTitle}>
            Everything You Need to{" "}
            <span>Build Digital.</span>
          </h1>
          <p className={styles.heroLead}>
            End-to-end creative and engineering capabilities designed to
            accelerate your digital transformation and establish market
            dominance.
          </p>
        </Container>
      </section>

      {/* ── Services Grid ── */}
      <section className={styles.servicesSection} aria-label="Service categories">
        <Container size="wide">
          <div className={`${styles.servicesGrid} motion-stagger`}>
            {services.map((service, i) => {
              const ServiceIcon = service.icon;
              const number = String(i + 1).padStart(2, "0");
              return (
                <div
                  key={service.id}
                  className={`${styles.serviceCard} group`}
                  style={{ "--stagger-index": i } as React.CSSProperties}
                >
                  {/* Corner accents */}
                  <div className={styles.cardAccentTop} aria-hidden="true" />
                  <div className={styles.cardAccentLeft} aria-hidden="true" />

                  <div className={styles.cardLayout}>
                    <div className={styles.iconBox}>
                      <Icon
                        icon={ServiceIcon}
                        size="lg"
                        className={styles.iconBoxIcon}
                      />
                    </div>

                    <div className={styles.cardContent}>
                      <div className={styles.cardHeader}>
                        <h2 className={styles.cardTitle}>{service.title}</h2>
                        <span className={styles.cardNumber} aria-hidden="true">
                          {number}
                        </span>
                      </div>

                      <p className={styles.cardDesc}>{service.shortDescription}</p>

                      <ul className={styles.cardItems}>
                        {service.items.map((item) => (
                          <li key={item.id} className={styles.cardItem}>
                            <span
                              className={styles.cardCheck}
                              aria-hidden="true"
                            >
                              ✓
                            </span>
                            <span>{item.title}</span>
                          </li>
                        ))}
                      </ul>

                      {service.cta && (
                        <Link
                          href={service.cta.href}
                          className={styles.cardCta}
                        >
                          {service.cta.label}
                          <span
                            className={styles.cardCtaArrow}
                            aria-hidden="true"
                          >
                            →
                          </span>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}
