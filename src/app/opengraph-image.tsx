import { renderSocialCard } from "@/lib/og";

export const alt = "MakeIT4u — Creative Technology Agency. You Imagine. We Make.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded social preview card for the site root. */
export default function OpengraphImage() {
  return renderSocialCard({
    title: "You Imagine.",
    titleAccent: "We Make.",
    footerRight: "STRATEGY · DESIGN · ENGINEERING",
  });
}
