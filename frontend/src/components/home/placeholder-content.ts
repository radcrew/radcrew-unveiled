/**
 * PLACEHOLDER CONTENT: every testimonial, role, benefit, post and date in this
 * file is invented.
 *
 * Nothing here is a commitment RadCrew has made. The testimonials name
 * companies and people who do not exist; publishing them as real would be a
 * fake endorsement, so swap in real quotes, with each client's permission,
 * before launch. The
 * open roles, their pay and requirements, and the benefits are sample copy for
 * the careers pages, and the journal posts are drafts written to show the
 * layout. Replace wholesale before making any claim on this content publicly.
 *
 * The chatbot's knowledge base (`backend/app/chatbot/knowledge/site_content.py`)
 * mirrors the testimonials in its `testimonial` document. Replace both together.
 *
 * The testimonial photos are Unsplash stock portraits of models, not the people
 * quoted, chosen to show the layout. Each file in `assets/testimonials/` is named
 * by its Unsplash photo id (https://images.unsplash.com/photo-<id>). Unsplash's
 * license does not cover a recognisable person's likeness, so a model's face
 * beside a quote reads as their endorsement; delete them with the quotes.
 *
 * Real content belongs in `static-data.ts`. Keeping the two apart is what makes
 * "what still needs replacing?" a one-file answer.
 */

import insightRetrieval from "@/assets/site/insight-retrieval.webp";
import insightSecurity from "@/assets/site/insight-security.webp";
import insightPlatform from "@/assets/site/insight-platform.webp";
import photoDana from "@/assets/testimonials/unsplash-1573497019940.webp";
import photoAmos from "@/assets/testimonials/unsplash-1507003211169.webp";
import photoPriya from "@/assets/testimonials/unsplash-1607746882042.webp";
import photoTomas from "@/assets/testimonials/unsplash-1560250097.webp";
import photoGrace from "@/assets/testimonials/unsplash-1611432579699.webp";
import photoBen from "@/assets/testimonials/unsplash-1500648767791.webp";

export type Testimonial = {
  quote: string;
  clientName: string;
  clientRole: string;
  clientCompany: string;
  /** A photo of the person quoted. Without one their initials are shown. */
  photo?: string;
  /** The client's logo. Without one the company name is shown. */
  logo?: string;
};

export const placeholderTestimonials: Testimonial[] = [
  {
    quote:
      "They rebuilt our ingestion pipeline in six weeks and it has not paged us since. The handover documentation was better than what we write internally.",
    clientName: "Dana Whitfield",
    photo: photoDana,
    clientRole: "VP Engineering",
    clientCompany: "Northwind Capital",
  },
  {
    quote:
      "We came in expecting a contractor and got a team that pushed back on our architecture. The pushback was right, and it saved us a rewrite.",
    clientName: "Amos Reyes",
    photo: photoAmos,
    clientRole: "CTO",
    clientCompany: "Vireo Labs",
  },
  {
    quote:
      "The contract audit caught two issues our previous firm signed off on. That alone paid for the engagement several times over.",
    clientName: "Priya Raman",
    photo: photoPriya,
    clientRole: "Head of Protocol",
    clientCompany: "Cobalt Exchange",
  },
  {
    quote:
      "Most agencies disappear after launch. Ours stayed through two scaling events and a migration nobody enjoyed.",
    clientName: "Tomas Lindqvist",
    photo: photoTomas,
    clientRole: "Founder",
    clientCompany: "Meridian Freight",
  },
  {
    quote:
      "They shipped a working retrieval prototype in nine days, then spent the next month telling us which parts of it we did not need.",
    clientName: "Grace Okonjo",
    photo: photoGrace,
    clientRole: "Director of Product",
    clientCompany: "Anvil Analytics",
  },
  {
    quote:
      "Direct access to the people writing the code, every day. After three agencies, that was the difference.",
    clientName: "Ben Kovak",
    photo: photoBen,
    clientRole: "COO",
    clientCompany: "Torchlight",
  },
];

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tag: string;
  /** Decorative cover image for the Insights cards on the home page. */
  cover: string;
  /** Paragraphs rendered on `/journal/:slug`. */
  body: string[];
};

