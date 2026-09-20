import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { Container, Icon } from "@/components/ui";
import { getServiceById, getServiceFocus, services } from "@/content/services";
import type { ServiceCategory } from "@/types/services";

import styles from "./page.module.css";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceById(slug);

  if (!service) return {};

  return {
    title: service.title,
    description: service.shortDescription,
    alternates: { canonical: `/services/${service.id}` },
    openGraph: {
      title: `${service.title} | MakeIT4u`,
      description: service.shortDescription,
      type: "website",
    },
  };
}

function ServiceDetail({ service }: { service: ServiceCategory }) {
  const ServiceIcon = service.icon;
  const related = services.filter((s) => s.id !== service.id).slice(0, 3);
  const focus = getServiceFocus(service);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroGlow} aria-hidden="true" />
        <Container size="wide" className={styles.heroInner}>
          <div className={styles.iconBox}>
            <Icon icon={ServiceIcon} size="xl" />
          </div>
          <h1 className={styles.heroTitle}>{service.title}</h1>
          <p className={styles.heroLead}>{service.shortDescription}</p>
        </Container>
      </section>

      <section className={styles.body}>
        <Container size="content">
          <p className={styles.overview}>{service.overview}</p>

          <h2 className={styles.sectionTitle}>What&apos;s included</h2>
          <ul className={styles.itemList}>
            {service.items.map((item) => (
              <li key={item.id} className={styles.item}>
                <span className={styles.itemCheck} aria-hidden="true">✓</span>
                <div>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  {item.description && (
                    <p className={styles.itemDesc}>{item.description}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {focus.length > 0 && (
            <div className={styles.focusRow}>
              {focus.map((value) => (
                <span key={value} className={styles.focusChip}>{value}</span>
              ))}
            </div>
          )}

          <div className={styles.ctaRow}>
            <Link href="/contact" className={styles.ctaPrimary}>
              Start a Project
              <Icon icon={ArrowRight} size="sm" />
            </Link>
            <Link href="/services" className={styles.ctaSecondary}>
              All Services
            </Link>
          </div>
        </Container>
      </section>

      <section className={styles.related} aria-label="Related services">
        <Container size="wide">
          <h2 className={styles.sectionTitle}>Related Services</h2>
          <div className={styles.relatedGrid}>
            {related.map((item) => {
              const RelatedIcon = item.icon;
              return (
                <Link
                  key={item.id}
                  href={`/services/${item.id}`}
                  className={styles.relatedCard}
                >
                  <Icon icon={RelatedIcon} size="lg" className={styles.relatedIcon} />
                  <h3 className={styles.relatedTitle}>{item.title}</h3>
                  <p className={styles.relatedDesc}>{item.shortDescription}</p>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceById(slug);

  if (!service) notFound();

  return <ServiceDetail service={service} />;
}
