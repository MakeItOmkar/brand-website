import { ChevronDown } from "lucide-react";

import { Icon } from "@/components/ui";
import type { ServiceFaqContent, ServiceSectionMeta } from "@/types/service-page";

import styles from "./service-page.module.css";
import { ServiceSectionHeader } from "./service-section-header";

interface ServiceFaqProps {
  meta: ServiceSectionMeta;
  faqs: readonly ServiceFaqContent[];
  /** Anchor id for the section. Defaults to "faq". */
  id?: string;
}

/** Section 06 — native `<details>` FAQ accordion. */
export function ServiceFaq({ faqs, id = "faq", meta }: ServiceFaqProps) {
  return (
    <section id={id} className={styles.sectionBlock}>
      <ServiceSectionHeader
        number={meta.number}
        kicker={meta.kicker}
        title={meta.title}
      />

      <div className={styles.faqList}>
        {faqs.map((faq) => (
          <details key={faq.question} className={styles.faqItem}>
            <summary className={styles.faqSummary}>
              <span className={styles.faqQuestion}>{faq.question}</span>
              <Icon
                icon={ChevronDown}
                size="sm"
                className={styles.faqChevron}
              />
            </summary>
            <p className={styles.faqAnswer}>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
