import { renderSocialCard } from "@/lib/og";

export const alt =
  "Custom Software Engineering — MakeIT4u creative technology agency.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded social preview card for /services/custom-software-engineering. */
export default function OpengraphImage() {
  return renderSocialCard({
    title: "Custom Software",
    titleAccent: "Engineering",
    pill: "Platforms · APIs · Integrations",
    footerRight: "BESPOKE · TYPED · OBSERVABLE",
  });
}
