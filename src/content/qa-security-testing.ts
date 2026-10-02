import {
  Accessibility,
  FlaskConical,
  Gauge,
  Network,
  Send,
  ShieldCheck,
  Smartphone,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/** Breadcrumb chain rendered above the hero. */
export const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  {
    label: "QA & Security Testing",
    href: "/services/qa-security-testing",
  },
] as const;

/** Availability status pill content. */
export const availability = "Accepting new QA engagements for Q4";

/** Hero copy + calls to action. */
export interface HeroAction {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export const hero = {
  eyebrow: "QA & Security",
  title: "Q & A Testing & Automated Quality Engineering",
  lead: "We engineer deterministic quality gates that validate functional integrity, performance, and security before a single byte reaches production — so every release ships with evidence, not hope.",
  actions: [
    { label: "Start a Project", href: "/contact", variant: "primary" },
    {
      label: "Explore Capabilities",
      href: "#capabilities",
      variant: "secondary",
    },
  ] satisfies readonly HeroAction[],
} as const;

/** Key metrics strip. */
export interface MetricCard {
  label: string;
  value: string;
  description: string;
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const metrics: readonly MetricCard[] = [
  {
    label: "Automated Coverage",
    value: "99.8%",
    description: "Zero critical untracked branches.",
    tone: "primary",
  },
  {
    label: "Production Fatalities",
    value: "0",
    description: "Zero sev-1 rollback events.",
    tone: "secondary",
  },
  {
    label: "Device Matrix",
    value: "100+",
    description: "Real browsers & mobile OEM targets.",
    tone: "primary",
  },
  {
    label: "Delivery Velocity",
    value: "60%",
    description: "Faster CI/CD sign-off turnaround.",
    tone: "secondary",
  },
];

/** Section 01 — overview narrative + telemetry visual. */
export const overview = {
  number: "01",
  kicker: "Overview",
  title: "Precision Assurance Engineered for Bulletproof Deployments",
  body: [
    "Modern cloud architectures, asynchronous distributed microservices, and dynamic front-ends cannot rely on manual, post-hoc spot checks. MAKEIT4U treats Quality Assurance as high-octane engineering: writing code to rigorously test code, establishing reproducible test states, and orchestrating deterministic pipeline gates that validate functional integrity before a single client byte transfers.",
    "Every suite is built to survive refactors — decoupled from fragile selectors, wired into your pipelines, and continuously reporting, so confidence scales alongside the product instead of eroding with it.",
  ],
} as const;

/** Section 01 telemetry figure copy. */
export const telemetry = {
  filename: "test-telemetry.tsx",
  badge: "LIVE",
  title: "Automated Test Telemetry",
  stats: [
    { label: "Suite Runtime", value: "4m 12s" },
    { label: "Pass Rate", value: "99.8%" },
    { label: "Flake Rate", value: "0.3%" },
  ],
  gaugeValue: "0",
  gaugeCaption: "Critical defects escaping to production",
} as const;

/** Section 02 — capability cards. */
export interface CapabilityCard {
  title: string;
  description: string;
  icon: LucideIcon;
  tone: "primary" | "secondary" | "accent" | "neutral";
  bulletItems: readonly string[];
}

export const capabilitiesSection = {
  number: "02",
  kicker: "Capabilities Grid",
  title: "Comprehensive Testing Infrastructure",
  lead: "Full-spectrum automated quality engineering spanning functional, performance, cross-device, API, security, and accessibility assurance.",
} as const;

export const capabilities: readonly CapabilityCard[] = [
  {
    title: "Automated E2E Testing",
    description:
      "Hardened Playwright, Cypress, and Selenium execution scripts. We mirror user journeys, click-paths, and state management logic integrated natively into your pull-request workflows.",
    icon: FlaskConical,
    tone: "primary",
    bulletItems: ["Playwright", "Cypress", "Selenium"],
  },
  {
    title: "Load & Performance Stress",
    description:
      "Synthetic traffic simulation through k6 and JMeter. We map memory leaks, identify thread starvation, and pinpoint database latency bottlenecks long before peak traffic spikes.",
    icon: Gauge,
    tone: "secondary",
    bulletItems: ["k6", "JMeter", "Throughput"],
  },
  {
    title: "Mobile & Cross-Browser",
    description:
      "Comprehensive device-cloud validation via BrowserStack and physical testing labs. Guaranteed parity across iOS WebKit, Android Blink, desktop Chromium, and Safari engines.",
    icon: Smartphone,
    tone: "accent",
    bulletItems: ["BrowserStack", "Device Cloud", "Cross-Browser"],
  },
  {
    title: "API & Integration Testing",
    description:
      "Schema contract validation, payload boundary analysis, mock server sandboxes, and GraphQL query stress testing ensuring zero regression between frontend clients and backing APIs.",
    icon: Network,
    tone: "primary",
    bulletItems: ["Schema", "Mock Servers", "GraphQL"],
  },
  {
    title: "Security & Penetration Scans",
    description:
      "OWASP Top 10 mitigation routines, SQL injection traps, Cross-Site Scripting (XSS) prevention, and authorization bypass probing to immunize your code against exploits.",
    icon: ShieldCheck,
    tone: "secondary",
    bulletItems: ["OWASP", "XSS", "Injection"],
  },
  {
    title: "Accessibility & Compliance",
    description:
      "Strict WCAG 2.1 AA/AAA validation. Screen-reader walkthroughs (NVDA, VoiceOver), keyboard focus trap audits, and contrast threshold enforcement for universal access.",
    icon: Accessibility,
    tone: "accent",
    bulletItems: ["WCAG 2.1", "NVDA", "VoiceOver"],
  },
];

/** Section 03 — device lab & coverage matrix. */
export interface MatrixRow {
  platform: string;
  engine: string;
  coverage: string;
  status: string;
}

export const labSection = {
  number: "03",
  kicker: "Lab Environment",
  title: "Physical Device Lab & Virtual Target Clusters",
  overlay: {
    title: "Matrix Coverage Range",
    body: "Continuous real-time sanity checking across iOS 15–18, Android 12–15, and evergreen desktop Chrome, Firefox, Safari, and Edge engines.",
  },
  columns: ["Platform", "Engine / Runtime", "Coverage", "Status"],
  rows: [
    {
      platform: "Desktop Browsers",
      engine: "Chromium · WebKit · Gecko",
      coverage: "Evergreen engines",
      status: "VERIFIED",
    },
    {
      platform: "iOS WebKit",
      engine: "iOS 15 — iOS 18",
      coverage: "24 device targets",
      status: "VERIFIED",
    },
    {
      platform: "Android Blink",
      engine: "Android 12 — Android 15",
      coverage: "38 OEM handsets",
      status: "VERIFIED",
    },
    {
      platform: "Native Mobile Apps",
      engine: "Physical testing lab",
      coverage: "60+ devices",
      status: "VERIFIED",
    },
  ] satisfies readonly MatrixRow[],
} as const;

/** Section 04 — tooling stack. */
export interface ToolCard {
  name: string;
  category: string;
  icon: LucideIcon;
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const toolingSection = {
  number: "04",
  kicker: "Tooling Stack",
  title: "Industry-Grade QA Tooling",
  lead: "A battle-tested toolchain spanning end-to-end automation, load simulation, real-device cloud testing, API contracts, security scanning, and accessibility audits.",
} as const;

export const tooling: readonly ToolCard[] = [
  { name: "Playwright", category: "Automated E2E Framework", icon: Workflow, tone: "primary" },
  { name: "k6", category: "Load & Performance", icon: Gauge, tone: "secondary" },
  { name: "BrowserStack", category: "Real-Device Cloud", icon: Smartphone, tone: "accent" },
  { name: "Postman", category: "API Contract Testing", icon: Send, tone: "primary" },
  { name: "OWASP ZAP", category: "Security Scanning", icon: ShieldCheck, tone: "secondary" },
  { name: "Axe DevTools", category: "Accessibility Audits", icon: Accessibility, tone: "accent" },
];

/** Section 05 — 4-phase testing lifecycle. */
export interface ProcessPhase {
  number: string;
  timeframe: string;
  title: string;
  description: string;
  tags: readonly string[];
  tone: "primary" | "secondary" | "accent" | "neutral";
}

export const processSection = {
  number: "05",
  kicker: "4-Phase Testing Lifecycle",
  title: "The 4-Phase Testing Lifecycle",
  lead: "A structured, engineering-led methodology that moves from coverage strategy to continuous sign-off without slowing delivery.",
} as const;

export const processPhases: readonly ProcessPhase[] = [
  {
    number: "01",
    timeframe: "Weeks 1",
    title: "Test Strategy & Coverage Analysis",
    description:
      "We perform an architectural audit of your user journeys, data pipelines, third-party hooks, and state trees. We define key risk boundaries and architect a customized coverage roadmap.",
    tags: ["Architecture Audit"],
    tone: "primary",
  },
  {
    number: "02",
    timeframe: "Weeks 2–4",
    title: "Automated Test Script Development",
    description:
      "Our QA engineers draft modular, maintainable test frameworks using the Page Object Model (POM). Tests are decoupled from fragile DOM selectors to guarantee long-term stability.",
    tags: ["Page Object Model"],
    tone: "secondary",
  },
  {
    number: "03",
    timeframe: "Weeks 5–6",
    title: "Continuous Integration Pipeline Integration",
    description:
      "Wiring test suites into your GitHub Actions, GitLab CI, or Bitbucket pipelines. We configure parallel test shard runners, containerized test environments, and automated blocker gates.",
    tags: ["CI Shard Runners"],
    tone: "accent",
  },
  {
    number: "04",
    timeframe: "Continuous",
    title: "Real-time Defect Tracking & Sign-off Reports",
    description:
      "Integration with Jira, Linear, and Slack. Every failure generates video recordings, network HAR logs, console stacks, and exact reproduction steps for rapid developer remediation.",
    tags: ["Jira · Linear · Slack"],
    tone: "neutral",
  },
];

/** Section 06 — deliverables. */
export interface DeliverableCard {
  title: string;
  description: string;
}

export const deliverablesSection = {
  number: "06",
  kicker: "Deliverables Checklist",
  title: "What You Take to Production",
  lead: "Every engagement concludes with comprehensive test assets, robust documentation, and unconditional ownership of the suite.",
} as const;

export const deliverables: readonly DeliverableCard[] = [
  {
    title: "Automated Regression Suite",
    description: "Versioned, maintainable end-to-end and integration test coverage.",
  },
  {
    title: "Cross-Device Coverage Matrix",
    description: "Documented browser, OS, and real-device validation results.",
  },
  {
    title: "CI/CD Quality Gate Configuration",
    description: "Pipeline definitions with parallel runners and blocker thresholds.",
  },
  {
    title: "Security & Penetration Report",
    description: "OWASP-mapped findings with remediation evidence and severity.",
  },
  {
    title: "Accessibility (WCAG 2.1) Audit",
    description: "Screen-reader, focus, and contrast conformance documentation.",
  },
  {
    title: "Defect Tracking Playbook",
    description: "Reproduction standards and triage workflow for your developers.",
  },
];

/** Section 07 — FAQs. */
export interface FaqItem {
  question: string;
  answer: string;
}

export const faqSection = {
  number: "07",
  kicker: "FAQ Accordion",
  title: "Frequently Asked Questions",
} as const;

export const faqs: readonly FaqItem[] = [
  {
    question: "How do you ensure automated tests stay reliable as the application evolves?",
    answer:
      "We build suites around the Page Object Model and stable, semantic selectors rather than brittle DOM paths. When the UI shifts, only the page objects change — the test logic stays intact. We also monitor flake rate continuously and quarantine unstable tests before they erode trust in the pipeline.",
  },
  {
    question: "Do you integrate automated suites into our existing CI/CD pipelines?",
    answer:
      "Yes. We wire suites into GitHub Actions, GitLab CI, or Bitbucket with parallel shard runners and containerized environments, then configure automated blocker gates so failing tests stop a release before it reaches production.",
  },
  {
    question: "Can you test legacy or undocumented systems?",
    answer:
      "Yes. We start with an exploratory audit to map undocumented behavior, capture contracts from observed traffic, and establish a regression baseline — then codify it into a maintainable automated suite.",
  },
  {
    question: "What is included in your security & penetration testing?",
    answer:
      "OWASP Top 10 coverage including injection traps, XSS prevention, and authorization bypass probing, plus dependency and container scanning. Every finding ships with severity, reproduction steps, and remediation guidance.",
  },
];

/** Bottom conversion CTA. */
export const bottomCta = {
  eyebrow: "Ready to ship with confidence?",
  title: "Ship Every Release with Bulletproof Confidence",
  body: "Hand us your riskiest surfaces. We'll return a hardened, always-on test suite and the evidence your team needs to deploy without fear.",
  actions: [
    { label: "Book a Discovery Call", href: "/contact", variant: "primary" },
    { label: "View Our Work", href: "/work", variant: "secondary" },
  ] satisfies readonly HeroAction[],
} as const;
