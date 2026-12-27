import type { Sample } from "./sample";

/** A headline whose last words are set in the accent serif. */
export type Headline = { lead: string; accent: string };

const DRAFT_NOTE = "Draft wording from the hero prototype; replace with copy RadCrew has approved.";

/**
 * RadCrew's own words about itself: the first screen of the home page, the crew and
 * agents story under it, and the "Who we are" paragraph. Every claim here must be one
 * the team can back up on a call.
 */
export const heroCopy: Sample & {
  eyebrow: { lead: string; name: string };
  headline: Headline;
  lede: string;
  /** What we build, as short chips under the calls to action. */
  stacks: readonly string[];
} = {
  sample: DRAFT_NOTE,
  eyebrow: { lead: "RadCrew is short for", name: "Radical Crew" },
  headline: { lead: "Software at", accent: "rocket speed." },
  lede: "Senior engineers and AI agents, flying as one crew. We take products from idea to launch, and keep them climbing.",
  stacks: ["AI and agents", "Full-stack web", "Blockchain", "iOS", "Android"],
};

export type CrewStep = { title: string; detail: string };

/** The core idea under the hero: senior engineers in command, AI agents doing the miles between. */
export const crewCopy: Sample & {
  eyebrow: string;
  headline: Headline;
  lede: string;
  steps: CrewStep[];
  launch: { headline: Headline; lede: string };
} = {
  sample: DRAFT_NOTE,
  eyebrow: "How we fly",
  headline: { lead: "Our crew sets the course.", accent: "AI agents fly it." },
  lede: "Lead engineers own the plan, the architecture and every call that matters. Agents take the repetitive miles in between, so each release lands sooner and reviewed.",
  steps: [
    { title: "Plan", detail: "Scope, architecture, milestones" },
    { title: "Build", detail: "Small, reviewed increments" },
    { title: "Test", detail: "Automated checks on every change" },
    { title: "Deploy", detail: "Release, monitor, iterate" },
  ],
  launch: {
    headline: { lead: "Ship the first version fast.", accent: "Keep it climbing." },
    lede: "The engineers who plan your product are the ones who build it, launch it and scale it. No hand-offs between teams.",
  },
};

export const aboutCopy = {
  lead: "RadCrew is a team of veteran lead and staff engineers. The people you meet on the first call are the people who build your product.",
  /** Shown dimmer after the lead. */
  tail: "We ship new products, rescue the ones that stalled, and mentor your team through the edge cases.",
};
