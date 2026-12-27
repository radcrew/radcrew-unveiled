import { engagementModels } from "./process";
import type { Sample } from "./sample";
import { services } from "./services";

export type EstimateOption = {
  value: string;
  label: string;
  hint?: string;
  /** The way of working this answer usually leads to, by its title in `process.ts`. */
  suggests?: (typeof engagementModels)[number]["title"];
};

export type EstimateStep = {
  id: "service" | "stage" | "platforms" | "features" | "timeline";
  question: string;
  help: string;
  /** Whether more than one option can be picked. */
  multiple: boolean;
  options: EstimateOption[];
};

/**
 * The questions the estimator asks, in order. It asks for no budget and shows no
 * price: RadCrew replies with a scoped estimate once an engineer has read the brief.
 */
export const estimateSteps: EstimateStep[] = [
  {
    id: "service",
    question: "What do you need?",
    help: "Pick the closest match. You can add detail at the end.",
    multiple: false,
    options: services.map((service) => ({ value: service.slug, label: service.title, hint: service.summary })),
  },
  {
    id: "stage",
    question: "Where is the product today?",
    help: "This tells us whether we start from a blank page or from your code.",
    multiple: false,
    options: [
      { value: "idea", label: "An idea", hint: "Nothing built yet", suggests: "Fixed-scope project" },
      { value: "prototype", label: "Designs or a prototype", hint: "Something to show, not yet in production", suggests: "Fixed-scope project" },
      { value: "live-growing", label: "Live and growing", hint: "Needs new features or more hands", suggests: "Team extension" },
      { value: "live-stuck", label: "Live but stuck", hint: "Stalled, slow or unreliable", suggests: "Product team" },
    ],
  },
  {
    id: "platforms",
    question: "Where should it run?",
    help: "Pick every platform that applies.",
    multiple: true,
    options: [
      { value: "web", label: "Web" },
      { value: "ios", label: "iOS" },
      { value: "android", label: "Android" },
      { value: "chain", label: "On-chain", hint: "Smart contracts or a dApp" },
      { value: "internal", label: "Internal tool", hint: "For your own team" },
      { value: "api", label: "API or backend only" },
    ],
  },
  {
    id: "features",
    question: "What does it need?",
    help: "Pick what you know about. Skip anything you are unsure of.",
    multiple: true,
    options: [
      { value: "accounts", label: "Sign-in and accounts" },
      { value: "payments", label: "Payments" },
      { value: "ai", label: "AI features", hint: "Chat, search, agents" },
      { value: "admin", label: "Admin dashboard" },
      { value: "integrations", label: "Integrations", hint: "With systems you already use" },
      { value: "realtime", label: "Real-time updates" },
      { value: "contracts", label: "Smart contracts" },
      { value: "analytics", label: "Analytics and reporting" },
    ],
  },
  {
    id: "timeline",
    question: "When do you want to start?",
    help: "A rough answer is fine.",
    multiple: false,
    options: [
      { value: "now", label: "As soon as possible" },
      { value: "1-3-months", label: "In the next 1 to 3 months" },
      { value: "3-6-months", label: "In 3 to 6 months" },
      { value: "exploring", label: "Just exploring" },
    ],
  },
];

/** What the estimator says happens after the brief is sent. */
export const estimateNextSteps: Sample & { steps: { title: string; detail: string }[] } = {
  sample: "Draft wording for what happens after a brief arrives; RadCrew to confirm it matches how they reply.",
  steps: [
    { title: "An engineer reads your brief", detail: "The engineer who would lead the work, not a salesperson." },
    { title: "A short call", detail: "We go through the brief together and ask what the form could not." },
    { title: "A scoped estimate", detail: "Scope, a suggested team and a price, so you can decide with real numbers." },
  ],
};
