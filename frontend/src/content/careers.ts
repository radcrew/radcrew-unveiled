import { asSample, type Sample } from "./sample";

export const ROLE_TEAMS = ["Web3", "AI", "Product", "Infrastructure"] as const;
export const ROLE_TYPES = ["Full-time", "Contract"] as const;

export type RoleTeam = (typeof ROLE_TEAMS)[number];
export type RoleType = (typeof ROLE_TYPES)[number];

export type JobRole = Sample & {
  /** Used in the role's URL, `/careers/:slug`. */
  slug: string;
  title: string;
  team: RoleTeam;
  type: RoleType;
  location: string;
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
};

export const openRoles: JobRole[] = asSample<JobRole>("Sample role showing the careers layout; not an opening RadCrew has posted.", [

  {
    slug: "senior-smart-contract-engineer",
    title: "Senior Smart Contract Engineer (Solidity)",
    team: "Web3",
    type: "Full-time",
    location: "Remote",
    experience: "5+ years",
    summary:
      "You will design, build and review smart contracts for client products on Ethereum and other EVM chains. You will work directly with founders and product teams, own contracts from specification to mainnet, and review code that holds real funds.",
    responsibilities: [
      "Design and implement Solidity contracts for DeFi, NFT and payments products.",
      "Write unit, fuzz and invariant tests alongside the code.",
      "Review contracts written by clients and other teams, and write clear findings.",
      "Plan upgrade paths, deployments and monitoring for mainnet launches.",
      "Work with frontend and backend engineers to ship the whole product.",
    ],
    requirements: [
      "Five or more years of professional software engineering, with at least two writing Solidity.",
      "Contracts you have shipped to mainnet and can discuss in detail.",
      "A solid grasp of common vulnerabilities, gas behaviour and upgrade patterns.",
      "Clear written English and comfort working asynchronously.",
      "Good judgement about when a contract is not the right answer.",
    ],
    niceToHave: [
      "Solana programs written in Rust.",
      "Published audit findings or bug bounty reports.",
      "Experience with The Graph or other indexers.",
    ],
  },
  {
    slug: "solana-engineer",
    title: "Solana Engineer (Rust)",
    team: "Web3",
    type: "Contract",
    location: "Remote",
    experience: "4+ years",
    summary:
      "You will build Solana programs and the services around them for consumer and DeFi products, from account design through to mainnet, working with the engineers who own the rest of the stack.",
    responsibilities: [
      "Design account layouts and write Solana programs in Rust.",
      "Build the indexers and APIs that put on-chain state in front of users.",
      "Test programs against realistic load and adversarial input.",
      "Review pull requests from other engineers on the project.",
    ],
    requirements: [
      "Four or more years of professional engineering, including production Rust.",
      "At least one Solana program you shipped and can walk us through.",
      "A clear understanding of compute limits, rent and account security.",
      "Comfort working asynchronously across time zones.",
    ],
    niceToHave: ["EVM experience as well as Solana.", "Work with Helius or other RPC and indexing providers."],
  },
  {
    slug: "ai-engineer-llm-systems",
    title: "AI Engineer, LLM Systems",
    team: "AI",
    type: "Full-time",
    location: "Remote",
    experience: "4+ years",
    summary:
      "You will build AI features that ship inside real products: retrieval pipelines, agents and the evaluation and guardrails that keep them honest in production.",
    responsibilities: [
      "Design retrieval pipelines, from chunking and embeddings to ranking.",
      "Build agent workflows with clear tools, limits and fallbacks.",
      "Write evaluation sets and measure quality before and after each change.",
      "Work with product engineers to put the feature in front of users.",
    ],
    requirements: [
      "Four or more years of software engineering, with recent work on LLM-based features in production.",
      "Strong Python, and comfort reading TypeScript.",
      "A habit of measuring quality rather than judging it by eye.",
      "Clear written English.",
    ],
    niceToHave: ["Experience with LangGraph or a similar orchestration library.", "Fine-tuning experience with LoRA or QLoRA."],
  },
  {
    slug: "senior-full-stack-engineer",
    title: "Senior Full-Stack Engineer (TypeScript)",
    team: "Product",
    type: "Full-time",
    location: "Remote",
    experience: "6+ years",
    summary:
      "You will lead product builds end to end, from the data model and API to the interface people use every day, for clients who need senior judgement as much as code.",
    responsibilities: [
      "Own features from technical design to production.",
      "Build with React and Next.js on the frontend and Node.js or Python on the backend.",
      "Set up the tests, CI and monitoring that keep a product shippable.",
      "Help clients make sound architecture and scope decisions.",
    ],
    requirements: [
      "Six or more years of professional engineering across frontend and backend.",
      "Deep TypeScript and React experience.",
      "Products you have taken to production and supported afterwards.",
      "Comfort talking directly with founders and product owners.",
    ],
    niceToHave: ["React Native experience.", "Experience with PostgreSQL performance work."],
  },
  {
    slug: "platform-engineer",
    title: "Platform Engineer (Kubernetes)",
    team: "Infrastructure",
    type: "Contract",
    location: "Remote",
    experience: "5+ years",
    summary:
      "You will build and run the platforms our clients deploy on: Kubernetes clusters, CI/CD pipelines and the observability that tells everyone when something is wrong.",
    responsibilities: [
      "Design and operate Kubernetes environments for client products.",
      "Build CI/CD pipelines that keep deploys boring.",
      "Set up logging, metrics, tracing and the alerts that matter.",
      "Write runbooks so the people after you can operate what you built.",
    ],
    requirements: [
      "Five or more years in infrastructure or platform engineering.",
      "Production Kubernetes experience, including upgrades and incidents.",
      "Infrastructure as code with Terraform or a similar tool.",
      "Clear written English.",
    ],
    niceToHave: ["Go experience.", "Experience running blockchain nodes or indexers."],
  },
]);

