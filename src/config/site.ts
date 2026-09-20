export const siteConfig = {
  name: "MakeIT4u",
  shortName: "MAKEIT4U",
  description: "A multidisciplinary digital agency delivering thoughtful, reliable client solutions.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://makeit4u.com",
  locale: "en_US",
  email: "hello@makeit4u.com",
} as const;
