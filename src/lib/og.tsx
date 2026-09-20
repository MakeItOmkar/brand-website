import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 } as const;
export const ogContentType = "image/png";

/** Brand fonts, read at build time (OFL-licensed TTFs in src/fonts). */
const mediumFont = await readFile(
  join(process.cwd(), "src/fonts/PlusJakartaSans-Medium.ttf"),
);

const extraBoldFont = await readFile(
  join(process.cwd(), "src/fonts/PlusJakartaSans-ExtraBold.ttf"),
);

const fonts = [
  { name: "PlusJakartaSans", data: mediumFont, weight: 500 as const, style: "normal" as const },
  { name: "PlusJakartaSans", data: extraBoldFont, weight: 800 as const, style: "normal" as const },
];

interface SocialCardOptions {
  /** Headline; the optional accent part is rendered with the brand gradient. */
  title: string;
  titleAccent?: string;
  /** Text inside the pill under the headline. */
  pill?: string;
  /** Right-hand footer label, e.g. "EXPLORE SERVICE". */
  footerRight?: string;
}

/**
 * Shared neo-noir social preview card (1200x630) used by every
 * opengraph-image route. Prerendered to PNG at build time.
 */
export function renderSocialCard({
  title,
  titleAccent,
  pill = "Creative × Technology × Digital",
  footerRight = "STRATEGY · DESIGN · ENGINEERING",
}: SocialCardOptions) {
  const fullTitle = `${title}${titleAccent ?? ""}`;
  const titleSize = fullTitle.length > 16 ? 68 : 88;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          backgroundColor: "#050505",
          color: "#e4e1e6",
          fontFamily: "PlusJakartaSans",
          position: "relative",
        }}
      >
        {/* Ambient glow */}
        <div
          style={{
            position: "absolute",
            top: -320,
            left: 150,
            width: 900,
            height: 900,
            borderRadius: 9999,
            display: "flex",
            background:
              "radial-gradient(circle, rgba(208, 188, 255, 0.16) 0%, rgba(5, 5, 5, 0) 70%)",
          }}
        />
        {/* Inner frame */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            right: 28,
            bottom: 28,
            display: "flex",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: 24,
          }}
        />

        {/* Top row: wordmark + descriptor */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: "-0.02em",
              color: "#d0bcff",
            }}
          >
            MAKEIT4U
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              fontWeight: 500,
              letterSpacing: "0.2em",
              color: "#cbc3d7",
            }}
          >
            CREATIVE TECHNOLOGY AGENCY
          </div>
        </div>

        {/* Center: headline + tagline pill */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 960,
              justifyContent: "center",
              textAlign: "center",
              fontSize: titleSize,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              flexWrap: "wrap",
            }}
          >
            <span style={{ display: "flex", color: "#e4e1e6" }}>
              {title}
              {titleAccent ? "\u00a0" : ""}
            </span>
            {titleAccent && (
              <span
                style={{
                  display: "flex",
                  background:
                    "linear-gradient(135deg, #d0bcff 0%, #6d3bd7 100%)",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {titleAccent}
              </span>
            )}
          </div>
          <div
            style={{
              display: "flex",
              padding: "14px 36px",
              borderRadius: 9999,
              border: "1px solid rgba(208, 188, 255, 0.25)",
              backgroundColor: "rgba(208, 188, 255, 0.06)",
              color: "#d0bcff",
              fontSize: 26,
              fontWeight: 500,
              letterSpacing: "0.1em",
            }}
          >
            {pill}
          </div>
        </div>

        {/* Bottom row: domain + call to action */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#cbc3d7",
            fontSize: 24,
            fontWeight: 500,
          }}
        >
          <div style={{ display: "flex" }}>makeit4u.com</div>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: "0.15em",
            }}
          >
            {footerRight}
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts },
  );
}
