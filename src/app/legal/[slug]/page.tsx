import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getLegalDocument, legalDocuments } from "@/content/legal";

import styles from "./page.module.css";

interface LegalPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return legalDocuments.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: LegalPageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc = getLegalDocument(slug);

  if (!doc) return {};

  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `/legal/${doc.slug}` },
    robots: { index: true, follow: true },
  };
}

export default async function LegalPage({ params }: LegalPageProps) {
  const { slug } = await params;
  const doc = getLegalDocument(slug);

  if (!doc) notFound();

  return (
    <div className={styles.page}>
      <div className={styles.inner}>
        <h1 className={styles.title}>{doc.title}</h1>
        <p className={styles.updated}>Last updated: September 2026</p>
        <p className={styles.description}>{doc.description}</p>

        {doc.sections.map((section) => (
          <section key={section.heading} className={styles.section}>
            <h2 className={styles.sectionTitle}>{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
          </section>
        ))}

        <p className={styles.contactNote}>
          Questions about this policy?{" "}
          <Link href="/contact" className={styles.contactLink}>
            Contact us
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
