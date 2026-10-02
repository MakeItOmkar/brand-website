import { renderSocialCard } from "@/lib/og";

export const alt =
  "Cloud Operations & Infrastructure — MakeIT4u creative technology agency.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded social preview card for /services/devops-infrastructure. */
export default function OpengraphImage() {
  return renderSocialCard({
    title: "DevOps &",
    titleAccent: "Infrastructure",
    pill: "Kubernetes · GitOps · FinOps",
    footerRight: "RESILIENCE · SCALE · COST",
  });
}
