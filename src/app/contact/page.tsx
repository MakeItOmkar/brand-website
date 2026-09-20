import type { Metadata } from "next";
import { Clock, Mail } from "lucide-react";

import { ContactForm } from "@/components/forms/contact-form";
import { Icon } from "@/components/ui";
import { faqs, networkLinks } from "@/content/contact";
import { siteConfig } from "@/config/site";

import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Partner with visionary brands — reach out to start the conversation about your next digital product.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      {/* ── Ambient Background ── */}
      <div className={`${styles.ambientGlow} ${styles.ambientGlowTop}`} aria-hidden="true" />
      <div className={`${styles.ambientGlow} ${styles.ambientGlowBottom}`} aria-hidden="true" />

      {/* ── Main Canvas ── */}
      <div className={styles.mainCanvas}>
        {/* ── Hero ── */}
        <div className={styles.hero}>
          <h1 className={styles.heroTitle}>Let&apos;s Talk.</h1>
          <p className={styles.heroLead}>
            We partner with visionary brands to engineer the next generation
            of digital experiences. Reach out to start the conversation.
          </p>
        </div>

        {/* ── Split Layout ── */}
        <div className={styles.contactGrid}>
          {/* Left: Contact Info */}
          <div className={styles.infoCol}>
            <div className={styles.glassCard}>
              <h2 className={styles.cardTitle}>Start a Conversation</h2>
              <p className={styles.cardDesc}>
                Whether you have a fully formed RFP or just an inkling of an
                idea, our engineering and design teams are ready to explore
                the possibilities.
              </p>

              <div className={styles.infoRow}>
                <div className={styles.infoIcon}>
                  <Icon icon={Mail} size="sm" />
                </div>
                <div>
                  <h3 className={styles.infoLabel}>Direct Inquiry</h3>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className={styles.infoValue}
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className={styles.infoRow}>
                <div className={styles.infoIcon}>
                  <Icon icon={Clock} size="sm" />
                </div>
                <div>
                  <h3 className={styles.infoLabel}>Response Time</h3>
                  <p className={styles.infoValue}>Within 24 hours (Mon-Fri)</p>
                </div>
              </div>
            </div>

            <div className={styles.glassCard}>
              <h3 className={styles.networkHeading}>Global Network</h3>
              <div className={styles.networkRow}>
                {networkLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    aria-label={link.label}
                    className={styles.networkLink}
                  >
                    <Icon icon={link.icon} size="sm" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className={styles.formCard}>
            <ContactForm />
          </div>
        </div>

        {/* ── FAQ Section ── */}
        <section className={styles.faqSection} aria-label="Frequently asked questions">
          <div className={styles.faqHeader}>
            <h2 className={styles.faqTitle}>Common Inquiries</h2>
            <p className={styles.faqLead}>
              Quick answers to help you navigate our process.
            </p>
          </div>
          <div className={styles.faqGrid}>
            {faqs.map((faq) => (
              <div key={faq.question} className={styles.faqCard}>
                <div className={styles.faqIcon}>
                  <Icon icon={faq.icon} size="sm" />
                </div>
                <h3 className={styles.faqQuestion}>{faq.question}</h3>
                <p className={styles.faqAnswer}>{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
