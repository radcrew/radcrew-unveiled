import { Reveal } from "@components/motion/Reveal";

const services = [
  {
    title: "AI product engineering",
    description:
      "Retrieval pipelines, agents and model integrations built into the product you already run, with evaluation and guardrails from day one.",
    capabilities: ["RAG and search", "LLM agents", "Model evaluation"],
  },
  {
    title: "Web3 and smart contracts",
    description:
      "Smart contracts, DeFi mechanics and full-stack dApps on EVM chains and Solana, tested before they hold real funds.",
    capabilities: ["EVM and Solana", "DeFi and NFTs", "Indexing and wallets"],
  },
  {
    title: "Product development",
    description:
      "Web and mobile products from architecture to launch: the backend, the frontend and the infrastructure under them.",
    capabilities: ["Web and mobile apps", "APIs and microservices", "Data platforms"],
  },
  {
    title: "Security reviews",
    description:
      "Line-by-line review of the code that holds funds, covering accounting drift, upgrade paths and the failure modes a happy-path test suite misses.",
    capabilities: ["Contract reviews", "Architecture reviews", "Launch readiness"],
  },
  {
    title: "Dedicated teams",
    description:
      "Senior engineers who join your standups, your repository and your review process, for a quarter or for years.",
    capabilities: ["Team extension", "Technical leadership", "Long-term partnership"],
  },
] as const;

export const Services = () => (
  <section id="services" aria-labelledby="services-heading" className="container-site pb-32">
    <div className="flex flex-col gap-3.5 pb-10">
      <p className="section-label">Services</p>
      <h2 id="services-heading" className="section-title">
        What we do
      </h2>
    </div>
    <ul className="border-b border-border">
      {services.map((service, index) => (
        <li key={service.title} className="border-t border-border">
          <Reveal className="spotlight -mx-4 flex flex-wrap items-start gap-x-8 gap-y-3 rounded-2xl px-4 py-8">
            <h3 className="flex flex-[1_1_340px] items-baseline gap-4 text-[1.75rem] font-medium leading-tight tracking-[-0.025em]">
              <span className="font-mono text-[13px] font-normal tracking-normal text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              {service.title}
            </h3>
            <p className="flex-[1.3_1_420px] text-muted-foreground">{service.description}</p>
            <ul className="flex-[0.8_1_220px] text-[0.9375rem] leading-[1.7]">
              {service.capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
          </Reveal>
        </li>
      ))}
    </ul>
  </section>
);