export const placeholderJournal: JournalPost[] = [
  {
    slug: "retrieval-is-not-a-vector-database",
    title: "Retrieval is not a vector database problem",
    excerpt:
      "Teams reach for pgvector before they have checked whether their chunks are the right size. Most retrieval failures we are asked to fix are chunking failures wearing a different hat.",
    date: "2026-07-22",
    readingTime: "8 min",
    tag: "AI Engineering",
    cover: insightRetrieval,
    body: [
      "Almost every retrieval engagement we are called into starts the same way: the team has stood up a vector database, embedded their corpus, and found that the answers are still wrong. The instinct is to reach for a better embedding model, or a reranker, or a larger context window.",
      "Usually the problem is upstream of all of that. Most embedding models silently truncate past a few hundred word pieces. If a document is chunked at the file level, everything after roughly the first thousand characters is invisible to retrieval, and no amount of reranking recovers content that was never embedded.",
      "The cheapest diagnostic is also the least popular: print the chunks. Not the scores, not the rankings, the actual text that was embedded. In most cases the failure is visible within a dozen rows.",
      "Fix the chunking first. Then, if retrieval is still wrong, the model is worth arguing about.",
    ],
  },
  {
    slug: "what-a-contract-audit-actually-catches",
    title: "What a contract audit actually catches",
    excerpt:
      "Reentrancy gets the attention, but the findings that cost real money are usually accounting drift and upgrade paths nobody rehearsed. A walk through the categories in order of expected loss.",
    date: "2026-06-30",
    readingTime: "12 min",
    tag: "Web3",
    cover: insightSecurity,
    body: [
      "Reentrancy is the finding everyone expects, and it is worth checking. It is also, in our experience, rarely the one that costs the most money.",
      "The expensive findings are quieter. Accounting drift, where rounding in one direction accumulates across thousands of operations until the pool no longer balances. Upgrade paths that nobody has rehearsed, so the first time the proxy is exercised is during an incident. Access control that is correct in the contract and wrong in the deployment script.",
      "None of these show up in a happy-path test suite, because the happy path is exactly where they behave. They show up under adversarial sequencing, or after enough volume that a rounding error becomes a balance error.",
      "We order findings by expected loss rather than by severity label. A medium-severity accounting bug in a contract holding real value outranks a high-severity issue in a path that cannot be reached.",
    ],
  },
  {
    slug: "the-cost-of-a-cold-start",
    title: "The cost of a cold start",
    excerpt:
      "Serverless makes the first request someone else's problem right up until it is your latency budget. Measuring what a cold start costs before designing around one.",
    date: "2026-06-11",
    readingTime: "6 min",
    tag: "Platform",
    cover: insightPlatform,
    body: [
      "Serverless is sold on the premise that idle capacity is someone else's problem. That holds right up until the first request after a quiet period lands in your latency budget.",
      "The number that matters is not the average cold start. It is how often a user hits one, which depends on traffic shape rather than on the runtime. A service with steady traffic may never see one; a service with bursty traffic can serve a cold start to a meaningful share of its users while the average stays flat.",
      "Measure the distribution before designing around it. If cold starts are rare, provisioning warm capacity buys nothing. If they are common, the fix is usually to shrink what runs at startup rather than to keep instances alive.",
      "In one case the entire cold start was a corpus being re-embedded on every boot. Moving that to a store cut it by an order of magnitude, and no infrastructure changed.",
    ],
  },
];

export const ROLE_TEAMS = ["Web3", "AI", "Product", "Infrastructure"] as const;
export const ROLE_TYPES = ["Full-time", "Contract"] as const;

export type RoleTeam = (typeof ROLE_TEAMS)[number];
export type RoleType = (typeof ROLE_TYPES)[number];

export type JobRole = {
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

export const placeholderRoles: JobRole[] = [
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
];

export type Benefit = { title: string; detail: string };

export const placeholderBenefits: Benefit[] = [
  { title: "Remote work, flexible hours", detail: "Plan your week around deep work." },
  { title: "Hardware budget", detail: "The laptop and setup you need." },
  { title: "Learning budget", detail: "Courses, books and certifications." },
  { title: "Paid time off", detail: "Plus the public holidays where you live." },
  { title: "Conference travel", detail: "Go to the events that matter in your field." },
  { title: "Long-term engagements", detail: "Stay with a product long enough to see it grow." },
];
