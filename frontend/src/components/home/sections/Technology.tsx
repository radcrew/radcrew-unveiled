import { Marquee } from "@components/motion/Marquee";
import { Reveal } from "@components/motion/Reveal";

// Only technologies RadCrew has listed before, which the chatbot's tech-stack
// document also names, so the page and the assistant give the same answer.
// Logos are Simple Icons (CC0) in public/tech/, named by their slug. Each mark
// belongs to its owner and is shown only to name a technology we use.
type Tech = { name: string; logo: string };

const stack: { group: string; items: Tech[] }[] = [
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

const tickerItems: Tech[] = [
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

/** The SVGs are single-colour black, so each <img> below uses brightness-0 invert to render them white. */
const logoSrc = (slug: string) => `/tech/${slug}.svg`;

export const Technology = () => (
  <section aria-labelledby="tech-heading" className="overflow-hidden bg-muted">
    <div className="container-site flex flex-wrap gap-x-12 gap-y-10 pt-28">
      <div className="flex flex-[1_1_300px] flex-col gap-3.5">
        <p className="eyebrow">Technology</p>
        <h2 id="tech-heading" className="text-[clamp(1.875rem,2.8vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          The stack we run <span className="accent-serif">in production.</span>
        </h2>
      </div>
      <Reveal className="grid min-w-0 flex-[3_1_720px] grid-cols-2 gap-8 md:grid-cols-4">
        {stack.map((column) => (
          <div key={column.group} className="flex flex-col gap-2.5">
            <h3 className="mb-1 text-[0.9375rem] font-medium text-muted-foreground">{column.group}</h3>
            <ul className="leading-[1.9]">
              {column.items.map((item) => (
                <li key={item.name} className="flex items-center gap-2.5">
                  <img
                    src={logoSrc(item.logo)}
                    alt=""
                    width={16}
                    height={16}
                    loading="lazy"
                    className="h-4 w-4 shrink-0 opacity-70 brightness-0 invert"
                  />
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </div>

    {/* Decorative: the same names as the columns above, so it is hidden from assistive tech. */}
    <div
      aria-hidden="true"
      className="mt-[72px] border-t border-border pb-28 pt-7 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <Marquee duration={48}>
        {tickerItems.map((item) => (
          <span
            key={item.name}
            className="flex items-center gap-4 whitespace-nowrap pr-14 text-[1.875rem] font-medium tracking-[-0.02em] text-white/40"
          >
            <img src={logoSrc(item.logo)} alt="" width={30} height={30} loading="lazy" className="h-[30px] w-[30px] opacity-40 brightness-0 invert" />
            {item.name}
          </span>
        ))}
      </Marquee>
    </div>
  </section>
);
