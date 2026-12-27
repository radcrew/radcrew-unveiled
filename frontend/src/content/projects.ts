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
      "Client-facing discovery and advisory experience: property search, market context, and guided consultation flows with a polished, trustworthy UI.",
    images: [reImg1, reImg2, reImg3, reImg4, reImg5, reImg6, reImg7],
    tags: ["React", "Next.js", "Product UI", "LLM", "Fastapi", "PostgreSQL", "Prisma", "MicroService", "Github-Actions"],
  },
  {
    slug: "cryptopets",
    title: "CryptoPets",
    kind: "product",
    category: "Gaming · Web3",
    headline: "A collectible pet game on Solana and Ethereum",
    description:
      "Collectible pet experience on-chain: minting, trading, and profile flows with a bright, approachable UI built for mainstream Web3 onboarding.",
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
    tags: ["React", "Web3", "NFTs", "GraphQL", "Helius", "Agentic-AI", "grpc", "React-Native", "SubGraph", "Ethereum", "Solana", "HuggingFace", "Zod", "GoLang", "Redis", "PostgreSQL"],
  },
  {
    slug: "forgeng",
    title: "Forgeng",
    kind: "product",
    category: "Developer tools · Platform",
    headline: "A platform for training and shipping engineers",
    description:
      "Internal platform for developer productivity: CI/CD orchestration, service templates, and observability tooling to accelerate delivery.",
    images: [forImg1, forImg2, forImg3, forImg4, forImg5, forImg6, forImg7, forImg8],
    tags: ["TypeScript", "Node.js", "Kubernetes", "CI/CD", "Observability", "NestJS", "Passport", "PostgreSQL", "Shadcn-UI", "tailwindcss", "vitest", "NextJS", "Prisma"],
  },
  {
    slug: "meridian",
    title: "Meridian",
    kind: "client",
    category: "Logistics · Cloud platform",
    headline: "Real-time fleet dispatch on serverless AWS",
    description:
      "Dispatch and tracking for a logistics fleet: live vehicle positions, job assignment and status updates, running on AWS serverless services.",
    images: [],
    tags: ["TypeScript", "AWS serverless", "Terraform", "Python"],
    sample:
      "Copy drafted from the fleet-ops-platform repository. Needs confirmed wording, screenshots, and the client's permission to be named.",
  },
];
