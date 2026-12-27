import reImg1 from "@/assets/portfolio/real-estate-consultant/Screenshot_1.webp";
import reImg2 from "@/assets/portfolio/real-estate-consultant/Screenshot_2.webp";
import reImg3 from "@/assets/portfolio/real-estate-consultant/Screenshot_3.webp";
import reImg4 from "@/assets/portfolio/real-estate-consultant/Screenshot_4.webp";
import reImg5 from "@/assets/portfolio/real-estate-consultant/Screenshot_5.webp";
import reImg6 from "@/assets/portfolio/real-estate-consultant/Screenshot_6.webp";
import reImg7 from "@/assets/portfolio/real-estate-consultant/Screenshot_7.webp";
import cryptoPetsImg1 from "@/assets/portfolio/cryptopets/Screenshot_1.webp";
import cryptoPetsImg2 from "@/assets/portfolio/cryptopets/Screenshot_2.webp";
import cryptoPetsImg3 from "@/assets/portfolio/cryptopets/Screenshot_3.webp";
import cryptoPetsImg4 from "@/assets/portfolio/cryptopets/Screenshot_4.webp";
import cryptoPetsImg5 from "@/assets/portfolio/cryptopets/Screenshot_5.webp";
import cryptoPetsImg6 from "@/assets/portfolio/cryptopets/Screenshot_6.webp";
import cryptoPetsImg7 from "@/assets/portfolio/cryptopets/Screenshot_7.webp";
import cryptoPetsImg8 from "@/assets/portfolio/cryptopets/Screenshot_8.webp";
import cryptoPetsImg9 from "@/assets/portfolio/cryptopets/Screenshot_9.webp";
import cryptoPetsImg10 from "@/assets/portfolio/cryptopets/Screenshot_10.webp";
import forImg1 from "@/assets/portfolio/forgeng/Screenshot_1.webp";
import forImg2 from "@/assets/portfolio/forgeng/Screenshot_2.webp";
import forImg3 from "@/assets/portfolio/forgeng/Screenshot_3.webp";
import forImg4 from "@/assets/portfolio/forgeng/Screenshot_4.webp";
import forImg5 from "@/assets/portfolio/forgeng/Screenshot_5.webp";
import forImg6 from "@/assets/portfolio/forgeng/Screenshot_6.webp";
import forImg7 from "@/assets/portfolio/forgeng/Screenshot_7.webp";
import forImg8 from "@/assets/portfolio/forgeng/Screenshot_8.webp";
import type { Sample } from "./sample";

/** Our own products, or work built for a client. Shown as a label on every project. */
export type ProjectKind = "product" | "client";

export const PROJECT_KIND_LABELS: Record<ProjectKind, string> = {
  product: "Our product",
  client: "Client project",
};

export type Project = Sample & {
  /** Used in the project's future case study URL, `/work/:slug`. */
  slug: string;
  title: string;
  kind: ProjectKind;
  /** Industry and kind of product, shown above the headline on the Work cards. */
  category: string;
  /** One-line outcome the Work card leads with; `title` is the product's name. */
  headline: string;
  description: string;
  tags: string[];
  /** Real screenshots, in the order they are shown. A project without any stays off the Work wall. */
  images: string[];
};

export const projects: Project[] = [
  {
    slug: "real-estate-consultant",
    title: "Real Estate Consultant",
    kind: "client",
    category: "Real estate · AI product",
    headline: "An AI advisor for commercial property search",
    description:
      "Intake by form or chat, listing ingestion, fit-based ranking, saved searches and watchlists, and draft broker outreach that a person always sends.",
    images: [reImg1, reImg2, reImg3, reImg4, reImg5, reImg6, reImg7],
    tags: ["Next.js", "FastAPI", "Supabase", "PostgreSQL", "AWS Cognito", "LLM", "MCP", "Vercel"],
  },
  {
    slug: "cryptopets",
    title: "CryptoPets",
    kind: "product",
    category: "Gaming · Web3",
    headline: "An NFT pet-battling game on Ethereum and Solana",
    description:
      "Breed, train and battle NFT pets whose art is generated from their on-chain DNA, with every battle published as a signed receipt anyone can replay.",
    images: [
      cryptoPetsImg1,
      cryptoPetsImg2,
      cryptoPetsImg3,
      cryptoPetsImg4,
      cryptoPetsImg5,
      cryptoPetsImg6,
      cryptoPetsImg7,
      cryptoPetsImg8,
      cryptoPetsImg9,
      cryptoPetsImg10,
    ],
    tags: ["React", "TypeScript", "Solidity", "Rust", "Anchor", "Go", "gRPC", "GraphQL", "PostgreSQL", "React Native", "Cloudflare Workers AI"],
  },
  {
    slug: "forgeng",
    title: "Forgeng",
    kind: "product",
    category: "Education · Platform",
    headline: "An apprenticeship platform that forges engineers",
    description:
      "An apprenticeship-based program that turns beginners into job-ready developers through cohorts, mentorship and real projects.",
    images: [forImg1, forImg2, forImg3, forImg4, forImg5, forImg6, forImg7, forImg8],
    tags: ["TypeScript", "Next.js", "React", "NestJS", "Prisma", "PostgreSQL", "Tailwind CSS", "Turborepo"],
  },
  {
    slug: "meridian",
    title: "Meridian",
    kind: "client",
    category: "Logistics · Cloud platform",
    headline: "Real-time fleet dispatch on serverless AWS",
    description:
      "Telematics ingest from eight vendor formats, deterministic exception detection, a live dispatch board and an AI assistant that shows its working.",
    images: [],
    tags: ["TypeScript", "AWS Lambda", "Kinesis", "DynamoDB", "EventBridge", "AppSync", "Aurora PostGIS", "Cognito"],
    sample:
      "Copy drafted from the fleet-ops-platform repository. Needs confirmed wording, screenshots, and the client's permission to be named.",
  },
];
