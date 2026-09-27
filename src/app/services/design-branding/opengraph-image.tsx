import { renderSocialCard } from "@/lib/og";

export const alt =
  "Design & Branding — MakeIT4u creative technology agency.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded social preview card for /services/design-branding. */
export default function OpengraphImage() {
  return renderSocialCard({
    title: "Design & Branding",
    titleAccent: "& UI/UX Systems",
    pill: "Identity · Tokens · Interface",
    footerRight: "SYSTEMS · PROTOTYPES · MOTION",
  });
}
