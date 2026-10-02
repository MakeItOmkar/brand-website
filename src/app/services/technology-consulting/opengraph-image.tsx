import { renderSocialCard } from "@/lib/og";

export const alt =
  "Technology Consulting — MakeIT4u creative technology agency.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded social preview card for /services/technology-consulting. */
export default function OpengraphImage() {
  return renderSocialCard({
    title: "Technology",
    titleAccent: "Consulting",
    pill: "Architecture · Diligence · Advisory",
    footerRight: "STRATEGY · ARCHITECTURE · LEADERSHIP",
  });
}
