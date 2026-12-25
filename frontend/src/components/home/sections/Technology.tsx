import { Marquee } from "@components/motion/Marquee";
import { Reveal } from "@components/motion/Reveal";

// Only technologies RadCrew has listed before, which the chatbot's tech-stack
// document also names, so the page and the assistant give the same answer.
const stack = [
  { group: "AI and data", items: ["Python", "LangChain", "OpenAI", "PostgreSQL", "MongoDB"] },
  { group: "Web3", items: ["Solidity", "Rust", "Ethereum and EVM", "Solana", "WalletConnect"] },
  { group: "Product", items: ["TypeScript", "React and Next.js", "Node.js and NestJS", "Django and Flask", "Flutter"] },
  { group: "Infrastructure", items: ["Docker", "Kubernetes", "Redis", "GitHub Actions", "Vercel"] },
] as const;

const tickerItems = [
  "TypeScript",
  "Solidity",
  "Rust",
  "Python",
  "Next.js",
  "NestJS",
  "LangChain",
  "PostgreSQL",
  "Kubernetes",
  "Docker",
  "Solana",
  "Ethereum",
] as const;

export const Technology = () => (
  <section aria-labelledby="tech-heading" className="overflow-hidden bg-muted">
    <div className="container-site flex flex-wrap gap-x-12 gap-y-10 pt-28">
      <div className="flex flex-[1_1_300px] flex-col gap-3.5">
        <p className="section-label">Technology</p>
        <h2 id="tech-heading" className="text-[clamp(1.875rem,2.8vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.03em]">
          The stack we run in production
        </h2>
      </div>
      <Reveal className="grid min-w-0 flex-[3_1_720px] grid-cols-2 gap-8 md:grid-cols-4">
        {stack.map((column) => (
          <div key={column.group} className="flex flex-col gap-2.5">
            <h3 className="mb-1 text-[0.9375rem] font-medium text-muted-foreground">{column.group}</h3>
            <ul className="leading-[1.9]">
              {column.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </div>

    {/* Decorative: the same names as the columns above, so it is hidden from assistive tech. */}
    <div
      aria-hidden="true"
      className="mt-[72px] border-t border-[#DADDE2] pb-28 pt-7 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
    >
      <Marquee duration={48}>
        {tickerItems.map((item) => (
          <span key={item} className="whitespace-nowrap pr-14 text-[1.875rem] font-medium tracking-[-0.02em] text-[#8A8F98]">
            {item}
          </span>
        ))}
      </Marquee>
    </div>
  </section>
);
