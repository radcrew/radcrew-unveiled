// Only technologies RadCrew has listed before, which the chatbot's tech-stack
// document also names, so the page and the assistant give the same answer.
// Logos are Simple Icons (CC0) in public/tech/, named by their slug. Each mark
// belongs to its owner and is shown only to name a technology we use.
export type Tech = { name: string; logo: string };

export const stack: { group: string; items: Tech[] }[] = [
  {
    group: "AI and data",
    items: [
      { name: "Python", logo: "python" },
      { name: "LangChain", logo: "langchain" },
      { name: "OpenAI", logo: "openai" },
      { name: "PostgreSQL", logo: "postgresql" },
      { name: "MongoDB", logo: "mongodb" },
    ],
  },
  {
    group: "Web3",
    items: [
      { name: "Solidity", logo: "solidity" },
      { name: "Rust", logo: "rust" },
      { name: "Ethereum and EVM", logo: "ethereum" },
      { name: "Solana", logo: "solana" },
      { name: "WalletConnect", logo: "walletconnect" },
    ],
  },
  {
    group: "Product",
    items: [
      { name: "TypeScript", logo: "typescript" },
      { name: "React and Next.js", logo: "react" },
      { name: "Node.js and NestJS", logo: "nodedotjs" },
      { name: "Django and Flask", logo: "django" },
      { name: "Flutter", logo: "flutter" },
    ],
  },
  {
    group: "Infrastructure",
    items: [
      { name: "Docker", logo: "docker" },
      { name: "Kubernetes", logo: "kubernetes" },
      { name: "Redis", logo: "redis" },
      { name: "GitHub Actions", logo: "githubactions" },
      { name: "Vercel", logo: "vercel" },
    ],
  },
];

export const tickerItems: Tech[] = [
  { name: "TypeScript", logo: "typescript" },
  { name: "Solidity", logo: "solidity" },
  { name: "Rust", logo: "rust" },
  { name: "Python", logo: "python" },
  { name: "Next.js", logo: "nextdotjs" },
  { name: "NestJS", logo: "nestjs" },
  { name: "OpenAI", logo: "openai" },
  { name: "PostgreSQL", logo: "postgresql" },
  { name: "Kubernetes", logo: "kubernetes" },
  { name: "Docker", logo: "docker" },
  { name: "Solana", logo: "solana" },
  { name: "Ethereum", logo: "ethereum" },
];

/** Every technology with a logo, by name, for pages that list a subset of the stack. */
export const techByName = new Map([...stack.flatMap((group) => group.items), ...tickerItems].map((tech) => [tech.name, tech]));
