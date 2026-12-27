import insightRetrieval from "@/assets/site/insight-retrieval.webp";
import insightSecurity from "@/assets/site/insight-security.webp";
import insightPlatform from "@/assets/site/insight-platform.webp";
import { asSample, type Sample } from "./sample";

export type JournalPost = Sample & {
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

export const journalPosts: JournalPost[] = asSample<JournalPost>("Draft post written to show the layout; not published by RadCrew.", [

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
]);
