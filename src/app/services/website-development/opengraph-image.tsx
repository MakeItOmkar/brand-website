import { renderSocialCard } from "@/lib/og";

export const alt =
  "Website Development & Digital Flagships — MakeIT4u creative technology agency.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded social preview card for /services/website-development. */
export default function OpengraphImage() {
  return renderSocialCard({
    title: "Website Development",
    titleAccent: "& Flagships",
    pill: "Headless · Edge · WebGL",
    footerRight: "ENGINEERING · PERFORMANCE · CMS",
  });
}
