import type { Sample } from "./sample";

export type CaseFact = { label: string; value: string };
export type CasePoint = { title: string; detail: string };
/** A feature, optionally shown with one of the project's screenshots, by its index in `images`. */
export type CaseFeature = CasePoint & { image?: number };

/**
 * The case study for a project, keyed by its slug in `projects.ts`. Every fact
 * here comes from the project's own repository; `case-studies.test.ts` checks
 * each project has one and every screenshot index exists. No metric appears
 * that the project has not measured.
 */
export type CaseStudy = Sample & {
  facts: CaseFact[];
  link?: { label: string; href: string };
  challenge: string;
  approach: CasePoint[];
  features: CaseFeature[];
  stack: { layer: string; items: string[] }[];
  outcome: string;
};

const fromReadme = (repo: string) =>
  `Drafted from the ${repo} repository README; RadCrew to confirm the wording before launch.`;

export const caseStudies: Record<string, CaseStudy> = {
  "real-estate-consultant": {
    sample: fromReadme("real-estate-consultant"),
    facts: [
      { label: "Industry", value: "Commercial real estate" },
      { label: "Platform", value: "Web app and MCP server" },
      { label: "Stage", value: "MVP" },
    ],
    challenge:
      "Commercial property search means reading hundreds of listings against a brief that changes as the conversation goes on, then writing to each broker. The product had to do the reading and the drafting, while a person stays in charge of every message that leaves.",
    approach: [
      { title: "Two ways to say what you need", detail: "A step-by-step form for people who know their criteria, and a chat for people who would rather describe them. Both end in the same structured brief." },
      { title: "Ingestion behind one interface", detail: "Each listing source is its own connector behind FastAPI, so a new source does not touch ranking or the UI." },
      { title: "Drafts, never auto-send", detail: "The model writes broker outreach; a person reviews and sends it. Nothing goes out on its own." },
      { title: "Models routed per call site", detail: "Intake, fit summaries and outreach can each use a different model, switched by configuration rather than code." },
    ],
    features: [
      { title: "Search by form or by chat", detail: "Intake that turns either route into the same structured criteria.", image: 3 },
      { title: "Listings ranked by fit", detail: "Every listing scored against the brief, with the reasons shown beside it.", image: 1 },
      { title: "Draft broker outreach", detail: "A first message for each shortlisted property, ready for a person to edit and send.", image: 6 },
      { title: "Saved searches and watchlists", detail: "Searches to come back to, and a watchlist for the properties that matter.", image: 0 },
    ],
    stack: [
      { layer: "Frontend", items: ["Next.js"] },
      { layer: "Backend", items: ["FastAPI", "Python"] },
      { layer: "Data and auth", items: ["Supabase", "PostgreSQL", "AWS Cognito"] },
      { layer: "AI", items: ["OpenRouter", "Hugging Face", "AWS Bedrock (optional)", "MCP adapter"] },
    ],
    outcome:
      "A working MVP covering intake, ingestion, ranking, watchlists and outreach drafts, with an MCP adapter that lets AI tools such as Cursor and Claude Desktop search listings and draft outreach directly.",
  },
  cryptopets: {
    sample: fromReadme("cryptopets"),
    facts: [
      { label: "Industry", value: "Gaming and Web3" },
      { label: "Platforms", value: "Web, iOS and Android" },
      { label: "Chains", value: "Ethereum and Solana" },
    ],
    link: { label: "Play the live demo", href: "https://cryptopets.vercel.app" },
    challenge:
      "A battle game on-chain has a trust problem: if a server decides who wins, players have to take its word for it. CryptoPets needed battles that are fast to play, yet provably fair, on two chains with very different programming models.",
    approach: [
      { title: "Battles anyone can replay", detail: "Outcomes come from a committed random beacon and are published as signed receipts. A standalone verifier replays any receipt against the open battle protocol." },
      { title: "Art from on-chain DNA", detail: "Each pet's look is generated from its DNA on-chain, so the art belongs to the pet rather than to a server's database." },
      { title: "One indexer, one source of truth", detail: "A Go indexer is the only writer of the pet roster across both chains, so the apps never disagree about who owns what." },
      { title: "Open where trust matters", detail: "The contracts, protocol and verifier are MIT licensed, so outsiders can check the rules the game runs by." },
    ],
    features: [
      { title: "Your collection", detail: "Every pet you own, in one place.", image: 3 },
      { title: "The battle arena", detail: "Match pets and fight, with each result published as a replayable receipt.", image: 4 },
      { title: "The breeding lab", detail: "Breed new pets, each with its own on-chain DNA and the art generated from it.", image: 6 },
      { title: "Leaderboard", detail: "Where players and their pets stand.", image: 9 },
    ],
    stack: [
      { layer: "Apps", items: ["React", "TypeScript", "Vite", "Wagmi", "Viem", "React Native"] },
      { layer: "Backend", items: ["Node.js", "Express", "GraphQL", "Prisma", "PostgreSQL"] },
      { layer: "Chains", items: ["Solidity", "Hardhat", "Rust", "Anchor"] },
      { layer: "Services", items: ["Go indexer", "gRPC", "Cloudflare Workers AI"] },
    ],
    outcome:
      "Live as a public demo on web, with a React Native app, contracts on Ethereum and Solana, and an open battle protocol and verifier.",
  },
  forgeng: {
    sample: fromReadme("forgeng"),
    facts: [
      { label: "Industry", value: "Education" },
      { label: "Platform", value: "Web app" },
      { label: "Model", value: "Cohort apprenticeship" },
    ],
    challenge:
      "Courses teach people to pass interviews, not to ship software. Forgeng set out to train engineers the way the trade does: in cohorts, with mentors, on real projects, and a platform had to run that program end to end.",
    approach: [
      { title: "A path, not a course", detail: "Applicants move through clear stages, from application to cohort to real project work, and always know the next step." },
      { title: "Built for the people running it", detail: "Separate views for students and for admins, so running a cohort does not mean working from spreadsheets." },
      { title: "A monorepo with guardrails", detail: "One TypeScript codebase for frontend and backend, with lint fixed and checked on every commit." },
    ],
    features: [
      { title: "Applicant to engineer, in six moves", detail: "The program laid out from first application to job-ready.", image: 2 },
      { title: "Student dashboard", detail: "A student's progress and what comes next, in one view.", image: 4 },
      { title: "Cohorts", detail: "Each cohort with its schedule and members.", image: 5 },
      { title: "Admin dashboard", detail: "Applications, cohorts and students for the team running the program.", image: 7 },
    ],
    stack: [
      { layer: "Frontend", items: ["Next.js", "React", "Tailwind CSS"] },
      { layer: "Backend", items: ["NestJS", "Prisma", "PostgreSQL"] },
      { layer: "Tooling", items: ["TypeScript", "pnpm", "Turborepo"] },
      { layer: "Hosting", items: ["Vercel", "Render"] },
    ],
    outcome: "A platform for applications, cohorts, students and admins, deployed on Vercel and Render.",
  },
  meridian: {
    sample: fromReadme("fleet-ops-platform"),
    facts: [
      { label: "Industry", value: "Logistics" },
      { label: "Platform", value: "Dispatch board on AWS serverless" },
      { label: "Designed for", value: "330,000 drivers" },
    ],
    challenge:
      "At 330,000 drivers sending a position every 30 seconds, a fleet produces around 11,000 readings a second. A dispatcher can act on a handful of incidents, not that stream, and a board that pages them for GPS drift is one they learn to ignore.",
    approach: [
      { title: "Only exceptions become events", detail: "Telemetry is batched from a stream. Current position is overwritten, history is appended, and only exceptions reach the event bus, so everything downstream scales with incidents rather than fleet size." },
      { title: "Eight vendor formats, one shape", detail: "GPS units, logging devices and dashcams each have an adapter that normalises their readings into one model." },
      { title: "Noise filtered before anyone is paged", detail: "Fourteen drivers caught in one road closure raise one incident. A single uncorroborated GPS spike raises none." },
      { title: "Scope enforced by the token", detail: "A dispatcher sees one district and an admin the whole carrier, decided by a signed claim, not by the page." },
    ],
    features: [
      { title: "Live dispatch board", detail: "Incidents for the dispatcher's own district, pushed as they happen." },
      { title: "Deterministic exception rules", detail: "Route deviations and other exceptions decided by rules that give the same answer every time." },
      { title: "An assistant that shows its working", detail: "Ask whether a deviation is real and what the options are, and see how the answer was reached." },
      { title: "Runs offline", detail: "The whole platform runs locally on a synthetic fleet, with no AWS account needed." },
    ],
    stack: [
      { layer: "Ingest", items: ["Kinesis", "AWS Lambda"] },
      { layer: "Data", items: ["DynamoDB", "S3 (Parquet)", "Aurora PostGIS"] },
      { layer: "Events and live updates", items: ["EventBridge", "AppSync"] },
      { layer: "Auth and app", items: ["Cognito", "TypeScript"] },
    ],
    outcome:
      "An architecture sized for 330,000 drivers, proven end to end on a 60-driver synthetic fleet that runs on a laptop. Figures derived from the larger fleet are calculated, not measured.",
  },
};
