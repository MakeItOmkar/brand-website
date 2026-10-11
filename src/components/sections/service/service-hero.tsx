import { ArrowRight } from "lucide-react";

import { Button, Icon } from "@/components/ui";
import type { ServiceHeroContent } from "@/types/service-page";

import styles from "./service-page.module.css";

type ServiceHeroProps = ServiceHeroContent;

/** Eyebrow, headline, lead paragraph and primary calls to action. */
export function ServiceHero({ actions, eyebrow, lead, title }: ServiceHeroProps) {
  return (
    <section className={styles.hero}>
      <span className={styles.heroEyebrow}>
        <span className={styles.heroDot} aria-hidden="true" />
        {eyebrow}
      </span>
      <h1 className={styles.heroTitle}>{title}</h1>
      <p className={styles.heroLead}>{lead}</p>
      <div className={styles.heroActions}>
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
    </section>
  );
}
