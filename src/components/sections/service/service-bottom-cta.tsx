import { ArrowRight, Check } from "lucide-react";

import { Button, Icon } from "@/components/ui";
import type { ServiceCtaContent } from "@/types/service-page";

import styles from "./service-page.module.css";

type ServiceBottomCtaProps = ServiceCtaContent;

/** Bottom conversion banner with eyebrow, headline, actions and optional note. */
export function ServiceBottomCta({
  actions,
  body,
  eyebrow,
  note,
  title,
}: ServiceBottomCtaProps) {
  return (
    <section className={styles.bottomCta} aria-label="Start a project">
      <div className={styles.ctaGlow} aria-hidden="true" />

      <div className={styles.ctaContent}>
        <span className={styles.ctaEyebrow}>
          <span className={styles.ctaDot} aria-hidden="true" />
          {eyebrow}
        </span>
        <h2 className={styles.ctaTitle}>{title}</h2>
        <p className={styles.ctaBody}>{body}</p>

        <div className={styles.ctaActions}>
          {actions.map((action) => (
            <Button
              key={action.label}
              href={action.href}
              data-analytics-cta={
                action.href === "/contact" ? "service-contact" : undefined
              }
              variant={action.variant}
              radius="full"
              rightIcon={
                action.variant === "primary" ? (
                  <Icon icon={ArrowRight} size="sm" />
                ) : undefined
              }
            >
              {action.label}
            </Button>
          ))}
        </div>

        {note && (
          <p className={styles.ctaNote}>
            <Icon icon={Check} size="sm" />
            {note}
          </p>
        )}
      </div>
    </section>
  );
}
