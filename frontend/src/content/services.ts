export type Service = { title: string; description: string; capabilities: readonly string[] };

/**
 * Two groups: what we build from scratch, and how we help with software that
 * already exists. Ways to engage (product team, fixed scope, team extension)
 * live in How we work, not here.
 */
export const serviceGroups: { label: string; intro: string; services: Service[] }[] = [
  {
    label: "Build",
    intro: "New products and features, from the first prototype to the hundredth release.",
    services: [
      {
        title: "AI products and agentic systems",
        description:
          "LLM features, retrieval and multi-step agents with tool use, built into your product with evaluation, guardrails and cost limits from day one.",
        capabilities: ["RAG and search", "Agents and tool use", "Evaluation and guardrails"],
      },
      {
        title: "Web platforms",
        description:
          "Frontend, backend and the infrastructure under them, from the first API to a platform with real traffic.",
        capabilities: ["React and Next.js", "APIs and microservices", "Cloud and DevOps"],
      },
      {
        title: "iOS and Android apps",
        description:
          "Native and cross-platform mobile apps, shipped to the App Store and Google Play and kept healthy after launch.",
        capabilities: ["iOS and Android", "Flutter", "Releases and store reviews"],
      },
      {
        title: "Blockchain and smart contracts",
        description:
          "Smart contracts, DeFi mechanics and full-stack dApps on EVM chains and Solana, tested before they hold real funds.",
        capabilities: ["EVM and Solana", "DeFi and NFTs", "Indexing and wallets"],
      },
    ],
  },
  {
    label: "Rescue and advise",
    intro: "Senior help for software that already exists and the team that owns it.",
    services: [
      {
        title: "Code and architecture audits",
        description:
          "A senior review of the code, architecture and security of what you run, ending in a prioritised fix list. Contracts that hold funds get a line-by-line review.",
        capabilities: ["Architecture review", "Security and contract review", "Launch readiness"],
      },
      {
        title: "Stalled project recovery",
        description:
          "We take over builds that stopped moving, including apps generated with AI tools, find what is actually broken and get them to production.",
        capabilities: ["Codebase takeover", "Hardening AI-built apps", "Edge cases and failure modes"],
      },
      {
        title: "Mentoring and technical leadership",
        description:
          "Fractional CTO and staff-level mentoring for your engineers: architecture decisions, code review and the problems that only appear under real load.",
        capabilities: ["Fractional CTO", "Team mentoring", "Hiring support"],
      },
    ],
  },
];