export type Benefit = Sample & { title: string; detail: string };

export const benefits: Benefit[] = asSample<Benefit>("Sample benefit; not a commitment RadCrew has made.", [

  { title: "Remote work, flexible hours", detail: "Plan your week around deep work." },
  { title: "Hardware budget", detail: "The laptop and setup you need." },
  { title: "Learning budget", detail: "Courses, books and certifications." },
  { title: "Paid time off", detail: "Plus the public holidays where you live." },
  { title: "Conference travel", detail: "Go to the events that matter in your field." },
  { title: "Long-term engagements", detail: "Stay with a product long enough to see it grow." },
]);

/** The four facts at the top of the careers page. The role count follows `openRoles`. */
export const careerFacts: { title: string; detail: string }[] = [
  { title: "Fully remote", detail: "Work from where you do your best work." },
  { title: "Senior peers only", detail: "Everyone here has shipped to production." },
  { title: "Product work", detail: "Real products for real clients, not ticket queues." },
  { title: `${openRoles.length} open roles`, detail: "Across Web3, AI, product and infrastructure." },
];

export const reasons: { title: string; detail: string }[] = [
  {
    title: "Ownership from day one",
    detail: "You lead the technical decisions on your project and talk directly with the client.",
  },
  { title: "Colleagues you learn from", detail: "Every engineer is senior. Code review is a conversation between peers." },
  { title: "Products that ship", detail: "AI products, smart contracts and platforms that go to production and stay there." },
  { title: "Work you can talk about", detail: "Write about what you build, speak at conferences and contribute to open source." },
];

/** Which illustration a life-at-RadCrew card shows; the page maps each to its scene component. */
export type LifeScene = "pairing" | "focus" | "review";

export const life: { scene: LifeScene; title: string; detail: string }[] = [
  { scene: "pairing", title: "Pairing on the hard parts", detail: "Two senior heads on the problems that matter." },
  { scene: "focus", title: "Time for deep work", detail: "Most of the week is focused, uninterrupted work." },
  { scene: "review", title: "Reviews between peers", detail: "Code review is a conversation, not a gate." },
];

export const hiringSteps: { title: string; detail: string }[] = [
  { title: "Application", detail: "Send a link to your CV and to work you are proud of." },
  { title: "Intro call", detail: "A conversation with an engineer about your experience and what you want next." },
  { title: "Technical session", detail: "We pair on a realistic problem from our work. No whiteboard puzzles." },
  { title: "Meet the team", detail: "Meet the people you would work with, then we make an offer." },
];
