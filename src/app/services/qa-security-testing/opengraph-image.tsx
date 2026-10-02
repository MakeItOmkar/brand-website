import { renderSocialCard } from "@/lib/og";

export const alt =
  "QA & Security Testing — MakeIT4u creative technology agency.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded social preview card for /services/qa-security-testing. */
export default function OpengraphImage() {
  return renderSocialCard({
    title: "QA & Security",
    titleAccent: "Testing",
    pill: "E2E · Load · Pen-Test",
    footerRight: "QUALITY · SECURITY · ACCESSIBILITY",
  });
}
