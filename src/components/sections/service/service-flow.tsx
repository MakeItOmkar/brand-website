import type { ReactNode } from "react";

import styles from "./service-page.module.css";

interface ServiceFlowProps {
  children: ReactNode;
}

/** Vertical stack that spaces the numbered content sections. */
export function ServiceFlow({ children }: ServiceFlowProps) {
  return <div className={styles.flow}>{children}</div>;
}
