import {
  Bug,
  Code,
  Headset,
  Lightbulb,
  PenTool,
  Rocket,
  TrendingUp,
} from "lucide-react";

import type { ProcessPhase } from "@/types";

/** Phases of the delivery timeline rendered on /process. */
export const phases: readonly ProcessPhase[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "We begin by deeply understanding your vision, market context, and technical requirements. This phase defines the true problem space.",
    reverse: false,
    active: true,
    meta: {
      from: "Idea Generation",
      to: "Requirements",
      icon: Lightbulb,
      iconSide: "left",
    },
  },
  {
    number: "02",
    title: "Design",
    description:
      "Translating requirements into tangible, intuitive interfaces. We craft high-fidelity prototypes focusing on user experience and brand aesthetic.",
    reverse: true,
    meta: {
      from: "Wireframes",
      to: "UI/UX",
      icon: PenTool,
      iconSide: "right",
    },
  },
  {
    number: "03",
    title: "Build",
    description:
      "Our engineering team brings designs to life using modern, scalable architectures. We write clean, performant code ready for the future.",
    reverse: false,
    meta: {
      from: "Frontend",
      to: "Backend Systems",
      icon: Code,
      iconSide: "left",
    },
  },
  {
    number: "04",
    title: "Test",
    description:
      "Rigorous QA processes ensure everything works flawlessly. From automated unit tests to manual usability checks across devices.",
    reverse: true,
    meta: {
      from: "QA Automation",
      to: "Bug Fixes",
      icon: Bug,
      iconSide: "right",
    },
  },
  {
    number: "05",
    title: "Launch",
    description:
      "Deployment to production environments. We handle the complex orchestration of making your product live to the world securely.",
    reverse: false,
    meta: {
      from: "Deployment",
      to: "Go Live",
      icon: Rocket,
      iconSide: "left",
    },
  },
  {
    number: "06",
    title: "Growth",
    description:
      "Post-launch analysis and iterative improvements. We monitor analytics to optimize conversion rates and user engagement.",
    reverse: true,
    meta: {
      from: "Analytics",
      to: "Optimization",
      icon: TrendingUp,
      iconSide: "right",
    },
  },
  {
    number: "07",
    title: "Support",
    description:
      "Ongoing maintenance and feature expansion. We remain your technical partners to ensure the product scales with your business.",
    reverse: false,
    meta: {
      from: "Maintenance",
      to: "Scaling",
      icon: Headset,
      iconSide: "left",
    },
  },
];
