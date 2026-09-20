import { Box, Globe, Handshake, Mail, Workflow } from "lucide-react";

import type { Faq, SelectOption } from "@/types";

export const serviceOptions: readonly SelectOption[] = [
  { value: "creative", label: "Creative Design" },
  { value: "engineering", label: "Engineering" },
  { value: "ai", label: "AI Integration" },
  { value: "strategy", label: "Strategy" },
];

export const budgetOptions: readonly SelectOption[] = [
  { value: "50k", label: "< $50k" },
  { value: "50-100k", label: "$50k - $100k" },
  { value: "100-250k", label: "$100k - $250k" },
  { value: "250k+", label: "$250k+" },
];

/** Resolvable contact channels (external placeholders were removed). */
export const networkLinks = [
  { icon: Globe, label: "Website", href: "https://makeit4u.com" },
  { icon: Mail, label: "Email", href: "mailto:hello@makeit4u.com" },
] as const;

export const faqs: readonly Faq[] = [
  {
    icon: Workflow,
    question: "What is a typical timeline?",
    answer:
      "Most primary phase engagements run 8-12 weeks, depending on complexity. We structure delivery in iterative two-week sprints.",
  },
  {
    icon: Handshake,
    question: "Do you take equity?",
    answer:
      "We operate primarily on a fee-for-service model. For select, highly aligned seed-stage ventures, we occasionally explore hybrid compensation models.",
  },
  {
    icon: Box,
    question: "What is your tech stack?",
    answer:
      "We are stack-agnostic but deeply fluent in modern ecosystems (React, Node, Python) and emerging tech (WebGL, Three.js, LLM integration).",
  },
];
