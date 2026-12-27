import type { Sample } from "./sample";

export type Deliverable = { title: string; detail: string };
export type ServiceFaq = { question: string; answer: string };

/**
 * What a service's own page adds to its entry in `services.ts`. Keyed by the
 * service's slug; `service-pages.test.ts` checks every service has one, and that
 * every technology and project named here exists.
 */
export type ServicePage = Sample & {
  /** "What you get": the concrete things the engagement produces. */
  deliverables: Deliverable[];
  faqs: ServiceFaq[];
  /** Names from `technology.ts`, shown with their logos. */
  tech: string[];
  /** Slugs from `projects.ts` that used this service. */
  projects: string[];
};

const DRAFT_NOTE = "Draft service copy; replace the deliverables and questions with wording RadCrew has approved.";

export const servicePages: Record<string, ServicePage> = {
  "ai-products": {
    sample: DRAFT_NOTE,
    deliverables: [
      { title: "LLM features in your product", detail: "Chat, search, summarisation and drafting, built into the screens your users already use." },
      { title: "Retrieval over your data", detail: "Ingestion, chunking and ranking tuned on your documents, so answers cite what you actually hold." },
      { title: "Agents with tools", detail: "Multi-step workflows that call your APIs, with limits on what they can touch and a person in the loop where it matters." },
      { title: "Evaluation and guardrails", detail: "Test sets, regression checks and cost limits, so a model or prompt change never ships blind." },
    ],
    faqs: [
      { question: "Which models do you work with?", answer: "Whichever fits the job and the budget. We keep the model behind one interface so you can switch providers without a rewrite." },
      { question: "How do you stop an AI feature from making things up?", answer: "Answers are grounded in retrieved context, checked against an evaluation set before release, and the feature says so when it does not know." },
    ],
    tech: ["Python", "LangChain", "OpenAI", "PostgreSQL", "TypeScript"],
    projects: ["real-estate-consultant", "cryptopets"],
  },
  "web-platforms": {
    sample: DRAFT_NOTE,
    deliverables: [
      { title: "Product frontends", detail: "Fast, accessible React and Next.js interfaces, built from a design system rather than one-off screens." },
      { title: "APIs and services", detail: "Typed APIs, background jobs and integrations, split into services only where the load calls for it." },
      { title: "Cloud and delivery", detail: "Infrastructure as code, CI/CD and preview environments, so every change is tested before it reaches users." },
      { title: "Observability", detail: "Logs, metrics and alerts from day one, so problems show up on a dashboard before they reach support." },
    ],
    faqs: [
      { question: "Can you take over an existing platform?", answer: "Yes. Most of our web work starts in a codebase someone else wrote. We begin with a review and keep the platform running while we improve it." },
      { question: "Do you also design the product?", answer: "We build from your designs or work with your designer. For early products we can shape the interface with you from a design system." },
    ],
    tech: ["TypeScript", "React and Next.js", "Node.js and NestJS", "Django and Flask", "PostgreSQL", "Docker", "Kubernetes", "Vercel"],
    projects: ["real-estate-consultant", "forgeng", "meridian"],
  },
  "mobile-apps": {
    sample: DRAFT_NOTE,
    deliverables: [
      { title: "iOS and Android apps", detail: "Native or cross-platform, chosen by what the product needs rather than by habit." },
      { title: "Shared backend", detail: "One API for the web and mobile apps, so features ship to every platform together." },
      { title: "Store releases", detail: "Builds, signing, store listings and review, handled for you on every release." },
      { title: "Care after launch", detail: "Crash reporting, OS updates and staged rollouts, so the app stays healthy as devices change." },
    ],
    faqs: [
      { question: "Native or cross-platform?", answer: "Cross-platform suits most products and saves building the app twice. We recommend native when the app leans on device features or needs the last bit of performance." },
      { question: "Do you handle App Store and Google Play reviews?", answer: "Yes, from the first submission onwards, including the fixes a review asks for." },
    ],
    tech: ["Flutter", "TypeScript", "Node.js and NestJS", "GitHub Actions"],
    projects: ["cryptopets"],
  },
  blockchain: {
    sample: DRAFT_NOTE,
    deliverables: [
      { title: "Smart contracts", detail: "Contracts on EVM chains and Solana, written with tests and reviewed line by line before they hold funds." },
      { title: "Full-stack dApps", detail: "Wallet connection, signing flows and the web app around them, built for people new to Web3." },
      { title: "Indexing and data", detail: "Indexers and APIs that turn chain events into data your product can query quickly." },
      { title: "Launch support", detail: "Deployment scripts, upgrade paths and monitoring for the contracts once they are live." },
    ],
    faqs: [
      { question: "Which chains do you build on?", answer: "Ethereum and EVM chains, and Solana. We pick the chain with you based on fees, users and the ecosystem you need." },
      { question: "Do you audit contracts as well?", answer: "We review contracts line by line as part of the build, and can review contracts others wrote. For high-value launches we also recommend an independent audit firm." },
    ],
    tech: ["Solidity", "Rust", "Ethereum and EVM", "Solana", "WalletConnect"],
    projects: ["cryptopets"],
  },
  audits: {
    sample: DRAFT_NOTE,
    deliverables: [
      { title: "Architecture review", detail: "How the system is built, where it will break under growth, and what to change first." },
      { title: "Code and security review", detail: "A senior read of the code that matters most, including authentication, data handling and dependencies." },
      { title: "Contract review", detail: "A line-by-line review of smart contracts that hold funds, with each finding explained." },
      { title: "A prioritised fix list", detail: "Every finding ranked by risk and effort, so your team knows what to do on Monday." },
    ],
    faqs: [
      { question: "How long does an audit take?", answer: "It depends on the size of the system. We agree the scope and a fixed price before we start." },
      { question: "Can you fix what you find?", answer: "Yes, or your team can. The fix list is written so either works." },
    ],
    tech: ["TypeScript", "Python", "Solidity", "Rust", "Kubernetes"],
    projects: [],
  },
  "project-recovery": {
    sample: DRAFT_NOTE,
    deliverables: [
      { title: "A takeover plan", detail: "What is actually there, what works, what does not, and the shortest path to production." },
      { title: "Hardened AI-built apps", detail: "Apps generated with AI tools, made secure, tested and ready for real users." },
      { title: "Edge cases handled", detail: "The failure modes that stalled the project, found, fixed and covered by tests." },
      { title: "A clean hand-over", detail: "Documentation and a codebase your own team can carry on with, if that is the plan." },
    ],
    faqs: [
      { question: "Our previous team left. Can you start from their code?", answer: "Yes. That is where most recoveries begin. We read the code before we recommend keeping or replacing any of it." },
      { question: "Do we have to rewrite everything?", answer: "Rarely. We keep what works and replace what blocks the launch, and we tell you which is which before we start." },
    ],
    tech: ["TypeScript", "React and Next.js", "Node.js and NestJS", "Python", "Docker", "GitHub Actions"],
    projects: [],
  },
  mentoring: {
    sample: DRAFT_NOTE,
    deliverables: [
      { title: "Fractional CTO", detail: "A senior engineer in your architecture and hiring decisions, a few days a week." },
      { title: "Code review and pairing", detail: "Reviews and pairing sessions that raise the level of the whole team, not just one pull request." },
      { title: "Architecture decisions", detail: "Written decisions on the choices that are expensive to reverse, made with your team." },
      { title: "Hiring support", detail: "Interview loops and technical assessments for the engineers you bring on." },
    ],
    faqs: [
      { question: "How much time does mentoring take?", answer: "We agree a regular rhythm, from a weekly session to several days a week, and adjust it as the team grows." },
      { question: "Can a mentor also write code?", answer: "Yes. Pairing on real work is often the fastest way to pass on how we build." },
    ],
    tech: [],
    projects: ["forgeng"],
  },
};
