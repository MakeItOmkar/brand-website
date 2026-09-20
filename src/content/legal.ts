import type { LegalDocument } from "@/types";

export const legalDocuments: readonly LegalDocument[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    description:
      "How MAKEIT4U collects, uses, and protects information across our website and client engagements.",
    sections: [
      {
        heading: "Information we collect",
        body: [
          "We collect the information you provide directly — such as your name, email address, and project details when you submit an inquiry — and limited technical data such as anonymized usage analytics.",
          "We do not sell personal information, and we do not share it with third parties except where required to deliver a service or comply with the law.",
        ],
      },
      {
        heading: "How we use information",
        body: [
          "Information you submit is used to respond to inquiries, prepare proposals, and deliver contracted work. Aggregated, anonymized metrics help us improve the site.",
          "Inquiry correspondence is retained only as long as needed for the engagement or as required by law.",
        ],
      },
      {
        heading: "Your choices",
        body: [
          "You may request access to, correction of, or deletion of your personal information at any time by emailing hello@makeit4u.com.",
          "Disabling cookies in your browser will not prevent you from using this website.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    description:
      "The terms that govern use of this website and the engagement of MAKEIT4U services.",
    sections: [
      {
        heading: "Use of this website",
        body: [
          "This website is provided for informational purposes. You agree not to misuse it, attempt to disrupt its operation, or use its content without attribution.",
          "Content on this site — including case studies and imagery — is the property of MAKEIT4U or its clients and may not be reproduced without permission.",
        ],
      },
      {
        heading: "Engagements",
        body: [
          "Formal service engagements are governed by individually executed statements of work, which supersede any general terms presented here.",
          "Estimates shared through this website are non-binding until a statement of work is signed by both parties.",
        ],
      },
      {
        heading: "Liability",
        body: [
          "The website is provided \"as is\" without warranties of any kind. To the fullest extent permitted by law, MAKEIT4U is not liable for indirect or consequential damages arising from its use.",
        ],
      },
    ],
  },
];

export function getLegalDocument(slug: string): LegalDocument | undefined {
  return legalDocuments.find((doc) => doc.slug === slug);
}
