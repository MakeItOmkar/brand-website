import { renderSocialCard } from "@/lib/og";

export const alt =
  "Mobile App Development — MakeIT4u creative technology agency.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Branded social preview card for /services/mobile-app-development. */
export default function OpengraphImage() {
  return renderSocialCard({
    title: "Mobile App",
    titleAccent: "Development",
    pill: "iOS · Android · React Native",
    footerRight: "NATIVE · CROSS-PLATFORM · OFFLINE-FIRST",
  });
}
