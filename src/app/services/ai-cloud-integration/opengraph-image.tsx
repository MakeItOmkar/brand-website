import { renderSocialCard } from "@/lib/og";

export const alt =
  "AI Solutions & Neural Systems — MakeIT4u creative technology agency.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded social preview card for /services/ai-cloud-integration. */
export default function OpengraphImage() {
  return renderSocialCard({
    title: "AI Solutions",
    titleAccent: "& Neural Systems",
    pill: "Agents · RAG · Fine-Tuning",
    footerRight: "LLMs · MLOPS · GUARDRAILS",
  });
}
